import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'DADA Lady Jeans — กางเกงยีนส์พรีเมียมทรงสวย เก็บทรงเป๊ะ สำหรับผู้หญิงยุคใหม่',
  description:
    'สัมผัสความมั่นใจกับ DADA Lady Jeans ทรงเอวสูง ขากระบอกโมเดิร์น ผ้ายีนส์พรีเมียมยืดหยุ่นสบาย การันตีคุณภาพพร้อมส่งฟรีและบริการเก็บเงินปลายทาง',
  keywords: [
    'DADA Lady Jeans',
    'กางเกงยีนส์ผู้หญิง',
    'ยีนส์เอวสูง',
    'กางเกงยีนส์ขากระบอก',
    'เซลเพจขายเสื้อผ้า',
  ],
  alternates: {
    canonical: 'https://sites.salesdesk-ai.com/fashion-jeans',
  },
  openGraph: {
    title: 'DADA Lady Jeans — กางเกงยีนส์พรีเมียมทรงสวย เก็บทรงเป๊ะ สำหรับผู้หญิงยุคใหม่',
    description:
      'สัมผัสความมั่นใจกับ DADA Lady Jeans ทรงเอวสูง ขากระบอกโมเดิร์น ผ้ายีนส์พรีเมียมยืดหยุ่นสบาย การันตีคุณภาพพร้อมส่งฟรีและบริการเก็บเงินปลายทาง',
    url: 'https://sites.salesdesk-ai.com/fashion-jeans',
    siteName: 'DADA Lady Jeans',
    locale: 'th_TH',
    type: 'website',
    images: [
      {
        url: '/images/fashion-hero.jpg',
        width: 1200,
        height: 675,
        alt: 'DADA Lady Jeans — กางเกงยีนส์พรีเมียมทรงสวย',
      },
    ],
  },
};

export default function FashionLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
