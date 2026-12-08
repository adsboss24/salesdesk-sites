import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'ชำระเงินสำเร็จ | SalesDesk Sites',
  description: 'ระบบได้รับคำสั่งซื้อและยอดชำระเงินของท่านเรียบร้อยแล้ว',
  robots: {
    index: false,
    follow: false,
  },
};

export default function PaymentSuccessLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
