'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Sparkles, CheckCircle2, ExternalLink } from 'lucide-react';
import { pushToDataLayer } from '@/lib/gtm';

interface ShowcaseProject {
  id: string;
  category: 'service' | 'auto' | 'property' | 'insurance' | 'course';
  tag: string;
  badgeColor: string;
  title: string;
  subtitle: string;
  desc: string;
  image: string;
  url: string;
  accentColor: string;
  btnBg: string;
  features: string[];
}

// =========================================================================
// 🔒 LOCKED STATIC SHOWCASE: EXACTLY 5 CURATED FLAGSHIP DEMOS (1 PER CATEGORY)
// ห้ามเพิ่มหรืออัปเดตเว็บไซต์ตัวอย่างเข้ามาในหน้านี้โดยอัตโนมัติเด็ดขาด!
// เว็บไซต์ลูกค้าใหม่ให้สร้างเฉพาะ Route ของตัวเอง (เช่น /supper-surface) เท่านั้น
// =========================================================================
const PROJECTS: ShowcaseProject[] = [
  {
    id: 'minmax-media',
    category: 'service',
    tag: 'Full-Service Marketing & Event Agency',
    badgeColor: 'border-emerald-400/40 text-emerald-300',
    title: 'MINMAX MEDIA',
    subtitle: 'MinMax Media Event Agency รับทำการตลาดครบวงจร พร้อมปั้นแบรนด์',
    desc: 'เซลเพจมาตรฐาน SalesDesk สถาปัตยกรรม Cinematic 16:9 สไตล์ Auto Dealer ที่จอมือถือไม่โดนข้อความบดบังตัวภาพ ครอบคลุม 6 เสาหลัก (Marketing Strategy, Production, Content, Influencer, Social Media, Performance Ads) พร้อมแถบปุ่มติดหน้าจอ (Fixed Mobile Action Bar) ตามมาตรฐานปิดการขายระดับสูง',
    image: '/images/minmax/hero-minimal-premium.jpg',
    url: 'https://minmax-salesdesk.vercel.app/',
    accentColor: 'hover:border-emerald-400/50',
    btnBg: 'bg-gradient-to-r from-emerald-400 via-teal-400 to-emerald-300 hover:from-emerald-300 hover:to-teal-300 text-slate-950 font-bold',
    features: [
      'สถาปัตยกรรม Hero 16:9 สไตล์ Auto Dealer ที่จอมือถือไม่บังภาพและพรีเซนเตอร์ 100%',
      'แถบปุ่มด้านล่างตามมาตรฐาน SalesDesk (โทรด่วน, Messenger, แอดไลน์ @malakor)',
      'เจาะลึก 6 บริการหลัก, ฟอร์ม Lead วิเคราะห์กลยุทธ์ฟรี และรองรับ SEO Schema เต็มสูบ',
    ],
  },
  {
    id: 'benz-ttc-ubon',
    category: 'auto',
    tag: 'Luxury Automotive & AMG Specialist',
    badgeColor: 'border-amber-400/40 text-amber-300',
    title: 'ICE LUXURY AUTO',
    subtitle: 'Certified Mercedes-Benz & AMG Performance Specialist (TTC Motor)',
    desc: 'เซลเพจมาตรฐาน SalesDesk Salepage Architect ระดับ Ultra Luxury สำหรับที่ปรึกษายนตรกรรม Mercedes-Benz, Mercedes-AMG และ smart EV ถ่ายทอดความสง่างามด้วยภาพ 16:9 ดาร์กโหมดไร้ข้อความบดบังตัวรถ พร้อมระบบจองสิทธิ์ทดลองขับ Test Drive ถึงหน้าบ้าน แคตตาล็อกโมเดลยอดนิยม และแคมเปญข้อเสนอสุด Exclusive',
    image: '/images/benz/hero-benz.jpg',
    url: 'https://smart-ttc-motor-ubon.vercel.app/',
    accentColor: 'hover:border-amber-400/50',
    btnBg: 'bg-gradient-to-r from-amber-400 via-amber-500 to-yellow-400 hover:from-amber-500 hover:to-yellow-500 text-slate-950 font-bold',
    features: [
      'สถาปัตยกรรม Cinematic 16:9 ไร้ข้อความบดบังตัวรถ Mercedes-Benz & AMG บนมือถือ',
      'ระบบลงทะเบียนจองสิทธิ์ Test Drive ส่งรถถึงหน้าบ้าน และประเมิน Trade-in รถเก่า',
      'แคมเปญดอกเบี้ยพิเศษ 0% ฟรี MBSP นาน 5 ปี และเชื่อมต่อแชต Facebook Page โดยตรง',
    ],
  },
  {
    id: 'property',
    category: 'property',
    tag: 'Luxury Real Estate',
    badgeColor: 'border-emerald-500/40 text-emerald-300',
    title: 'The Grand Residence',
    subtitle: 'Ultra Luxury Modern Tropical Pool Villa',
    desc: 'เว็บไซต์สำหรับโครงการบ้านหรูและพูลวิลล่าระดับมาสเตอร์พีซ โชว์ภาพสถาปัตยกรรมสุดอลังการ รายละเอียดพื้นที่ 680 ตร.ม. พร้อมระบบลงทะเบียนจอง Private Viewing VIP',
    image: '/images/property-hero.jpg',
    url: '/property-luxury',
    accentColor: 'hover:border-emerald-500/50',
    btnBg: 'bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-slate-950',
    features: [
      'โชว์ฟังก์ชัน 5 ห้องนอน 6 ห้องน้ำ และสระว่ายน้ำส่วนตัว',
      'ขอรับ E-Brochure และ Floor Plan รายละเอียดโครงการ',
      'ระบบนัดหมายเข้าชมโครงการแบบไพรเวทเฉพาะบุคคล',
    ],
  },
  {
    id: 'insurance',
    category: 'insurance',
    tag: 'Financial & Wealth Protection',
    badgeColor: 'border-sky-500/40 text-sky-300',
    title: 'คุณปรียาพร (MDRT Advisor)',
    subtitle: 'ที่ปรึกษาการเงินและวางแผนประกันชีวิตเฉพาะบุคคล',
    desc: 'เซลเพจสร้างความน่าเชื่อถือระดับมืออาชีพสำหรับตัวแทนประกันชีวิต ชูคุณวุฒิระดับสากล MDRT ตารางเปรียบเทียบแผนประกันสุขภาพเหมาจ่าย 5-30 ล้าน และฟอร์มคำนวณเบี้ยเฉพาะบุคคล',
    image: '/images/insurance-hero.jpg',
    url: '/insurance-advisor',
    accentColor: 'hover:border-sky-500/50',
    btnBg: 'bg-gradient-to-r from-sky-500 to-indigo-500 hover:from-sky-600 hover:to-indigo-600 text-white',
    features: [
      'ชูประวัติและความเชี่ยวชาญดูแลกว่า 850 ครอบครัว',
      'ตารางเปรียบเทียบ 3 แผนความคุ้มครองที่ตอบโจทย์',
      'ฟอร์มขอตารางเบี้ยประกันเฉพาะบุคคล ส่งตรงเข้า LINE ทันที',
    ],
  },
  {
    id: 'course',
    category: 'course',
    tag: 'Online Course & Education',
    badgeColor: 'border-purple-500/40 text-purple-300',
    title: 'AI Business Masterclass',
    subtitle: 'ปลดล็อกยอดขาย 10 เท่า ด้วยระบบ AI อัตโนมัติ',
    desc: 'เซลเพจขายคอร์สเรียนออนไลน์สไตล์ High-Conversion จัดเต็มโครงสร้าง 6 โมดูล สารบัญบทเรียน รีวิวผลลัพธ์นักเรียนจริง และฟอร์มสมัครสิทธิ์ Early Bird ลด 60%',
    image: '/images/course-hero.jpg',
    url: '/online-course',
    accentColor: 'hover:border-purple-500/50',
    btnBg: 'bg-gradient-to-r from-purple-500 to-indigo-500 hover:from-purple-600 hover:to-indigo-600 text-white',
    features: [
      'โครงสร้างสารบัญ 6 โมดูล 12 ชั่วโมงเต็ม',
      'ชูข้อเสนอพิเศษ Early Bird นับถอยหลังสิทธิ์ราคาพิเศษ',
      'ฟอร์มลงทะเบียนสมัครเรียนพร้อมดึงเข้ากลุ่ม VIP ทันที',
    ],
  },
];

const CATEGORY_TABS: Array<{ key: 'all' | ShowcaseProject['category']; label: string }> = [
  { key: 'all', label: 'ทั้งหมด' },
  { key: 'service', label: '🏢 ธุรกิจบริการ & เอเจนซี่' },
  { key: 'auto', label: '🚗 ยานยนต์ & โชว์รูม' },
  { key: 'property', label: '🏡 อสังหาริมทรัพย์' },
  { key: 'insurance', label: '🛡️ ตัวแทนประกันชีวิต' },
  { key: 'course', label: '🎓 คอร์สออนไลน์' },
];

export default function PortfolioShowcase() {
  const [activeCategory, setActiveCategory] = useState<'all' | ShowcaseProject['category']>('all');

  const filteredProjects =
    activeCategory === 'all'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  const handleDemoClick = (project: ShowcaseProject) => {
    pushToDataLayer({
      event: 'view_demo',
      demo_id: project.id,
      demo_title: project.title,
      demo_category: project.category,
      destination_url: project.url,
      page_location: typeof window !== 'undefined' ? window.location.href : '',
    });
  };

  return (
    <section id="portfolio" className="py-16 md:py-24 bg-slate-950 relative">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-10">
          <span className="text-xs font-bold text-teal-400 uppercase tracking-widest bg-teal-950/80 px-3 py-1 rounded-full border border-teal-500/30">
            Live Showcase Demos
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white">
            ตัวอย่างเว็บไซต์และเซลเพจ 5 หมวดหมู่ยอดนิยม
          </h2>
          <p className="text-sm text-slate-400">
            คลิกเปิดชมหน้าเว็บจริงบนมือถือเพื่อสัมผัสความเร็วและการจัดวางตามหลักจิตวิทยาปิดการขาย
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {CATEGORY_TABS.map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setActiveCategory(tab.key)}
              className={`px-4 py-3 rounded-xl text-sm font-bold transition-all cursor-pointer min-h-11 whitespace-nowrap ${
                activeCategory === tab.key
                  ? 'bg-gradient-to-r from-teal-500 to-emerald-500 text-slate-950 shadow-lg shadow-teal-500/20'
                  : 'bg-slate-900 text-slate-300 hover:text-white border border-slate-800 hover:border-slate-700'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="space-y-12">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className={`bg-slate-900/90 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl ${project.accentColor} transition-all duration-500 group`}
            >
              <div className="grid grid-cols-1 lg:grid-cols-12">
                {/* Image Preview */}
                <div className="lg:col-span-7 relative h-72 sm:h-96 lg:h-auto min-h-[300px] overflow-hidden bg-slate-900">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover object-[78%_center] group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent lg:hidden" />
                  <div
                    className={`absolute top-4 left-4 inline-flex items-center gap-1.5 bg-slate-950/85 backdrop-blur-md border ${project.badgeColor} text-xs px-3 py-1 rounded-full font-semibold`}
                  >
                    <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                    <span>{project.tag}</span>
                  </div>
                </div>

                {/* Content */}
                <div className="lg:col-span-5 p-6 sm:p-10 flex flex-col justify-between space-y-6">
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 text-xs font-semibold text-teal-400">
                      <Sparkles className="w-4 h-4" />
                      <span>{project.subtitle}</span>
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-black text-white group-hover:text-teal-300 transition">
                      {project.title}
                    </h3>
                    <p className="text-sm text-slate-300 leading-relaxed font-normal prose-th">
                      {project.desc}
                    </p>

                    <ul className="space-y-2 pt-2 text-sm text-slate-300">
                      {project.features.map((feat, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-slate-800">
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => handleDemoClick(project)}
                      className={`w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl ${project.btnBg} font-bold text-sm shadow-lg transition transform active:scale-95`}
                    >
                      <span>เปิดชมหน้าเว็บตัวอย่างจริง ({project.title})</span>
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
