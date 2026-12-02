import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, ShieldCheck } from 'lucide-react';
import { COMPANY } from '@/lib/company-info';

export const metadata: Metadata = {
  title: 'นโยบายความเป็นส่วนตัว | SalesDesk Sites',
  description:
    'นโยบายความเป็นส่วนตัวของ SalesDesk Sites: ข้อมูลที่เราเก็บ วัตถุประสงค์การใช้งาน การเปิดเผยต่อผู้ให้บริการที่จำเป็น และสิทธิของเจ้าของข้อมูล',
  alternates: { canonical: 'https://sites.salesdesk-ai.com/privacy' },
  robots: { index: true, follow: true },
};

export default function PrivacyPage() {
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

        <h1 className="mt-6 text-3xl sm:text-4xl font-black text-white">นโยบายความเป็นส่วนตัว</h1>
        <p className="mt-3 text-sm text-slate-400">ปรับปรุงล่าสุด: ธันวาคม 2026</p>

        <div className="mt-10 space-y-10 text-sm leading-relaxed text-slate-300">
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-white">1. ข้อมูลที่เราเก็บ</h2>
            <p>
              เราเก็บเฉพาะข้อมูลที่คุณส่งมาเองผ่านแบบฟอร์มบนเว็บไซต์ หรือผ่านช่องทาง LINE
              และโทรศัพท์ของเรา ได้แก่ ชื่อผู้ติดต่อ เบอร์โทรศัพท์ และรายละเอียดสินค้า/บริการที่คุณแจ้ง
            </p>
            <p>
              เมื่อคุณเข้าชมเว็บไซต์ ระบบวิเคราะห์และโฆษณาที่เราใช้งาน (Google Tag Manager, Google
              Analytics 4, Meta Pixel และ Conversions API, TikTok Pixel, LINE Tag) จะเก็บข้อมูลการใช้งาน
              เช่น หน้าที่เข้าชม การคลิกปุ่ม และข้อมูลอุปกรณ์ เพื่อวัดผลโฆษณาและการปรับปรุงเว็บไซต์
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-white">2. วัตถุประสงค์ในการใช้ข้อมูล</h2>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>ติดต่อกลับเพื่อให้ใบเสนอราคาและให้คำปรึกษาตามที่คุณร้องขอ</li>
              <li>จัดทำตัวอย่างหน้าเว็บและส่งมอบงานตามที่ตกลงกัน</li>
              <li>วัดผลและปรับปรุงประสิทธิภาพโฆษณาและเนื้อหาของเว็บไซต์</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-white">3. การเปิดเผยข้อมูล</h2>
            <p>
              เราไม่ขายข้อมูลของคุณ เราเปิดเผยข้อมูลเท่าที่จำเป็นต่อผู้ให้บริการที่ทำให้ระบบทำงานได้
              ได้แก่ ผู้ให้บริการระบบแจ้งเตือน LINE (สำหรับส่งลีดเข้ากลุ่มทีมงาน), Stripe
              (สำหรับการชำระเงินด้วยบัตร) และแพลตฟอร์มโฆษณาที่ระบุในข้อ 1
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-white">4. สิทธิของคุณ</h2>
            <p>
              คุณมีสิทธิขอเข้าถึง ขอแก้ไข ขอถอนความยินยอม หรือขอลบข้อมูลส่วนบุคคลของคุณได้ตลอดเวลา
              โดยติดต่อเราตามช่องทางด้านล่าง เมื่อได้รับการยืนยันตัวตนแล้ว เราจะดำเนินการให้ตามที่กฎหมายกำหนด
            </p>
          </section>

          <section id="security" className="space-y-3">
            <h2 className="text-xl font-bold text-white">5. ความปลอดภัยของข้อมูล</h2>
            <p>
              เว็บไซต์ใช้งานผ่าน HTTPS ทุกหน้า และข้อมูลบัตรเครดิต/เดบิตจะถูกส่งตรงไปยัง Stripe
              เท่านั้น เราไม่จัดเก็บหมายเลขบัตรบนเซิร์ฟเวอร์ของเรา
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-white">6. ช่องทางติดต่อ</h2>
            <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 space-y-2">
              <p className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-teal-400 shrink-0" aria-hidden="true" />
                <span>โทรศัพท์: <a className="text-teal-400 font-semibold hover:underline" href={COMPANY.phoneHref}>{COMPANY.phoneDisplay}</a></span>
              </p>
              <p>อีเมล: <a className="text-teal-400 font-semibold hover:underline" href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a></p>
              <p>LINE: <a className="text-teal-400 font-semibold hover:underline" href={COMPANY.lineHref} target="_blank" rel="noreferrer">{COMPANY.lineId}</a></p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
