'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ArrowLeft, RotateCw, Share2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toPersianDigits } from '@/features/poster/lib/digits';
import {
  coupletsOf,
  type HafezFortuneReading,
} from '@/features/home/lib/hafez';
import {
  CoupletMark,
  HafezStarField,
  PomegranateMark,
} from '@/features/home/components/HafezOrnaments';

function isFortuneReading(value: unknown): value is HafezFortuneReading {
  if (typeof value !== 'object' || value === null) return false;
  if (
    !('id' in value) ||
    !('number' in value) ||
    !('title' in value) ||
    !('poem' in value) ||
    !('meaning' in value)
  ) {
    return false;
  }
  return (
    typeof value.id === 'number' &&
    typeof value.number === 'number' &&
    typeof value.title === 'string' &&
    Array.isArray(value.poem) &&
    value.poem.every((line) => typeof line === 'string') &&
    typeof value.meaning === 'string'
  );
}

const goldButton =
  'min-h-12 rounded-full bg-[#D4BC86] px-7 text-sm font-bold text-[#1a140c] hover:bg-[#e0c98f]';

export function HafezFortune() {
  const [fortune, setFortune] = useState<HafezFortuneReading | null>(null);
  const [copied, setCopied] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function drawFortune() {
    setCopied(false);
    setError(null);
    setLoading(true);
    try {
      const query = fortune ? `?exclude=${fortune.number}` : '';
      const res = await fetch(`/api/hafez/fal${query}`);
      const data: unknown = await res.json();
      if (!res.ok || !isFortuneReading(data))
        throw new Error('fortune unavailable');
      setFortune(data);
    } catch {
      setError('دیوان الان باز نشد. کمی بعد دوباره امتحان کن.');
    } finally {
      setLoading(false);
    }
  }

  async function shareFortune() {
    if (!fortune) return;
    const meaning = fortune.meaning ? `\n\nمعنی: ${fortune.meaning}` : '';
    const text = `فال حافظ شب یلدای من\n${fortune.poem.join('\n')}${meaning}\n\nآسمان شب ما · momentia`;
    try {
      if (navigator.share) {
        await navigator.share({ title: 'فال حافظ شب یلدا', text });
        return;
      }
      await navigator.clipboard.writeText(text);
      setCopied(true);
    } catch {
      // The visitor cancelled the share sheet.
    }
  }

  return (
    <section
      className="relative isolate overflow-hidden px-4 py-8 md:px-8 md:py-12"
      aria-labelledby="hafez-title"
    >
      <HafezStarField className="pointer-events-none absolute inset-0 h-full w-full" />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[28rem] bg-[radial-gradient(ellipse_at_center,rgba(212,188,134,0.16),transparent_62%)]"
        aria-hidden
      />

      {fortune ? (
        <FortuneCard
          key={fortune.number}
          fortune={fortune}
          loading={loading}
          copied={copied}
          error={error}
          onShare={shareFortune}
          onRedraw={drawFortune}
        />
      ) : (
        <IntentionScene loading={loading} error={error} onDraw={drawFortune} />
      )}
    </section>
  );
}

function IntentionScene({
  loading,
  error,
  onDraw,
}: {
  loading: boolean;
  error: string | null;
  onDraw: () => void;
}) {
  return (
    <div className="relative mx-auto flex min-h-[calc(100vh-12rem)] max-w-5xl flex-col items-center justify-center pb-8 text-center">
      <div className={`relative w-full max-w-3xl ${loading ? 'hafez-glow' : 'hafez-rise'}`}>
        <Image
          src="/hafez/hafezieh-night.png"
          alt="آرامگاه حافظ در شب، با گنبد طلایی و درختان سرو"
          width={800}
          height={416}
          priority
          className="mx-auto h-auto w-full"
        />
      </div>

      <p className="hafez-rise mt-3 rounded-full border border-[#D4BC86]/50 bg-[#D4BC86]/15 px-4 py-1.5 text-xs text-[#E8D9B8] [animation-delay:80ms]">
        رسم کهن شب یلدا
      </p>

      <div className="mt-4 grid w-full max-w-3xl items-center gap-4 md:grid-cols-[7.5rem_minmax(0,1fr)_7.5rem]">
        <figure className="hafez-rise order-2 mx-auto hidden w-24 [animation-delay:160ms] md:order-1 md:block">
          <Image
            src="/hafez/golbolbol.png"
            alt=""
            width={124}
            height={124}
            className={`h-auto w-full ${loading ? 'hafez-float' : ''}`}
          />
        </figure>

        <div className="hafez-rise order-1 [animation-delay:120ms] md:order-2">
          <h1
            id="hafez-title"
            className="font-[family-name:PersianBadKhat] text-5xl leading-none text-[#F4E6C3] md:text-7xl"
          >
            فال حافظ بگیر
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-8 text-[#E8D9B8] md:text-base">
            نیتی در دل کن و بگذار غزل امشب از میان هر ۴۹۵ غزل دیوان، کنار حافظیه
            پیدا شود.
          </p>
        </div>

        <figure className="hafez-rise order-3 mx-auto hidden w-24 [animation-delay:200ms] md:block">
          <Image
            src="/hafez/divan-lamp.png"
            alt=""
            width={144}
            height={108}
            className={`h-auto w-full ${loading ? 'hafez-float' : ''}`}
          />
        </figure>
      </div>

      <div className="hafez-rise mt-7 flex items-center justify-center gap-3 [animation-delay:240ms]">
        <PomegranateMark className={`size-7 ${loading ? 'hafez-glow' : ''}`} />
        <Button onClick={onDraw} disabled={loading} className={goldButton}>
          {loading ? 'در حال گشودن دیوان…' : 'نیت کردم، فال بگیر'}
          {!loading && (
            <ArrowLeft data-icon="inline-end" className="size-4" aria-hidden />
          )}
        </Button>
        <PomegranateMark className={`size-7 ${loading ? 'hafez-glow' : ''}`} />
      </div>

      {error && (
        <p className="mt-4 text-sm leading-8 text-[#EDB9AE]" role="alert">
          {error}
        </p>
      )}

      <div className="mt-8 flex items-center justify-center gap-10 md:hidden">
        <Image
          src="/hafez/golbolbol.png"
          alt=""
          width={124}
          height={124}
          className="h-16 w-auto"
        />
        <Image
          src="/hafez/divan-lamp.png"
          alt=""
          width={144}
          height={108}
          className="h-14 w-auto"
        />
      </div>

      <p className="mt-10 text-[11px] leading-6 text-[#8F9BB5]">
        متن غزل از گنجور
      </p>
    </div>
  );
}

function FortuneCard({
  fortune,
  loading,
  copied,
  error,
  onShare,
  onRedraw,
}: {
  fortune: HafezFortuneReading;
  loading: boolean;
  copied: boolean;
  error: string | null;
  onShare: () => void;
  onRedraw: () => void;
}) {
  return (
    <div className="relative mx-auto flex min-h-[calc(100vh-12rem)] max-w-3xl flex-col items-center justify-center py-6">
      <Image
        src="/hafez/hafezieh-mark.png"
        alt=""
        width={128}
        height={88}
        className={`mb-5 h-14 w-auto md:h-16 ${loading ? 'hafez-glow' : 'hafez-rise'}`}
      />

      <article className="hafez-card-open relative w-full overflow-hidden rounded-[1.6rem] border border-[#C6A56A]/70 bg-[#0b1228] px-5 pt-8 pb-12 shadow-[0_0_0_1px_rgba(198,165,106,0.25),inset_0_0_0_6px_rgba(11,18,40,1),inset_0_0_0_7px_rgba(198,165,106,0.35)] md:px-10 md:pt-10 md:pb-14">
        <Image
          src="/hafez/card-corner.png"
          alt=""
          width={43}
          height={43}
          className="pointer-events-none absolute end-3 top-3 size-11 -scale-y-100 -scale-x-100"
        />
        <Image
          src="/hafez/card-corner.png"
          alt=""
          width={43}
          height={43}
          className="pointer-events-none absolute start-3 top-3 size-11 -scale-y-100 scale-x-100"
        />
        <Image
          src="/hafez/card-corner.png"
          alt=""
          width={43}
          height={43}
          className="pointer-events-none absolute bottom-3 end-3 size-11 scale-y-100 -scale-x-100"
        />
        <Image
          src="/hafez/card-corner.png"
          alt=""
          width={43}
          height={43}
          className="pointer-events-none absolute bottom-3 start-3 size-11 scale-x-100 scale-y-100"
        />

        <div className="relative text-center">
          <Image
            src="/hafez/shamseh.png"
            alt=""
            width={56}
            height={56}
            className="hafez-spin-in mx-auto size-10"
          />
          <p className="hafez-rise mt-3 text-xs tracking-wide text-[#C6A56A] [animation-delay:120ms]">
            غزل شمارهٔ {toPersianDigits(String(fortune.number))}
          </p>
          <h1
            id="hafez-title"
            className="hafez-rise mt-3 text-2xl font-bold leading-10 text-[#F7F1E1] [animation-delay:180ms] md:text-4xl"
          >
            {fortune.title}
          </h1>

          <div className="mx-auto mt-7 max-w-2xl space-y-4 text-[15px] leading-8 text-[#E8D9B8] md:text-base">
            {coupletsOf(fortune.poem).map(([first, second], index) => (
              <p
                key={`${fortune.number}-${index}`}
                className="hafez-couplet grid items-center gap-2 md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] md:gap-4"
              >
                <span>{first}</span>
                {second ? (
                  <>
                    <CoupletMark className="mx-auto hidden size-2.5 md:block" />
                    <span>{second}</span>
                  </>
                ) : null}
              </p>
            ))}
          </div>

          {fortune.meaning && (
            <>
              <div className="hafez-rise relative mx-auto my-7 h-px max-w-xl bg-[#C6A56A]/45 [animation-delay:520ms]">
                <span className="absolute start-1/2 top-1/2 size-1.5 -translate-x-1/2 -translate-y-1/2 rotate-45 bg-[#C6A56A]" />
              </div>
              <h2 className="hafez-rise text-sm font-bold text-[#C6A56A] [animation-delay:560ms]">معنی غزل</h2>
              <p className="hafez-rise mx-auto mt-3 max-w-2xl text-sm leading-8 text-[#D5C7A3] [animation-delay:620ms]">
                {fortune.meaning}
              </p>
            </>
          )}
        </div>
      </article>

      <div className="hafez-rise mt-7 flex w-full flex-wrap items-center justify-center gap-4 [animation-delay:680ms]">
        <Button onClick={onShare} className={goldButton}>
          {copied ? (
            <RotateCw data-icon="inline-start" className="size-4" aria-hidden />
          ) : (
            <Share2 data-icon="inline-start" className="size-4" aria-hidden />
          )}
          {copied ? 'متن فال کپی شد' : 'اشتراک‌گذاری فال'}
        </Button>
        <Button
          onClick={onRedraw}
          disabled={loading}
          variant="ghost"
          className="min-h-12 bg-transparent px-3 font-bold text-[#E8D9B8] hover:bg-white/5 hover:text-[#F7F1E1]"
        >
          <RotateCw
            data-icon="inline-start"
            className={`size-4 ${loading ? 'animate-spin' : ''}`}
            aria-hidden
          />
          {loading ? 'در حال گشودن دیوان…' : 'گرفتن فال تازه'}
        </Button>
      </div>

      {error && (
        <p className="mt-4 text-sm leading-8 text-[#EDB9AE]" role="alert">
          {error}
        </p>
      )}

      <p className="mt-8 text-[11px] leading-6 text-[#8F9BB5]">
        متن غزل از گنجور
      </p>
    </div>
  );
}
