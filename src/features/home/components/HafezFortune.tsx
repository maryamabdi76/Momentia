'use client';

import { useState } from 'react';
import { BookOpen, RotateCw, Share2, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toPersianDigits } from '@/features/poster/lib/digits';
import type { HafezFortuneReading } from '@/features/home/lib/hafez';
import {
  FloralCorner,
  GardenFigure,
  HafezFigure,
  NightingaleFigure,
  PomegranateMark,
  RoseFigure,
} from '@/features/home/components/HafezIllumination';

function isFortuneReading(value: unknown): value is HafezFortuneReading {
  if (typeof value !== 'object' || value === null) return false;
  if (!('id' in value) || !('number' in value) || !('title' in value) || !('poem' in value) || !('meaning' in value)) {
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

function coupletsOf(lines: string[]): [string, string | null][] {
  const couplets: [string, string | null][] = [];
  for (let i = 0; i < lines.length; i += 2) {
    couplets.push([lines[i] ?? '', lines[i + 1] ?? null]);
  }
  return couplets;
}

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
      if (!res.ok || !isFortuneReading(data)) throw new Error('fortune unavailable');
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
    if (navigator.share) {
      await navigator.share({ title: 'فال حافظ شب یلدا', text });
      return;
    }
    await navigator.clipboard.writeText(text);
    setCopied(true);
  }

  return (
    <section className="relative mx-auto max-w-6xl px-4 py-12 md:px-8 md:py-20" aria-labelledby="hafez-title">
      <div className="absolute inset-x-8 top-24 h-80 rounded-full bg-[radial-gradient(circle,rgba(206,180,123,0.16),transparent_70%)] blur-2xl" aria-hidden />

      <div className="relative overflow-hidden rounded-[2.2rem] border border-[#CEB47B]/40 bg-[linear-gradient(160deg,#1a2144_0%,#10182f_48%,#24162f_100%)] p-3 shadow-[0_30px_90px_-40px_rgba(0,0,0,0.85)] md:p-5">
        <div className="relative overflow-hidden rounded-[1.7rem] border border-[#CEB47B]/25 bg-[#0c132c]/80 px-4 py-8 pb-14 md:px-8 md:py-10 md:pb-12">
          <FloralCorner className="pointer-events-none absolute start-2 top-2 size-16 text-[#CEB47B] md:size-24" />
          <FloralCorner className="pointer-events-none absolute end-2 top-2 size-16 -scale-x-100 md:size-24" />
          <FloralCorner className="pointer-events-none absolute bottom-2 start-2 size-16 -scale-y-100 md:size-24" />
          <FloralCorner className="pointer-events-none absolute bottom-2 end-2 size-16 -scale-x-100 -scale-y-100 md:size-24" />

          <div className="relative mx-auto grid max-w-5xl items-center gap-6 md:grid-cols-[minmax(0,0.72fr)_minmax(0,1.2fr)_minmax(0,0.72fr)]">
            <figure className="relative mx-auto hidden w-full max-w-[220px] md:block">
              <NightingaleFigure />
            </figure>

            <div className="text-center">
              <div className="relative mx-auto mb-5 w-full max-w-md">
                <HafezFigure className="h-auto w-full" />
              </div>
              <p className="inline-flex items-center gap-2 rounded-full border border-[#CEB47B]/25 bg-[#CEB47B]/10 px-4 py-2 text-xs text-[#E8D9B8]">
                <Sparkles className="size-3.5 text-[#CEB47B]" aria-hidden /> رسم کهن شب یلدا
              </p>
              <h2 id="hafez-title" className="mt-4 text-3xl font-bold text-[#fff6df] md:text-5xl">
                فال حافظ بگیر
              </h2>
              <p className="mx-auto mt-3 max-w-md text-sm leading-8 text-[#D5C7A3]">
                نیتی در دل کن و بگذار غزل امشب از میان هر ۴۹۵ غزل دیوان، کنار حافظیه پیدا شود.
              </p>
              <div className="mt-6 flex items-center justify-center gap-3">
                <PomegranateMark className="size-9" />
                <Button
                  onClick={drawFortune}
                  disabled={loading}
                  className="min-h-12 rounded-xl bg-[#CEB47B] px-7 font-bold text-[#0c142b] hover:bg-[#e0c180]"
                >
                  <BookOpen data-icon="inline-start" className="size-4" aria-hidden />
                  {loading ? 'در حال گشودن دیوان…' : fortune ? 'گرفتن فال تازه' : 'نیت کردم، فال بگیر'}
                </Button>
                <PomegranateMark className="size-9" />
              </div>
              {error && (
                <p className="mt-4 text-sm leading-8 text-[#EDB9AE]" role="alert">
                  {error}
                </p>
              )}
            </div>

            <figure className="relative mx-auto hidden w-full max-w-[220px] md:block">
              <RoseFigure />
            </figure>
          </div>

          <div className="relative mx-auto mt-6 grid max-w-md grid-cols-2 gap-3 md:hidden">
            <NightingaleFigure />
            <RoseFigure />
          </div>

          {fortune && (
            <div className="relative mx-auto mt-10 max-w-4xl animate-in fade-in slide-in-from-bottom-2 duration-500">
              <div className="overflow-hidden rounded-[1.6rem] border border-[#CEB47B]/40 bg-[#0c132c] text-[#f7f3e8] shadow-[0_24px_60px_-30px_rgba(0,0,0,0.7)]">
                <div className="grid md:grid-cols-[minmax(0,0.78fr)_minmax(0,1.4fr)]">
                  <figure className="flex items-center border-b border-[#CEB47B]/25 p-4 md:border-b-0 md:border-e">
                    <NightingaleFigure />
                  </figure>
                  <div className="px-5 py-7 text-center md:px-8 md:py-9">
                    <p className="text-xs tracking-wide text-[#CEB47B]">غزل شمارهٔ {toPersianDigits(String(fortune.number))}</p>
                    <h3 className="mt-2 text-xl font-bold leading-9 text-[#fff6df] md:text-2xl">{fortune.title}</h3>
                    <div className="mx-auto my-5 h-px w-20 bg-[#CEB47B]" />
                    <div className="space-y-3 text-[15px] leading-8 text-[#E8D9B8]">
                      {coupletsOf(fortune.poem).map(([first, second], index) => (
                        <p key={`${fortune.number}-${index}`} className="grid gap-1 md:grid-cols-2 md:gap-6">
                          <span>{first}</span>
                          {second ? <span>{second}</span> : null}
                        </p>
                      ))}
                    </div>
                    {fortune.meaning && (
                      <>
                        <div className="my-6 h-px bg-[#CEB47B]/30" />
                        <h4 className="text-base font-bold text-[#CEB47B]">معنی غزل</h4>
                        <p className="mx-auto mt-3 max-w-2xl text-sm leading-8 text-[#D5C7A3]">{fortune.meaning}</p>
                      </>
                    )}
                    <Button
                      onClick={shareFortune}
                      variant="outline"
                      className="mt-6 border-[#CEB47B]/50 bg-transparent text-[#E8D9B8] hover:bg-[#CEB47B]/10 hover:text-[#fff6df]"
                    >
                      {copied ? <RotateCw data-icon="inline-start" className="size-4" aria-hidden /> : <Share2 data-icon="inline-start" className="size-4" aria-hidden />}
                      {copied ? 'متن فال کپی شد' : 'اشتراک‌گذاری فال'}
                    </Button>
                  </div>
                </div>
              </div>
              <figure className="mx-auto mt-5 max-w-md">
                <GardenFigure />
              </figure>
            </div>
          )}

          <p className="relative mt-8 px-10 text-center text-[11px] leading-6 text-[#8F9BB5] md:px-16">
            متن غزل از گنجور · خط طلایی حافظیه
          </p>
        </div>
      </div>
    </section>
  );
}
