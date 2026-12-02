import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { COMPANY } from '@/lib/company-info';

export const metadata: Metadata = {
  title: 'ข้อกำหนดการให้บริการ | SalesDesk Sites',
  description:
    'ข้อกำหนดการให้บริการของ SalesDesk Sites: ขอบเขตงานของแต่ละแพ็กเกจ จำนวนครั้งในการแก้ไข การส่งมอบงาน การชำระเงิน และสิทธิในผลงาน',
  alternates: { canonical: 'https://sites.salesdesk-ai.com/terms' },
  robots: { index: true, follow: true },
};

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-200">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12 sm:py-20">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-bold text-teal-400 hover:text-teal-300 transition min-h-11"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          กลับหน้าหลัก
        </Link>

        <h1 className="mt-6 text-3xl sm:text-4xl font-black text-white">ข้อกำหนดการให้บริการ</h1>
        <p className="mt-3 text-sm text-slate-400">ปรับปรุงล่าสุด: ธันวาคม 2026</p>

        <div className="mt-10 space-y-10 text-sm leading-relaxed text-slate-300">
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-white">1. ขอบเขตงาน</h2>
            <p>
              SalesDesk Sites ให้บริการออกแบบและพัฒนาเซลเพจตามแพ็กเกจที่คุณเลือก
              รายละเอียดงาน จำนวนหน้า และจำนวนครั้งในการแก้ไขของแต่ละแพ็กเกจ
              เป็นไปตามที่ระบุไว้ในหน้าราคา ณ วันที่คุณสั่งซื้อ
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-white">2. การแก้ไขงาน</h2>
            <p>
              จำนวนครั้งในการแก้ไขขึ้นอยู่กับแพ็กเกจที่เลือก แพ็กเกจ Professional Business
              ปรับแก้ได้ไม่จำกัดรอบจนกว่าจะพอใจก่อนเปิดใช้งานจริง การแก้ไขหลังจากเปิดใช้งาน (Go-Live)
              แล้วอยู่นอกขอบเขตของแพ็กเกจ เว้นแต่ตกลงกันเป็นอย่างอื่น
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-white">3. ระยะเวลาส่งมอบ</h2>
            <p>
              โครงสร้างเวอร์ชันแรกจะส่งมอบให้ตรวจสอบภายใน 24-48 ชั่วโมง ระยะเวลานับจากวันที่ได้รับข้อมูล
              รูปภาพ และเนื้อหาครบถ้วน หากข้อมูลไม่ครบ ระยะเวลาจะเริ่มนับใหม่เมื่อได้รับข้อมูลครบ
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-white">4. การชำระเงิน</h2>
            <p>
              การชำระเงินด้วยบัตรเครดิต/เดบิตดำเนินการผ่าน Stripe ซึ่งเป็นผู้ให้บริการชำระเงินภายนอก
              เราไม่จัดเก็บข้อมูลบัตรของคุณ เงื่อนไขการคืนเงินจะเป็นไปตามที่ตกลงเป็นลายลักษณ์อักษรก่อนเริ่มงาน
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-white">5. ข้อมูลที่คุณส่งมอบ</h2>
            <p>
              คุณยืนยันว่ามีสิทธิ์ในรูปภาพ ข้อความ เครื่องหมายการค้า และเนื้อหาทั้งหมดที่ส่งให้เราใช้ในงาน
              และจะไม่ส่งเนื้อหาที่ละเมิดสิทธิ์ของผู้อื่น
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-white">6. ข้อจำกัดความรับผิด</h2>
            <p>
              เราให้บริการออกแบบและพัฒนาตามที่ระบุไว้ในสัญญา เราไม่รับประกันยอดขาย ยอดขายที่เพิ่มขึ้น
              อันดับการค้นหาบน Google หรือผลลัพธ์จากโฆษณา เนื่องจากปัจจัยดังกล่าวขึ้นอยู่กับสินค้า ราคา
              คู่แข่ง และงบประมาณโฆษณาของคุณ
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-white">7. ช่องทางติดต่อ</h2>
            <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 space-y-2">
              <p>โทรศัพท์: <a className="text-teal-400 font-semibold hover:underline" href={COMPANY.phoneHref}>{COMPANY.phoneDisplay}</a></p>
              <p>อีเมล: <a className="text-teal-400 font-semibold hover:underline" href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a></p>
              <p>LINE: <a className="text-teal-400 font-semibold hover:underline" href={COMPANY.lineHref} target="_blank" rel="noreferrer">{COMPANY.lineId}</a></p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
