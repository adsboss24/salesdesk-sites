import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'คุณปรียาพร (MDRT) — ที่ปรึกษาการเงินและวางแผนประกันชีวิตเฉพาะบุคคล',
  description:
    'วางแผนประกันสุขภาพเหมาจ่าย ประกันโรคร้ายแรง และมรดกครอบครัวอย่างรอบคอบ โดยที่ปรึกษาคุณวุฒิระดับโลก MDRT ออกแบบแผนที่คุ้มค่าตรงเป้าหมายคุณ',
  keywords: [
    'ตัวแทนประกันชีวิต',
    'ที่ปรึกษาการเงิน MDRT',
    'ประกันสุขภาพเหมาจ่าย',
    'วางแผนมรดก',
    'เซลเพจตัวแทนประกัน',
  ],
  alternates: {
    canonical: 'https://sites.salesdesk-ai.com/insurance-advisor',
  },
  openGraph: {
    title: 'คุณปรียาพร (MDRT) — ที่ปรึกษาการเงินและวางแผนประกันชีวิตเฉพาะบุคคล',
    description:
      'วางแผนประกันสุขภาพเหมาจ่าย ประกันโรคร้ายแรง และมรดกครอบครัวอย่างรอบคอบ โดยที่ปรึกษาคุณวุฒิระดับโลก MDRT ออกแบบแผนที่คุ้มค่าตรงเป้าหมายคุณ',
    url: 'https://sites.salesdesk-ai.com/insurance-advisor',
    siteName: 'คุณปรียาพร MDRT Financial Advisor',
    locale: 'th_TH',
    type: 'website',
    images: [
      {
        url: '/images/insurance-hero.jpg',
        width: 1200,
        height: 675,
        alt: 'คุณปรียาพร (MDRT) ที่ปรึกษาการเงินและวางแผนประกันชีวิต',
      },
    ],
  },
};

export default function InsuranceLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
