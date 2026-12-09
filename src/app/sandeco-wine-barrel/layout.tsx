import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'ถังไวน์ไม้โอ๊คฝรั่งเศสมือสอง Bordeaux 225L | บจก. ซันเดโก (ประเทศไทย)',
  description:
    'ผู้นำเข้าถังไวน์ไม้โอ๊คแท้คัดเกรดพิเศษจากแคว้น Bordeaux ประเทศฝรั่งเศส ขนาด 225 ลิตร ความหนาไม้ 27 มม. สำหรับบ่มไวน์ บ่มสุราคราฟต์ วิสกี้ รัม และตกแต่งร้านอาหาร รีสอร์ท สไตล์ชาโตว์ยุโรป พร้อมบริการจัดส่งทั่วประเทศ โทร 084-461-0110, 032-744-501',
  keywords: [
    'ถังไวน์ไม้โอ๊ค',
    'ถังไวน์ไม้โอ๊คฝรั่งเศสมือสอง',
    'ถังไม้โอ๊ค Bordeaux',
    'ถังบ่มไวน์',
    'ถังบ่มวิสกี้',
    'ถังบ่มรัม',
    'ถังไวน์ตกแต่ง',
    'โต๊ะถังไวน์',
    'เฟอร์นิเจอร์ถังไวน์',
    'ถังไวน์ 225 ลิตร',
    'ซันเดโก',
    "Sun d'koh",
    "Sun d'koh Thailand",
  ],
  alternates: {
    canonical: 'https://sites.salesdesk-ai.com/sandeco-wine-barrel',
  },
  openGraph: {
    title: 'ถังไวน์ไม้โอ๊คฝรั่งเศสมือสอง Bordeaux 225L | บจก. ซันเดโก (ประเทศไทย)',
    description:
      'ถังไวน์ไม้โอ๊คแท้จากแคว้นบอร์โด ฝรั่งเศส ขนาด 225 ลิตร หนา 27 มม. สำหรับหมักบ่มเครื่องดื่มชั้นเลิศ และตกแต่งสร้างบรรยากาศชาโตว์หรูหรา สั่งซื้อออนไลน์และขอใบเสนอราคาได้ทันที',
    url: 'https://sites.salesdesk-ai.com/sandeco-wine-barrel',
    siteName: 'บจก. ซันเดโก (ประเทศไทย)',
    locale: 'th_TH',
    type: 'website',
    images: [
      {
        url: '/images/sandeco/hero-bordeaux-cellar.jpg',
        width: 1200,
        height: 675,
        alt: 'ถังไวน์ไม้โอ๊คฝรั่งเศสมือสอง Bordeaux 225L - ซันเดโก ประเทศไทย',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ถังไวน์ไม้โอ๊คฝรั่งเศสมือสอง Bordeaux 225L | ซันเดโก ประเทศไทย',
    description:
      'ถังไวน์ไม้โอ๊คแท้จากแคว้นบอร์โด ฝรั่งเศส ขนาด 225 ลิตร หนา 27 มม. คุณภาพคัดเกรด พร้อมจัดส่งทั่วประเทศ โทร 084-461-0110',
    images: ['/images/sandeco/hero-bordeaux-cellar.jpg'],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
