'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  Sparkles, 
  MapPin, 
  PhoneCall, 
  MessageCircle, 
  Mail, 
  ShieldCheck, 
  Globe,
  Clock
} from 'lucide-react';
import { COMPANY } from '@/lib/company-info';
import { buildSalesDeskLineUrl } from '@/lib/line-url';
import { pushToDataLayer } from '@/lib/gtm';
import TrackableLineButton from '@/components/TrackableLineButton';
import LineQrModalButton from '@/components/home/LineQrModalButton';

export default function PremiumFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-800/80 relative overflow-hidden">
      {/* Subtle ambient lighting */}
      <div className="absolute top-0 left-1/3 w-96 h-96 bg-teal-500/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-emerald-500/5 rounded-full blur-[140px] pointer-events-none" />

      {/* Main Footer Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-16 pb-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 sm:gap-12 items-start">
          
          {/* Column 1: Brand & Studio Vision */}
          <div className="md:col-span-1 lg:col-span-4 space-y-5">
            <div className="flex items-center gap-3">
              <Image 
                src="/images/salesdesk-logo-square.png" 
                alt="SalesDesk AI Logo" 
                width={44}
                height={44}
                className="w-11 h-11 rounded-xl object-contain shadow-lg shadow-teal-500/20 bg-slate-900 border border-slate-700/60 p-1" 
              />
              <div>
                <span className="text-xl font-black tracking-tight text-white block leading-tight">
                  SalesDesk <span className="text-teal-400">Sites</span>
                </span>
                <span className="text-[10px] text-slate-400 uppercase tracking-widest block font-medium">
                  Psychological Salepage Studio
                </span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed font-normal">
              สตูดิโอออกแบบเว็บไซต์และเซลเพจสไตล์ Cinematic ปิดการขายด้วยหลักจิตวิทยาขั้นสูง 
              ผสานเทคโนโลยี AI อัจฉริยะ สถาปัตยกรรม 16:9 ไม่บังภาพบนมือถือ พร้อมระบบวัดผล Conversion Tracking ครบวงจร
            </p>
          </div>

          {/* Column 2: Headquarters & Corporate Info (Image 2 moved to replace Image 3) */}
          <div className="md:col-span-1 lg:col-span-4 space-y-4">
            <h4 className="text-sm font-bold text-white tracking-wide uppercase flex items-center gap-2">
              <MapPin className="w-4 h-4 text-teal-400" />
              <span>ที่ตั้งสำนักงาน & ข้อมูลนิติบุคคล</span>
            </h4>
            
            <div className="space-y-3 text-sm text-slate-400">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" aria-hidden="true" />
                <span className="leading-relaxed">
                  <strong>สำนักงานใหญ่ (HQ):</strong> {COMPANY.headquarters}
                </span>
              </div>
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
                <span className="leading-relaxed">
                  <strong>Creative &amp; AI Studio:</strong> {COMPANY.studio}
                </span>
              </div>
              {COMPANY.registrationNumber && (
                <div className="flex items-center gap-2.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" aria-hidden="true" />
                  <span>เลขทะเบียนนิติบุคคลพาณิชย์: {COMPANY.registrationNumber}</span>
                </div>
              )}
            </div>

            {/* Social Connect Icons */}
            <div className="pt-2">
              <div className="flex items-center gap-2.5">
                <TrackableLineButton
                  href={buildSalesDeskLineUrl('สวัสดีครับทีมงานSalesDeskAI')}
                  buttonName="footer_social_line"
                  className="w-11 h-11 rounded-xl bg-emerald-600/20 border border-emerald-500/30 text-emerald-400 hover:bg-emerald-600 hover:text-white flex items-center justify-center transition active:scale-95"
                  title="LINE Official Account"
                >
                  <MessageCircle className="w-4 h-4" />
                </TrackableLineButton>
                <a
                  href={COMPANY.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook Page SalesDesk AI"
                  title="Facebook Page SalesDesk AI"
                  onClick={() =>
                    pushToDataLayer({
                      event: 'social_click',
                      platform: 'facebook',
                      button_name: 'footer_social_facebook',
                      destination_url: COMPANY.facebookUrl,
                    })
                  }
                  className="w-11 h-11 rounded-xl bg-blue-600/20 border border-blue-500/30 text-blue-400 hover:bg-blue-600 hover:text-white flex items-center justify-center transition active:scale-95"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
                  </svg>
                </a>
                <a
                  href={COMPANY.tiktokUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="TikTok SalesDesk AI"
                  title="TikTok SalesDesk AI"
                  onClick={() =>
                    pushToDataLayer({
                      event: 'social_click',
                      platform: 'tiktok',
                      button_name: 'footer_social_tiktok',
                      destination_url: COMPANY.tiktokUrl,
                    })
                  }
                  className="w-11 h-11 rounded-xl bg-pink-600/20 border border-pink-500/30 text-pink-400 hover:bg-pink-600 hover:text-white flex items-center justify-center transition active:scale-95"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
                  </svg>
                </a>
                <a 
                  href="tel:0817726444"
                  className="w-11 h-11 rounded-xl bg-teal-600/20 border border-teal-500/30 text-teal-400 hover:bg-teal-600 hover:text-white flex items-center justify-center transition active:scale-95"
                  title="โทรติดต่อสายตรง"
                >
                  <PhoneCall className="w-4 h-4" />
                </a>
                <a 
                  href={`mailto:${COMPANY.email}`}
                  className="w-11 h-11 rounded-xl bg-sky-600/20 border border-sky-500/30 text-sky-400 hover:bg-sky-600 hover:text-white flex items-center justify-center transition active:scale-95"
                  title="อีเมลติดต่อฝ่ายประสานงาน"
                >
                  <Mail className="w-4 h-4" />
                </a>
                <a 
                  href="https://sites.salesdesk-ai.com/"
                  target="_blank" 
                  rel="noreferrer"
                  className="w-11 h-11 rounded-xl bg-slate-900 border border-slate-700 text-slate-300 hover:bg-slate-800 hover:text-white flex items-center justify-center transition active:scale-95"
                  title="SalesDesk Sites Official"
                >
                  <Globe className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Column 3: Concierge & Direct Contact (Cols 9-12) */}
          <div className="md:col-span-2 lg:col-span-4 space-y-4">
            <h4 className="text-sm font-bold text-white tracking-wide uppercase flex items-center gap-2">
              <Clock className="w-4 h-4 text-amber-400" />
              <span>บริการและที่ปรึกษาตลอด 24 ชม.</span>
            </h4>
            
            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-4 space-y-3">
              <div>
                <span className="block text-slate-500 text-xs font-medium">โทรศัพท์สายด่วน:</span>
                <a href={COMPANY.phoneHref} className="text-white font-extrabold hover:text-teal-300 transition text-base tracking-wide">
                  {COMPANY.phoneDisplay}
                </a>
              </div>
              <div>
                <span className="block text-slate-500 text-xs font-medium">LINE Official Account:</span>
                <div className="flex flex-wrap items-center justify-between gap-2 mt-0.5">
                  <TrackableLineButton
                    href={COMPANY.lineHref}
                    buttonName="footer_contact_line_id"
                    className="text-emerald-400 font-bold hover:underline transition text-sm flex items-center gap-1.5"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>{COMPANY.lineId} (มี @ นำหน้า)</span>
                  </TrackableLineButton>
                  <LineQrModalButton variant="footer" />
                </div>
              </div>
              <div>
                <span className="block text-slate-500 text-xs font-medium">Facebook Page:</span>
                <a
                  href={COMPANY.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    pushToDataLayer({
                      event: 'social_click',
                      platform: 'facebook',
                      button_name: 'footer_contact_facebook',
                      destination_url: COMPANY.facebookUrl,
                    })
                  }
                  className="text-blue-400 font-bold hover:underline transition text-sm inline-flex items-center gap-1.5 mt-0.5"
                >
                  <svg className="w-4 h-4 fill-current shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
                  </svg>
                  <span>{COMPANY.facebookName} (เพจทางการ)</span>
                </a>
              </div>
              <div>
                <span className="block text-slate-500 text-xs font-medium">TikTok:</span>
                <a
                  href={COMPANY.tiktokUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    pushToDataLayer({
                      event: 'social_click',
                      platform: 'tiktok',
                      button_name: 'footer_contact_tiktok',
                      destination_url: COMPANY.tiktokUrl,
                    })
                  }
                  className="text-pink-400 font-bold hover:underline transition text-sm inline-flex items-center gap-1.5 mt-0.5"
                >
                  <svg className="w-4 h-4 fill-current shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
                  </svg>
                  <span>{COMPANY.tiktokHandle}</span>
                </a>
              </div>
              <div>
                <span className="block text-slate-500 text-xs font-medium">เวลาทำการ:</span>
                <span className="text-slate-300 text-sm">{COMPANY.hours}</span>
              </div>
            </div>

            <div className="pt-1">
              <TrackableLineButton
                href={buildSalesDeskLineUrl('ต้องการขอตัวอย่างเว็บไซต์ฟรีครับ')}
                buttonName="footer_cta_line"
                className="inline-flex items-center justify-center gap-2 w-full py-3 px-4 rounded-xl bg-gradient-to-r from-teal-500 to-emerald-500 text-slate-950 font-black text-xs sm:text-sm shadow-md shadow-teal-500/20 hover:opacity-95 transition active:scale-95"
              >
                <Sparkles className="w-4 h-4" />
                <span>ปรึกษาและขอตัวอย่างฟรีใน LINE</span>
              </TrackableLineButton>
            </div>
          </div>

        </div>

        {/* Bottom Legal & Copyright Bar */}
        <div className="mt-12 pt-8 border-t border-slate-900 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            <p>
              © {currentYear} SalesDesk Sites. สงวนลิขสิทธิ์ทุกประการ • ขับเคลื่อนด้วยเทคโนโลยี SalesDesk AI Engine
            </p>
          </div>
          
          <div className="flex flex-wrap items-center gap-4 text-xs">
            <Link href="/blog" className="text-teal-400 font-bold hover:underline transition">คลังความรู้ & กลยุทธ์ SEO</Link>
            <span aria-hidden="true">•</span>
            <Link href="/privacy" className="hover:text-slate-300 transition">นโยบายความเป็นส่วนตัว (Privacy Policy)</Link>
            <span aria-hidden="true">•</span>
            <Link href="/terms" className="hover:text-slate-300 transition">ข้อกำหนดการให้บริการ (Terms)</Link>
            <span aria-hidden="true">•</span>
            <Link href="/privacy#security" className="hover:text-slate-300 transition">นโยบายความปลอดภัยข้อมูล</Link>
            <span aria-hidden="true">•</span>
            <TrackableLineButton
              href={buildSalesDeskLineUrl('สนใจบริการสร้างเว็บไซต์เซลเพจครับ')}
              buttonName="footer_bottom_line"
              className="text-teal-400 font-semibold hover:underline"
            >
              SalesDesk AI Studio
            </TrackableLineButton>
          </div>
        </div>

      </div>
    </footer>
  );
}
