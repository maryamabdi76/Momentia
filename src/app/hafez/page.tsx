import type { Metadata } from 'next';
import { HomeHeader } from '@/features/home/components/HomeHeader';
import { HomeFooter } from '@/features/home/components/HomeFooter';
import { HafezFortune } from '@/features/home/components/HafezFortune';
import { shareMetadata } from '@/lib/share-metadata';

export async function generateMetadata(): Promise<Metadata> {
  return shareMetadata({
    title: 'فال حافظ آنلاین شب یلدا | آسمان شب ما',
    description: 'نیتی کن و فال حافظ شب یلدایت را با غزل و تعبیر بخوان؛ یادگاری شاعرانه از بلندترین شب سال.',
    image: '/og/yalda.jpg',
    imageAlt: 'فال حافظ شب یلدا',
    siteName: 'آسمان شب ما',
    path: '/hafez',
  });
}

export default function HafezPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#080f28] text-[#f7f3e8]" dir="rtl">
      <HomeHeader variant="yalda" />
      <main className="flex-1">
        <HafezFortune />
      </main>
      <HomeFooter variant="posters" />
    </div>
  );
}
