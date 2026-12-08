import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'การชำระเงินยังไม่เสร็จสมบูรณ์ | SalesDesk Sites',
  description: 'รายการชำระเงินถูกยกเลิก หรือยังไม่ได้ทำการตัดบัตร',
  robots: {
    index: false,
    follow: false,
  },
};

export default function PaymentCancelLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
