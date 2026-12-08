import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'AI Business Scaling Masterclass — ปลดล็อกยอดขาย 10 เท่า ด้วยระบบ AI ปิดการขายอัตโนมัติ',
  description:
    'คอร์สออนไลน์เข้มข้นที่จะเปลี่ยนธุรกิจคุณให้ทำงานแบบอัตโนมัติ สร้างระบบ Lead Engine, AI Chatbot และเซลเพจปิดการขาย 24 ชม. ถ่ายทอดจากประสบการณ์จริง',
  keywords: [
    'คอร์สสอนยิงแอด',
    'คอร์สออนไลน์',
    'AI ปิดการขาย',
    'การตลาดออนไลน์',
    'เซลเพจขายคอร์ส',
  ],
  alternates: {
    canonical: 'https://sites.salesdesk-ai.com/online-course',
  },
  openGraph: {
    title: 'AI Business Scaling Masterclass — ปลดล็อกยอดขาย 10 เท่า ด้วยระบบ AI ปิดการขายอัตโนมัติ',
    description:
      'คอร์สออนไลน์เข้มข้นที่จะเปลี่ยนธุรกิจคุณให้ทำงานแบบอัตโนมัติ สร้างระบบ Lead Engine, AI Chatbot และเซลเพจปิดการขาย 24 ชม. ถ่ายทอดจากประสบการณ์จริง',
    url: 'https://sites.salesdesk-ai.com/online-course',
    siteName: 'AI Business Scaling Masterclass',
    locale: 'th_TH',
    type: 'website',
    images: [
      {
        url: '/images/course-hero.jpg',
        width: 1200,
        height: 675,
        alt: 'AI Business Scaling Masterclass',
      },
    ],
  },
};

export default function CourseLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
