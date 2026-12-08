import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'The Grand Residence — คฤหาสน์หรูสไตล์โมเดิร์นทรอปิคอล พร้อมพูลวิลล่าส่วนตัว',
  description:
    'สัมผัสการอยู่อาศัยระดับ Ultra Luxury บนทำเลศักยภาพ เอกสิทธิ์เพียง 18 ครอบครัว สระว่ายน้ำส่วนตัว ฟังก์ชันครบครัน นัดหมายเข้าชมโครงการแบบ Private Viewing',
  keywords: [
    'The Grand Residence',
    'บ้านหรู',
    'พูลวิลล่า กรุงเทพ',
    'คฤหาสน์หรู',
    'เซลเพจขายอสังหาริมทรัพย์',
  ],
  alternates: {
    canonical: 'https://sites.salesdesk-ai.com/property-luxury',
  },
  openGraph: {
    title: 'The Grand Residence — คฤหาสน์หรูสไตล์โมเดิร์นทรอปิคอล พร้อมพูลวิลล่าส่วนตัว',
    description:
      'สัมผัสการอยู่อาศัยระดับ Ultra Luxury บนทำเลศักยภาพ เอกสิทธิ์เพียง 18 ครอบครัว สระว่ายน้ำส่วนตัว ฟังก์ชันครบครัน นัดหมายเข้าชมโครงการแบบ Private Viewing',
    url: 'https://sites.salesdesk-ai.com/property-luxury',
    siteName: 'The Grand Residence',
    locale: 'th_TH',
    type: 'website',
    images: [
      {
        url: '/images/property-hero.jpg',
        width: 1200,
        height: 675,
        alt: 'The Grand Residence — คฤหาสน์หรูพร้อมพูลวิลล่าส่วนตัว',
      },
    ],
  },
};

export default function PropertyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
