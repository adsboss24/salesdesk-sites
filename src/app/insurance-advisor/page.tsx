'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { 
  Sparkles, 
  ShieldCheck, 
  Check, 
  Award, 
  HeartHandshake, 
  Calculator, 
  PhoneCall, 
  ChevronRight, 
  FileText, 
  Heart,
  Users,
  CheckCircle2,
  Calendar,
  ArrowRight,
  Star
} from 'lucide-react';
import TrackableLineButton from '@/components/TrackableLineButton';
import { pushToDataLayer } from '@/lib/gtm';
import { buildSalesDeskLineUrl } from '@/lib/line-url';

export default function InsuranceAdvisorPage() {
  const [fullName, setFullName] = useState('');
  const [gender, setGender] = useState('male');
  const [age, setAge] = useState('');
  const [phone, setPhone] = useState('');
  const [planInterest, setPlanInterest] = useState('health');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const trackTelClick = (buttonName: string) => {
    pushToDataLayer({
      event: 'generate_lead',
      lead_type: 'phone_click',
      button_name: buttonName,
      page_source: 'Demo: insurance-advisor',
      page_location: typeof window !== 'undefined' ? window.location.href : '',
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError('');

    if (!fullName.trim() || !phone.trim()) {
      setSubmitError('กรุณากรอกชื่อและเบอร์โทรศัพท์ติดต่อค่ะ');
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: fullName.trim(),
          phone: phone.trim(),
          modelInterest: planInterest,
          notes: `เพศ: ${gender === 'male' ? 'ชาย' : 'หญิง'}, อายุ: ${age || '-'} ปี`,
          pageSource: 'Demo: insurance-advisor',
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setSubmitError(data?.error || 'ส่งข้อมูลไม่สำเร็จ กรุณาลองอีกครั้ง หรือทัก LINE');
        return;
      }

      pushToDataLayer({
        event: 'generate_lead',
        lead_type: 'lead_form',
        page_source: 'Demo: insurance-advisor',
        button_name: 'insurance_advisor_lead_form',
        page_location: typeof window !== 'undefined' ? window.location.href : '',
      });
      setIsSubmitted(true);
    } catch {
      setSubmitError('เชื่อมต่อไม่สำเร็จ กรุณาลองอีกครั้ง หรือทัก LINE');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-sky-500 selection:text-white pb-24 md:pb-12 w-full max-w-full overflow-x-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FinancialService',
            name: 'Preeyaporn Financial Advisor (MDRT)',
            url: 'https://sites.salesdesk-ai.com/insurance-advisor',
            image: 'https://sites.salesdesk-ai.com/images/insurance-hero.jpg',
            description: 'ที่ปรึกษาการเงินและวางแผนประกันชีวิตเฉพาะบุคคล คุณวุฒิระดับสากล MDRT',
          }),
        }}
      />
      
      {/* 0. AGENCY DEMO BANNER */}
      <div className="bg-gradient-to-r from-sky-700 via-indigo-800 to-slate-900 text-white text-xs py-2.5 px-4 sticky top-0 z-50 shadow-md">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left">
          <div className="flex items-center gap-2">
            <span className="bg-white/20 px-2 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider">Showcase Demo</span>
            <span className="font-medium text-xs">ตัวอย่างเว็บไซต์ตัวแทนประกันชีวิต ที่ปรึกษาการเงิน และนักวางแผนมรดก</span>
          </div>
          <TrackableLineButton 
            href={buildSalesDeskLineUrl('สนใจสร้างเว็บไซต์ตัวแทนประกันชีวิตMDRTครับ')}
            buttonName="insurance_demo_banner_line"
            customParams={{ page_source: 'Demo: insurance-advisor' }}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white text-slate-900 text-xs font-bold shadow-sm hover:bg-slate-100 transition whitespace-nowrap"
          >
            <Sparkles className="w-3.5 h-3.5 text-sky-600" /> สนใจสร้างเว็บแบบนี้ ทัก LINE (@fhu6688s)
          </TrackableLineButton>
        </div>
      </div>

      {/* 1. HEADER */}
      <header className="bg-slate-950/95 backdrop-blur-md border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-sky-400 to-indigo-500 flex items-center justify-center text-slate-950 font-black shadow-md">
              <ShieldCheck className="w-5 h-5 text-slate-950" />
            </div>
            <div>
              <span className="block text-base sm:text-lg font-black tracking-tight text-white leading-tight">
                Preeyaporn <span className="text-sky-400">Financial Advisor</span>
              </span>
              <p className="hidden sm:block text-[11px] text-slate-400">
                คุณวุฒิตัวแทนระดับสากล MDRT • ที่ปรึกษาการเงินและประกันสุขภาพ
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <a 
              href="#calculator" 
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-500 hover:from-sky-600 hover:to-indigo-600 text-white font-bold text-xs sm:text-sm shadow-md shadow-sky-500/20 transition whitespace-nowrap"
            >
              <Calculator className="w-4 h-4" /> <span>คำนวณเบี้ยเฉพาะบุคคล</span>
            </a>
          </div>
        </div>
      </header>

      {/* 2. HERO SECTION */}
      <section className="relative min-h-[92vh] sm:min-h-[640px] lg:min-h-[720px] flex flex-col justify-between sm:justify-center overflow-hidden bg-slate-950 text-white">
        
        {/* Full-Bleed Background Image */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/insurance-hero.jpg"
            alt="Preeyaporn Financial Advisor"
            fill
            priority
            sizes="100vw"
            className="w-full h-full object-cover object-[78%_center] lg:object-right brightness-105 contrast-[1.02] transition-all duration-700"
          />
          {/* Desktop Left Scrim */}
          <div className="hidden lg:block absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/85 via-50% to-transparent" />
          {/* Mobile Overlay */}
          <div className="lg:hidden absolute inset-0 bg-gradient-to-b from-slate-950/90 via-slate-950/45 via-25% to-transparent" />
          <div className="lg:hidden absolute bottom-0 inset-x-0 h-64 bg-gradient-to-t from-slate-950 via-slate-950/85 via-50% to-transparent" />
          <div className="hidden lg:block absolute bottom-0 inset-x-0 h-28 bg-gradient-to-t from-slate-950 to-transparent" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-5 sm:pt-16 pb-4 sm:pb-8 lg:py-24 relative z-10 w-full flex-1 flex flex-col justify-between">

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Content Column */}
            <div className="lg:col-span-7 space-y-3 sm:space-y-6 text-center lg:text-left">
              
              {/* Luxury Badge */}
              <div className="inline-flex items-center gap-1.5 sm:gap-2 bg-slate-950/80 border border-sky-500/40 text-sky-300 px-3 sm:px-4 py-1 sm:py-1.5 rounded-full text-[11px] sm:text-xs md:text-sm font-semibold backdrop-blur-md shadow-md shadow-slate-950/50">
                <Award className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                <span>MDRT Premier Agent • ประสบการณ์ 12 ปี ดูแลกว่า 850 ครอบครัว</span>
              </div>

              {/* Main Headline */}
              <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-[3.25rem] font-extrabold text-white tracking-tight leading-tight drop-shadow-[0_2px_12px_rgba(0,0,0,0.95)]">
                วางแผนความคุ้มครองที่ใช่ <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-300 via-indigo-200 to-amber-200 inline-block mt-1 drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]">
                  เพื่อความมั่นคงของคนที่คุณรัก
                </span>
              </h1>

              {/* Subheadline */}
              <p className="text-xs sm:text-base md:text-lg text-slate-100 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-normal drop-shadow-[0_1px_8px_rgba(0,0,0,0.9)]">
                เพราะชีวิตไม่มีคำว่าบังเอิญ ปรึกษาแผนประกันสุขภาพเหมาจ่าย โรคร้ายแรง และมรดกครอบครัว 
                ออกแบบแผนแบบ Tailor-Made ให้คุ้มค่าทุกบาท เบี้ยคงที่ พร้อมดูแลประสานงานเคลมอย่างใกล้ชิดตลอดชีพ
              </p>

              {/* Desktop CTAs */}
              <div className="hidden lg:flex flex-row items-center justify-start gap-3 pt-2">
                <a 
                  href="#calculator" 
                  className="w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-600 hover:from-sky-600 hover:to-indigo-700 text-white font-bold text-base shadow-lg shadow-sky-500/30 transition transform active:scale-95"
                >
                  <Calculator className="w-5 h-5" /> คำนวณเบี้ยและแผนคุ้มครองฟรี
                  <ChevronRight className="w-4 h-4" />
                </a>
                <a 
                  href="tel:0817726444" 
                  onClick={() => trackTelClick('insurance_hero_desktop_tel')}
                  className="w-auto inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-slate-900/80 hover:bg-slate-800 text-white font-bold text-base border border-slate-700/80 backdrop-blur-md shadow-xs transition"
                >
                  <PhoneCall className="w-5 h-5 text-sky-400" /> โทรปรึกษาด่วน
                </a>
              </div>

              {/* Desktop Micro Trust */}
              <div className="hidden lg:flex flex-wrap items-center justify-start gap-4 pt-1 text-xs text-slate-200 drop-shadow-[0_1px_6px_rgba(0,0,0,0.9)]">
                <span className="flex items-center gap-1"><Check className="w-3.5 h-3.5 text-emerald-400" /> ปรึกษาฟรี ไม่มีข้อผูกมัด</span>
                <span className="flex items-center gap-1"><Check className="w-3.5 h-3.5 text-emerald-400" /> บริการดูแลเคลมสินไหม 24 ชม.</span>
                <span className="flex items-center gap-1"><Check className="w-3.5 h-3.5 text-emerald-400" /> แนะนำตามงบประมาณจริง</span>
              </div>
            </div>

            <div className="hidden lg:block lg:col-span-5 pointer-events-none" />

          </div>

          {/* Bottom Area */}
          <div className="mt-4 sm:mt-16">
            
            {/* Mobile CTAs */}
            <div className="lg:hidden space-y-2 mb-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <a 
                  href="#calculator" 
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-500 active:from-sky-600 active:to-indigo-600 text-white font-bold text-xs sm:text-sm shadow-lg shadow-sky-500/30 transition active:scale-95"
                >
                  <Calculator className="w-4 h-4" /> คำนวณเบี้ยและแผนคุ้มครองฟรี
                  <ChevronRight className="w-3.5 h-3.5" />
                </a>
                <a 
                  href="tel:0817726444" 
                  onClick={() => trackTelClick('insurance_hero_mobile_tel')}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900/80 active:bg-slate-800 text-white font-bold text-xs border border-slate-700/80 backdrop-blur-md shadow-xs transition"
                >
                  <PhoneCall className="w-3.5 h-3.5 text-sky-400" /> โทรปรึกษาด่วน
                </a>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-2 pt-0.5 text-[10px] text-slate-200 drop-shadow-[0_1px_4px_rgba(0,0,0,0.9)]">
                <span className="flex items-center gap-1"><Check className="w-3 h-3 text-emerald-400" /> ปรึกษาฟรี</span>
                <span className="flex items-center gap-1"><Check className="w-3 h-3 text-emerald-400" /> ดูแลเคลม 24 ชม.</span>
                <span className="flex items-center gap-1"><Check className="w-3 h-3 text-emerald-400" /> แผนตามงบจริง</span>
              </div>
            </div>

            {/* 4 Feature Badges */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-4 pt-3 sm:pt-6 border-t border-white/10">
              <div className="bg-slate-900/75 backdrop-blur-md border border-white/10 rounded-2xl p-2.5 sm:p-4 flex items-center gap-2.5 sm:gap-3">
                <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-sky-500/20 text-sky-300 border border-sky-400/30 flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <div className="min-w-0">
                  <h4 className="text-[11px] sm:text-sm font-bold text-white truncate">เหมาจ่าย 5-30 ล้าน</h4>
                  <p className="text-[9px] sm:text-[11px] text-slate-300 truncate">ครอบคลุมค่ารักษาทุกโรค</p>
                </div>
              </div>

              <div className="bg-slate-900/75 backdrop-blur-md border border-white/10 rounded-2xl p-2.5 sm:p-4 flex items-center gap-2.5 sm:gap-3">
                <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 flex items-center justify-center shrink-0">
                  <Heart className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <div className="min-w-0">
                  <h4 className="text-[11px] sm:text-sm font-bold text-white truncate">โรคร้ายแรง เจอ-จ่าย-จบ</h4>
                  <p className="text-[9px] sm:text-[11px] text-slate-300 truncate">รับเงินก้อนฟื้นฟูทันที</p>
                </div>
              </div>

              <div className="bg-slate-900/75 backdrop-blur-md border border-white/10 rounded-2xl p-2.5 sm:p-4 flex items-center gap-2.5 sm:gap-3">
                <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-amber-500/20 text-amber-300 border border-amber-400/30 flex items-center justify-center shrink-0">
                  <Award className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <div className="min-w-0">
                  <h4 className="text-[11px] sm:text-sm font-bold text-white truncate">MDRT Certified</h4>
                  <p className="text-[9px] sm:text-[11px] text-slate-300 truncate">คุณวุฒิระดับสากล 5 ปีซ้อน</p>
                </div>
              </div>

              <div className="bg-slate-900/75 backdrop-blur-md border border-white/10 rounded-2xl p-2.5 sm:p-4 flex items-center gap-2.5 sm:gap-3">
                <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-indigo-500/20 text-indigo-300 border border-indigo-400/30 flex items-center justify-center shrink-0">
                  <Users className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <div className="min-w-0">
                  <h4 className="text-[11px] sm:text-sm font-bold text-white truncate">ดูแล 850+ ครอบครัว</h4>
                  <p className="text-[9px] sm:text-[11px] text-slate-300 truncate">ประสานงานเคลมไม่มีสะดุด</p>
                </div>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* 2.5 REALITY & PEACE OF MIND (จิตวิทยาความคุ้มครองและการเงิน) */}
      <section className="py-16 bg-slate-900/60 border-y border-slate-800">
        <div className="max-w-5xl mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto space-y-3 mb-12">
            <span className="text-xs font-bold text-rose-400 uppercase tracking-widest bg-rose-950/80 px-3 py-1 rounded-full border border-rose-500/30">
              Financial Protection Reality
            </span>
            <h3 className="text-2xl sm:text-4xl font-extrabold text-white">
              อย่าให้ "ค่ารักษาพยาบาล" กัดกินเงินเก็บทั้งชีวิตของคุณ
            </h3>
            <p className="text-xs sm:text-sm text-slate-400">
              ค่ารักษาโรงพยาบาลเอกชนเฉลี่ยเติบโต 8-10% ทุกปี การมีกรมธรรม์ที่ครอบคลุมคือเกราะป้องกันครอบครัวที่ดีที่สุด
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            <div className="bg-slate-950 border border-rose-900/40 rounded-2xl p-6 space-y-3">
              <div className="text-rose-400 font-bold text-lg">⚠️ ค่าผ่าตัดหลักล้าน</div>
              <p className="text-xs text-slate-400 leading-relaxed">
                โรคร้ายแรง มะเร็ง หลอดเลือดสมอง หรือผ่าตัดหัวใจ มีค่าใช้จ่ายเริ่มต้นที่ 500,000 - 3,000,000 บาท
              </p>
            </div>

            <div className="bg-slate-950 border border-slate-800 rounded-2xl p-6 space-y-3">
              <div className="text-sky-400 font-bold text-lg">🛡️ เหมาจ่ายวงเงินสูง</div>
              <p className="text-xs text-slate-400 leading-relaxed">
                แผนเหมาจ่าย 5 - 30 ล้านบาทต่อปี จ่ายตามจริง ไม่จำกัดค่าห้อง ICU ไม่ต้องกังวลส่วนเกิน
              </p>
            </div>

            <div className="bg-slate-950 border border-slate-800 rounded-2xl p-6 space-y-3">
              <div className="text-teal-400 font-bold text-lg">🤝 ที่ปรึกษาเคียงข้าง 24 ชม.</div>
              <p className="text-xs text-slate-400 leading-relaxed">
                ดูแลประสานงานแฟกซ์เคลมกับโรงพยาบาลโดยตรง ไม่ต้องสำรองจ่าย หมดปัญหาตัวแทนทิ้งงาน
              </p>
            </div>
          </div>

          {/* Testimonial */}
          <div className="bg-slate-950 border border-sky-500/30 rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-center gap-6">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-sky-500 to-indigo-500 flex items-center justify-center text-white font-black text-xl shrink-0 shadow-lg">
              MDRT
            </div>
            <div className="space-y-1.5 text-center sm:text-left">
              <div className="flex justify-center sm:justify-start gap-1 text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400" />
                ))}
              </div>
              <p className="text-xs sm:text-sm text-slate-300 italic">
                "ลูกสาวป่วยแอดมิทไข้เลือดออก ค่าห้องและค่ายาเอกชนเกือบแสนสอง คุณปรียาพรประสานงานเคลมให้ทั้งหมดโดยไม่ต้องสำรองจ่ายแม้แต่บาทเดียว บริการดี รวดเร็ว ใส่ใจเหมือนคนในครอบครัวค่ะ"
              </p>
              <div className="text-xs font-semibold text-sky-300">
                คุณชญานุช รัตนศิริ • เจ้าของธุรกิจร้านอาหาร (ลูกค้าดูแลต่อเนื่อง 4 ปี)
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2.6 INSURANCE FAQS */}
      <section className="py-14 bg-slate-950 border-t border-slate-800">
        <div className="max-w-3xl mx-auto px-4">
          <div className="text-center space-y-2 mb-8">
            <h3 className="text-xl sm:text-2xl font-bold text-white">คำถามที่พบบ่อย (FAQ)</h3>
            <p className="text-xs text-slate-400">คำถามยอดฮิตเกี่ยวกับการทำประกันและการเคลม</p>
          </div>

          <div className="space-y-3 text-xs sm:text-sm">
            <div className="bg-slate-900/90 p-4 rounded-xl border border-slate-800">
              <div className="font-bold text-sky-400 mb-1">Q: มีประกันสังคมหรือสวัสดิการบริษัทอยู่แล้ว จำเป็นต้องทำเพิ่มไหม?</div>
              <div className="text-slate-300">A: สวัสดิการทั่วไปมักมีวงเงินจำกัด เช่น ค่าห้องไม่เกิน 2,000 บาท ซึ่งโรงพยาบาลเอกชนปัจจุบันค่าห้องอยู่ที่ 5,000 - 15,000 บาท การมีแผนเหมาจ่ายเสริมจะช่วยปิดความเสี่ยงส่วนต่างได้ 100% ครับ</div>
            </div>
            <div className="bg-slate-900/90 p-4 rounded-xl border border-slate-800">
              <div className="font-bold text-sky-400 mb-1">Q: ทำประกันสุขภาพแล้ว ต้องสำรองจ่ายเงินก่อนหรือไม่?</div>
              <div className="text-slate-300">A: แผนของเรามีเครือข่ายโรงพยาบาลชั้นนำกว่า 400 แห่งทั่วประเทศ เมื่อพ้นระยะเวลารอคอย สามารถใช้สิทธิ์ Fax Claim ยื่นบัตรประชาชนใบเดียว ไม่ต้องสำรองจ่ายครับ</div>
            </div>
            <div className="bg-slate-900/90 p-4 rounded-xl border border-slate-800">
              <div className="font-bold text-sky-400 mb-1">Q: สามารถนำเบี้ยประกันไปลดหย่อนภาษีได้เท่าไหร่?</div>
              <div className="text-slate-300">A: เบี้ยประกันสุขภาพสามารถนำไปลดหย่อนภาษีเงินได้บุคคลธรรมดาได้สูงสุด 25,000 บาทต่อปี และเมื่อรวมกับประกันชีวิตทั่วไปลดหย่อนได้สูงสุด 100,000 บาทครับ</div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. CALCULATOR / CONSULTATION FORM */}
      <section id="calculator" className="py-16 bg-slate-950 border-t border-slate-800">
        <div className="max-w-2xl mx-auto px-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-10 shadow-2xl">
            <div className="text-center space-y-2 mb-8">
              <span className="text-xs font-bold text-sky-400 uppercase tracking-widest">
                Customized Quote
              </span>
              <h3 className="text-2xl sm:text-3xl font-black text-white">
                คำนวณเบี้ยและขอตารางความคุ้มครอง
              </h3>
              <p className="text-xs text-slate-400">ระบุข้อมูลเพื่อให้ที่ปรึกษาจัดทำตารางเปรียบเทียบแผนที่คุ้มค่าที่สุดให้คุณ</p>
            </div>

            {isSubmitted ? (
              <div className="bg-emerald-950/60 border border-emerald-500/50 rounded-2xl p-6 text-center space-y-3">
                <div className="w-12 h-12 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mx-auto">
                  <Check className="w-6 h-6" />
                </div>
                <h4 className="text-lg font-bold text-white">ส่งข้อมูลเรียบร้อยแล้วค่ะ</h4>
                <p className="text-xs text-slate-300">
                  คุณปรียาพร (MDRT) กำลังจัดทำตารางเปรียบเทียบเบี้ยประกันและแผนความคุ้มครองตามข้อมูลของท่าน และจะติดต่อกลับเพื่อให้คำปรึกษาฟรีค่ะ
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 text-xs sm:text-sm">
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">ชื่อ-นามสกุล *</label>
                  <input 
                    type="text" 
                    required 
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="เช่น คุณณัฐวุฒิ สิทธิโชค"
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2.5 text-white placeholder-slate-500 focus:outline-none focus:border-sky-400"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-slate-300 font-semibold mb-1">เพศ *</label>
                    <select value={gender} onChange={(e) => setGender(e.target.value)} className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2.5 text-white focus:outline-none focus:border-sky-400">
                      <option value="male">ชาย</option>
                      <option value="female">หญิง</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-slate-300 font-semibold mb-1">อายุ (ปี) *</label>
                    <input 
                      type="number" 
                      required 
                      value={age}
                      onChange={(e) => setAge(e.target.value)}
                      placeholder="เช่น 32"
                      className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2.5 text-white placeholder-slate-500 focus:outline-none focus:border-sky-400"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-slate-300 font-semibold mb-1">เบอร์โทรศัพท์ติดต่อ *</label>
                  <input 
                    type="tel" 
                    required 
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="เช่น 081-xxx-xxxx"
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2.5 text-white placeholder-slate-500 focus:outline-none focus:border-sky-400"
                  />
                </div>

                <div>
                  <label className="block text-slate-300 font-semibold mb-1">แผนความคุ้มครองที่สนใจเป็นพิเศษ</label>
                  <select value={planInterest} onChange={(e) => setPlanInterest(e.target.value)} className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2.5 text-white focus:outline-none focus:border-sky-400">
                    <option value="health">ประกันสุขภาพเหมาจ่าย (5 - 30 ล้าน)</option>
                    <option value="critical">ประกันโรคร้ายแรง เจอ-จ่าย-จบ</option>
                    <option value="legacy">วางแผนมรดก & กองทุนลดหย่อนภาษี</option>
                    <option value="kid">ประกันสุขภาพลูกรัก (เด็กเล็ก)</option>
                  </select>
                </div>

                {submitError && (
                  <div role="alert" className="rounded-xl border border-rose-500/40 bg-rose-950/60 px-4 py-3 text-xs font-semibold text-rose-200">
                    {submitError}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 rounded-xl bg-gradient-to-r from-sky-500 via-indigo-500 to-sky-600 hover:from-sky-600 hover:to-indigo-700 text-white font-black text-sm sm:text-base shadow-xl shadow-sky-500/25 transition transform active:scale-95 mt-4 disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? 'กำลังส่งข้อมูล...' : 'ขอรับตารางเบี้ยและข้อเสนอพิเศษฟรี'}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-12 bg-slate-950 border-t border-slate-800 text-center text-xs text-slate-500">
        <div className="max-w-4xl mx-auto px-4 space-y-4">
          <p>© 2026 Preeyaporn MDRT Financial Advisor. All rights reserved.</p>
          <p className="text-[11px] text-slate-400">
            🚀 ออกแบบและพัฒนาโดย <TrackableLineButton href={buildSalesDeskLineUrl('สนใจสร้างเว็บไซต์ตัวแทนประกันครับ')} buttonName="insurance_footer_line" customParams={{ page_source: 'Demo: insurance-advisor' }} className="text-sky-400 font-semibold underline hover:text-sky-300">SalesDesk AI</TrackableLineButton> (ผู้เชี่ยวชาญด้านเว็บไซต์ & AI การตลาด)
          </p>
        </div>
      </footer>

      {/* FIXED MOBILE BAR */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-50 bg-slate-950/95 backdrop-blur-md border-t border-slate-800 px-4 py-2.5 flex items-center gap-3">
        <a 
          href="tel:0817726444" 
          onClick={() => trackTelClick('insurance_mobile_bar_tel')}
          className="w-1/3 py-2.5 rounded-xl bg-slate-800 text-white font-bold text-xs flex items-center justify-center gap-1.5"
        >
          <PhoneCall className="w-3.5 h-3.5 text-sky-400" /> โทรปรึกษา
        </a>
        <a 
          href="#calculator" 
          className="w-2/3 py-2.5 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-500 text-white font-black text-xs flex items-center justify-center gap-1.5 shadow-md shadow-sky-500/20"
        >
          <Calculator className="w-3.5 h-3.5" /> ขอตารางเบี้ยเฉพาะคุณ
        </a>
      </div>

    </div>
  );
}
