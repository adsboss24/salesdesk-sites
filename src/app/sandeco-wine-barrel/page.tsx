'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  Wine,
  Sparkles,
  ShieldCheck,
  Truck,
  CheckCircle2,
  PhoneCall,
  FileText,
  X,
  ExternalLink,
  ChevronRight,
  MapPin,
  Clock,
  Layers,
  Award,
  Flame,
  Building2,
  HelpCircle,
  Copy,
  Check,
  Maximize2,
  Send,
  Info,
  Menu,
  AlertCircle,
  RefreshCw,
  Eye,
  Camera,
} from 'lucide-react';
import { pushToDataLayer } from '@/lib/gtm';

// Brand & Contact Constants
const BRAND_NAME = 'บจก. ซันเดโก (ประเทศไทย)';
const PHONE_1_DISPLAY = '084-461-0110';
const PHONE_1_RAW = '0844610110';
const PHONE_2_DISPLAY = '032-744-501';
const PHONE_2_RAW = '032744501';
const ADDRESS_TEXT = '23 หมู่ 2 ต.บ้านสิงห์ อ.โพธาราม จ.ราชบุรี 70120';
const FACEBOOK_PAGE_URL =
  'https://www.facebook.com/people/%E0%B8%96%E0%B8%B1%E0%B8%87%E0%B9%84%E0%B8%A7%E0%B8%99%E0%B9%8C%E0%B9%84%E0%B8%A1%E0%B9%82%E0%B8%AD%E0%B9%8A%E0%B8%84%E0%B8%9D%E0%B8%A3%E0%B8%B1%E0%B9%88%E0%B8%87%E0%B9%80%E0%B8%A8%E0%B8%AA%E0%B8%A1%E0%B8%B7%E0%B8%AD%E0%B8%AA%E0%B8%AD%E0%B8%87/61579054171407/';
const LINE_OA_ID = '@218klnww';
const LINE_OA_URL = `https://line.me/R/ti/p/${LINE_OA_ID}?text=${encodeURIComponent('สนใจถังไวน์ไม้โอ๊คฝรั่งเศส225L_บจก.ซันเดโก')}`;
const LINE_ID = ''; // เว้นว่างไว้ตามคำสั่งบอส

function LineIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M24 10.304c0-5.369-5.383-9.738-12-9.738-6.616 0-12 4.369-12 9.738 0 4.814 4.269 8.846 10.036 9.608.391.084.922.258 1.057.592.121.303.079.778.039 1.085l-.171 1.027c-.053.303-.242 1.186 1.039.647 1.281-.54 6.911-4.069 9.428-6.967 1.739-1.907 2.572-3.843 2.572-5.992zm-14.92 2.482H6.625a.644.644 0 0 1-.644-.644V7.78a.644.644 0 1 1 1.288 0v3.72h1.811a.644.644 0 1 1 0 1.286zm2.478-.644a.644.644 0 1 1-1.288 0V7.78a.644.644 0 1 1 1.288 0v4.362zm5.792 0a.644.644 0 0 1-.443.612.636.636 0 0 1-.201.032.646.646 0 0 1-.517-.26l-2.238-3.046v2.662a.644.644 0 1 1-1.288 0V7.78a.644.644 0 0 1 .443-.612.64.64 0 0 1 .718.228l2.239 3.046V7.78a.644.644 0 1 1 1.287 0v4.362zm3.884-2.825a.644.644 0 1 1 0 1.288h-1.811v.895h1.811a.644.644 0 1 1 0 1.286h-2.455a.644.644 0 0 1-.644-.644V7.78c0-.355.289-.644.644-.644h2.455a.644.644 0 1 1 0 1.288h-1.811v.893h1.811z" />
    </svg>
  );
}

function FacebookIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  );
}

interface RealGalleryItem {
  src: string;
  title: string;
  tag: string;
  desc: string;
}

const REAL_PHOTOS: RealGalleryItem[] = [
  {
    src: '/images/sandeco/real-container-import-1.jpg',
    title: 'เปิดตู้คอนเทนเนอร์นำเข้าจากฝรั่งเศส',
    tag: 'Import Proof',
    desc: 'ถังไวน์ Bordeaux 225L บรรจุเต็มตู้คอนเทนเนอร์ นำเข้าตรงจากแหล่งผลิตไวน์ประเทศฝรั่งเศส',
  },
  {
    src: '/images/sandeco/real-unloading-truck.jpg',
    title: 'ลำเลียงสินค้าเข้าคลัง อ.โพธาราม จ.ราชบุรี',
    tag: 'Warehouse Logistics',
    desc: 'ทีมงานตรวจเช็กและคัดแยกสภาพถังไวน์ทุกใบอย่างประณีตก่อนจัดส่ง',
  },
  {
    src: '/images/sandeco/real-barrel-single.jpg',
    title: 'ถังไวน์ไม้โอ๊คฝรั่งเศสแท้ สภาพคัดเกรด',
    tag: 'Authentic Bordeaux',
    desc: 'ไม้โอ๊คหนา 27 มม. รัดเหล็กกัลวาไนซ์ 6 วง ลายไม้สวย สมบูรณ์ พร้อมใช้งาน',
  },
  {
    src: '/images/sandeco/real-barrel-rack-1.jpg',
    title: 'ถังไวน์ดัดแปลงตู้บาร์ / ชั้นวางขวดไวน์หมุน',
    tag: 'Custom Craftsmanship',
    desc: 'ดีไซน์พิเศษ ดัดแปลงเป็นตู้โชว์ไวน์แบบหมุนได้ในตัว เหมาะสำหรับตกแต่งร้านอาหารและไวน์บาร์',
  },
  {
    src: '/images/sandeco/real-barrel-warehouse.jpg',
    title: 'สต็อกถังไวน์พร้อมส่งในไทย',
    tag: 'Stock Ready',
    desc: 'พันฟิล์มป้องกันความชื้นและฝุ่นละออง พร้อมนัดชมสินค้าจริงที่คลัง จ.ราชบุรี',
  },
  {
    src: '/images/sandeco/real-barrel-rack-2.jpg',
    title: 'โครงสร้างชั้นวางขวดไวน์ไม้โอ๊คด้านใน',
    tag: 'Interior Detail',
    desc: 'งานไม้ประณีต ซ่อนกลไกหมุนเก็บขวดไวน์ได้หลายสิบขวด เพิ่มมูลค่าให้กับพื้นที่',
  },
  {
    src: '/images/sandeco/real-container-import-2.jpg',
    title: 'การจัดเรียงถังไวน์ในตู้คอนเทนเนอร์',
    tag: 'Direct Import',
    desc: 'ตราประทับชาโตว์ผู้ผลิตไวน์บอร์โดบนฝาถัง ชัดเจนทุกใบ',
  },
];

export default function SandecoWineBarrelPage() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [copiedAddress, setCopiedAddress] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [selectedPhoto, setSelectedPhoto] = useState<RealGalleryItem | null>(null);

  // Simple Lead Inquiry Form State
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    purpose: 'สนใจนำไปตกแต่งร้าน / คาเฟ่ / รีสอร์ท',
    message: '',
  });
  const [phoneError, setPhoneError] = useState('');
  const [apiError, setApiError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 15);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const validateThaiPhone = (phone: string): boolean => {
    const cleaned = phone.replace(/[^0-9]/g, '');
    return /^(0[689]\d{8}|0[2-57]\d{7,8})$/.test(cleaned);
  };

  const handleInquirySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setPhoneError('');
    setApiError('');

    if (!formData.name.trim()) {
      alert('กรุณากรอกชื่อผู้ติดต่อ');
      return;
    }

    if (!validateThaiPhone(formData.phone)) {
      setPhoneError('กรุณากรอกเบอร์โทรศัพท์ที่ถูกต้อง (9-10 หลัก เช่น 084-461-0110)');
      return;
    }

    setIsSubmitting(true);

    const leadPayload = {
      fullName: formData.name.trim(),
      phone: formData.phone.trim(),
      serviceType: `สนใจถังไวน์ไม้โอ๊คฝรั่งเศส - ${formData.purpose}`,
      notes: `วัตถุประสงค์: ${formData.purpose} | ข้อความ: ${formData.message || '-'}`,
      pageSource: "Sun d'koh Visual Salepage (Direct Inquiry)",
      submittedAt: new Date().toISOString(),
    };

    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(leadPayload),
      });

      if (!res.ok) {
        throw new Error('ไม่สามารถส่งข้อมูลได้');
      }

      pushToDataLayer({
        event: 'generate_lead',
        lead_type: 'direct_inquiry',
        button_name: 'submit_inquiry',
        page_location: window.location.href,
      });

      setIsSubmitted(true);
    } catch (err: any) {
      setApiError('ระบบขัดข้องชั่วคราว กรุณาโทรติดต่อ 084-461-0110 หรือแอดไลน์โดยตรงครับ');
    } finally {
      setIsSubmitting(false);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedAddress(true);
    setTimeout(() => setCopiedAddress(false), 2500);
  };

  const trackCta = (buttonName: string, leadType = 'cta_click') => {
    pushToDataLayer({
      event: 'cta_click',
      lead_type: leadType,
      button_name: buttonName,
      page_location: typeof window !== 'undefined' ? window.location.href : '',
    });
  };

  return (
    <div className="min-h-screen bg-stone-950 text-stone-100 font-sans antialiased selection:bg-amber-600 selection:text-white overflow-x-clip pb-20 lg:pb-0">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Store',
            name: 'ซันเดโก — ถังไวน์ไม้โอ๊คฝรั่งเศส Bordeaux 225L',
            url: 'https://sites.salesdesk-ai.com/sandeco-wine-barrel',
            image: 'https://sites.salesdesk-ai.com/images/sandeco/hero-bordeaux-cellar.jpg',
            telephone: '+66931523542',
            description: 'ถังไวน์ไม้โอ๊คฝรั่งเศสมือสองเกรดพรีเมียม แคว้น Bordeaux 225L ไม้หนา 27mm สต็อกพร้อมส่งในไทย',
          }),
        }}
      />
      {/* ------------------------------------------------------------- */}
      {/* 1. TOP ANNOUNCEMENT & STICKY LUXURY NAV HEADER                */}
      {/* ------------------------------------------------------------- */}
      <div className="bg-gradient-to-r from-amber-950 via-stone-900 to-amber-950 text-amber-200/90 text-xs py-2 px-4 border-b border-amber-900/40 text-center tracking-wide font-medium relative z-30">
        <div className="max-w-7xl mx-auto flex items-center justify-center gap-2 overflow-hidden text-ellipsis">
          <Wine className="w-3.5 h-3.5 text-amber-400 shrink-0" />
          <span className="whitespace-nowrap truncate text-[11px] sm:text-xs">
            ล็อตพิเศษนำเข้าจากแคว้น Bordeaux ฝรั่งเศส • ขนาดมาตรฐาน 225L ไม้หนา 27mm • สต็อกพร้อมส่งในไทย
          </span>
        </div>
      </div>

      <header
        className={`sticky top-0 z-50 w-full transition-all duration-300 ${
          isScrolled
            ? 'bg-stone-950/98 backdrop-blur-xl border-b border-amber-500/30 shadow-2xl shadow-black/80'
            : 'bg-stone-950/90 backdrop-blur-md border-b border-stone-800/80'
        }`}
      >
        <div
          className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-3 sm:gap-6 transition-all duration-300 ${
            isScrolled ? 'h-16 sm:h-[72px]' : 'h-20'
          }`}
        >
          {/* Brand Identity */}
          <Link href="#top" className="flex items-center gap-2.5 sm:gap-3 shrink-0 group">
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-gradient-to-br from-amber-600 via-amber-800 to-stone-900 border border-amber-500/40 flex items-center justify-center shadow-lg shadow-amber-950/50 group-hover:scale-105 transition-transform shrink-0">
              <Wine className="w-5 h-5 sm:w-6 sm:h-6 text-amber-200" />
            </div>
            <div className="shrink-0">
              <div className="text-xs sm:text-sm font-black tracking-wider text-amber-300 whitespace-nowrap">
                Sun d&apos;koh Thailand
              </div>
              <div className="text-[11px] text-stone-400 font-light flex items-center gap-1 whitespace-nowrap">
                <span>บจก. ซันเดโก</span>
                <span className="text-amber-500/70">•</span>
                <span className="text-stone-300">ถังไวน์บอร์โด 225L</span>
              </div>
            </div>
          </Link>

          {/* Desktop Navigation Links (Direct & Minimal) */}
          <nav className="hidden lg:flex items-center gap-6 xl:gap-8 text-xs 2xl:text-sm font-medium text-stone-300 shrink-0">
            <a href="#real-gallery" className="hover:text-amber-400 transition-colors whitespace-nowrap">
              ภาพสินค้าจริงจากโกดัง
            </a>
            <a href="#applications" className="hover:text-amber-400 transition-colors whitespace-nowrap">
              การใช้งาน & สเปก
            </a>
            <a href="#barrel-styles" className="hover:text-amber-400 transition-colors whitespace-nowrap">
              รูปแบบสินค้า
            </a>
            <a href="#contact" className="hover:text-amber-400 transition-colors whitespace-nowrap">
              นัดชมสินค้า & ติดต่อ
            </a>
          </nav>

          {/* Direct Contact Action Buttons (No Cart) */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            {/* Quick Call Button */}
            <a
              href={`tel:${PHONE_1_RAW}`}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-stone-900 border border-amber-500/50 hover:bg-stone-800 text-stone-100 text-xs font-bold whitespace-nowrap shrink-0 transition"
              title="โทรติดต่อฝ่ายขายทันที"
            >
              <PhoneCall className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span className="font-mono">{PHONE_1_DISPLAY}</span>
            </a>

            {/* LINE OA Button */}
            <a
              href={LINE_OA_URL}
              target="_blank"
              rel="noreferrer"
              onClick={() => trackCta('header_line_oa', 'line_click')}
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#06C755] hover:bg-[#05b34c] text-white text-xs font-bold whitespace-nowrap shrink-0 shadow-lg shadow-[#06C755]/20 transition"
            >
              <LineIcon className="w-4 h-4 shrink-0" />
              <span>แอดไลน์ขอรูปเพิ่ม</span>
            </a>

            {/* Mobile / Tablet Menu Toggle */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 rounded-xl bg-stone-900 border border-stone-700 text-stone-300 hover:text-white transition shrink-0"
              aria-label="เมนูนำทาง"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {isMobileMenuOpen && (
          <div className="lg:hidden bg-stone-950/98 border-b border-stone-800 px-4 py-4 space-y-3 backdrop-blur-xl">
            <nav className="flex flex-col space-y-2 text-sm font-semibold text-stone-200">
              <a
                href="#real-gallery"
                onClick={() => setIsMobileMenuOpen(false)}
                className="px-3 py-2 rounded-lg hover:bg-stone-900 hover:text-amber-400 transition"
              >
                ภาพสินค้าจริงจากโกดัง
              </a>
              <a
                href="#applications"
                onClick={() => setIsMobileMenuOpen(false)}
                className="px-3 py-2 rounded-lg hover:bg-stone-900 hover:text-amber-400 transition"
              >
                การใช้งาน & สเปกถัง 225L
              </a>
              <a
                href="#barrel-styles"
                onClick={() => setIsMobileMenuOpen(false)}
                className="px-3 py-2 rounded-lg hover:bg-stone-900 hover:text-amber-400 transition"
              >
                รูปแบบสินค้า & งานคัสตอม
              </a>
              <a
                href="#contact"
                onClick={() => setIsMobileMenuOpen(false)}
                className="px-3 py-2 rounded-lg hover:bg-stone-900 hover:text-amber-400 transition"
              >
                คลังสินค้า & นัดชมของจริง
              </a>
            </nav>

            <div className="pt-2 border-t border-stone-800 grid grid-cols-2 gap-2">
              <a
                href={`tel:${PHONE_1_RAW}`}
                className="py-2.5 rounded-xl bg-stone-900 border border-stone-700 text-stone-200 text-xs font-bold flex items-center justify-center gap-2"
              >
                <PhoneCall className="w-3.5 h-3.5 text-amber-400" />
                <span>โทรด่วน</span>
              </a>
              <a
                href={LINE_OA_URL}
                target="_blank"
                rel="noreferrer"
                className="py-2.5 rounded-xl bg-[#06C755] text-white text-xs font-bold flex items-center justify-center gap-2"
              >
                <LineIcon className="w-3.5 h-3.5" />
                <span>แอดไลน์</span>
              </a>
            </div>
          </div>
        )}
      </header>

      {/* ------------------------------------------------------------- */}
      {/* 2. CINEMATIC HERO SECTION (Visual-First, Minimal Copy)        */}
      {/* ------------------------------------------------------------- */}
      <section id="top" className="relative min-h-[85vh] lg:min-h-[88vh] flex items-center justify-center overflow-hidden border-b border-stone-800">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/sandeco/hero-bordeaux-cellar.jpg"
            alt="ถังไวน์ไม้โอ๊คฝรั่งเศส Bordeaux 225L ซันเดโก"
            fill
            priority
            sizes="100vw"
            className="object-cover object-[75%_center] lg:object-right brightness-105 contrast-[1.02]"
          />
          <div className="hidden lg:block absolute inset-0 bg-gradient-to-r from-stone-950 via-stone-950/90 via-45% to-transparent" />
          <div className="lg:hidden absolute inset-0 bg-gradient-to-b from-stone-950/90 via-transparent via-35% to-stone-950/90" />
          <div className="hidden lg:block absolute bottom-0 inset-x-0 h-28 bg-gradient-to-t from-stone-950 to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 w-full flex flex-col justify-between min-h-[75vh] lg:min-h-[80vh]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pt-2 sm:pt-6">
            <div className="lg:col-span-7 space-y-4 sm:space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-950/70 border border-amber-500/40 text-amber-300 text-xs font-semibold backdrop-blur-md shadow-lg shadow-black/50">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                <span>นำเข้าแท้ 100% จากแคว้น Bordeaux ประเทศฝรั่งเศส</span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-[3.25rem] font-black text-white tracking-tight leading-tight sm:leading-[1.25] drop-shadow-[0_2px_16px_rgba(0,0,0,0.95)]">
                <span className="block">ถังไวน์ไม้โอ๊คฝรั่งเศสมือสอง</span>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amber-400 to-yellow-200 block mt-1.5 sm:mt-2.5 pb-1">
                  Bordeaux 225 Litres
                </span>
                <span className="block text-xl sm:text-2xl lg:text-3xl font-medium text-stone-200 mt-1">
                  ไม้โอ๊คหนา 27 มม. สภาพคัดเกรดพรีเมียม
                </span>
              </h1>

              <p className="text-sm sm:text-base md:text-lg text-amber-200/90 font-medium tracking-wide drop-shadow max-w-xl mx-auto lg:mx-0">
                คัดเกรดพิเศษจากแหล่งผลิตไวน์บอร์โด พร้อมส่งมอบสู่ผู้ผลิตเครื่องดื่มและงานดีไซน์ทั่วไทย นัดชมสินค้าจริงได้ที่คลัง อ.โพธาราม จ.ราชบุรี
              </p>

              {/* Responsive Contact CTAs (Direct Call & LINE) */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3.5 pt-2 w-full sm:w-auto">
                <a
                  href={`tel:${PHONE_1_RAW}`}
                  onClick={() => trackCta('hero_call', 'phone_click')}
                  className="px-7 py-3.5 rounded-xl bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-500 hover:to-amber-400 text-stone-950 font-bold text-sm tracking-wide shadow-xl shadow-amber-900/40 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2"
                >
                  <PhoneCall className="w-4 h-4" />
                  <span>โทรสอบถามสต็อก: {PHONE_1_DISPLAY}</span>
                </a>
                <a
                  href={LINE_OA_URL}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => trackCta('hero_line_oa', 'line_click')}
                  className="px-6 py-3.5 rounded-xl bg-[#06C755] hover:bg-[#05b34c] text-white font-bold text-sm shadow-xl shadow-[#06C755]/20 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2"
                >
                  <LineIcon className="w-4 h-4" />
                  <span>แอดไลน์ขอชมรูปถังจริง</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 hidden lg:block" />
          </div>

          {/* 4 Feature Badges */}
          <div className="mt-8 lg:mt-10">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4 pt-4 border-t border-white/10">
              <div className="bg-stone-900/80 backdrop-blur-md border border-stone-800 p-3 sm:p-4 rounded-xl">
                <div className="text-[11px] sm:text-xs text-stone-400 font-light">แหล่งกำเนิด</div>
                <div className="text-xs sm:text-sm font-bold text-stone-100 mt-0.5">Bordeaux ฝรั่งเศสแท้</div>
              </div>

              <div className="bg-stone-900/80 backdrop-blur-md border border-stone-800 p-3 sm:p-4 rounded-xl">
                <div className="text-[11px] sm:text-xs text-stone-400 font-light">ขนาดบรรจุมาตรฐาน</div>
                <div className="text-xs sm:text-sm font-bold text-stone-100 mt-0.5">225 Litres (Barrique)</div>
              </div>

              <div className="bg-stone-900/80 backdrop-blur-md border border-stone-800 p-3 sm:p-4 rounded-xl">
                <div className="text-[11px] sm:text-xs text-stone-400 font-light">ความหนาเนื้อไม้โอ๊ค</div>
                <div className="text-xs sm:text-sm font-bold text-stone-100 mt-0.5">27 มิลลิเมตร แน่นหนา</div>
              </div>

              <div className="bg-stone-900/80 backdrop-blur-md border border-stone-800 p-3 sm:p-4 rounded-xl">
                <div className="text-[11px] sm:text-xs text-stone-400 font-light">จุดนัดชมสินค้า</div>
                <div className="text-xs sm:text-sm font-bold text-amber-400 mt-0.5">อ.โพธาราม จ.ราชบุรี</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------- */}
      {/* 3. REAL PHOTOS GALLERY (ภาพถ่ายจริงจากตู้คอนเทนเนอร์ & โกดัง)   */}
      {/* ------------------------------------------------------------- */}
      <section id="real-gallery" className="py-16 sm:py-20 bg-stone-950 border-b border-stone-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold mb-2">
                <Camera className="w-3.5 h-3.5 text-amber-400" />
                <span>Authentic Gallery • ภาพถ่ายจากสินค้าจริง</span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
                ภาพจริงจาก <span className="text-amber-400">ตู้คอนเทนเนอร์นำเข้า & โกดังราชบุรี</span>
              </h2>
              <p className="text-stone-400 text-sm sm:text-base mt-1">
                คลิกที่ภาพเพื่อดูรายละเอียดสภาพถัง ลายไม้โอ๊ค ตราประทับ และงานคัสตอมตู้บาร์
              </p>
            </div>

            <div className="flex items-center gap-3">
              <a
                href={LINE_OA_URL}
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2.5 rounded-xl bg-stone-900 border border-stone-700 hover:border-amber-500 text-stone-200 text-xs font-bold flex items-center gap-2 transition"
              >
                <LineIcon className="w-4 h-4 text-[#06C755]" />
                <span>ขอชมวิดีโอ & รูปถังเพิ่มเติมทางไลน์</span>
              </a>
            </div>
          </div>

          {/* Photo Gallery Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {REAL_PHOTOS.map((photo, idx) => (
              <div
                key={idx}
                onClick={() => setSelectedPhoto(photo)}
                className="group relative rounded-2xl overflow-hidden bg-stone-900 border border-stone-800 hover:border-amber-500/60 cursor-pointer transition-all duration-300 hover:shadow-2xl hover:shadow-black"
              >
                <div className="relative aspect-[4/3] sm:aspect-[1/1] overflow-hidden bg-stone-950">
                  <Image
                    src={photo.src}
                    alt={photo.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                {/* Badge Overlay */}
                <div className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-stone-950/80 backdrop-blur-md text-[11px] font-bold text-amber-300 border border-stone-700">
                  {photo.tag}
                </div>

                <div className="p-4 bg-gradient-to-t from-stone-950 via-stone-900/90 to-transparent">
                  <h3 className="font-bold text-white text-sm group-hover:text-amber-300 transition-colors">
                    {photo.title}
                  </h3>
                  <p className="text-xs text-stone-400 mt-1 line-clamp-2 leading-relaxed">
                    {photo.desc}
                  </p>
                  <div className="mt-3 flex items-center gap-1.5 text-xs text-amber-400 font-semibold">
                    <Eye className="w-3.5 h-3.5" />
                    <span>คลิกดูภาพขยาย</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {selectedPhoto && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setSelectedPhoto(null)}
        >
          <div
            className="relative max-w-3xl w-full bg-stone-900 border border-amber-600/40 rounded-2xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedPhoto(null)}
              className="absolute top-4 right-4 z-10 p-2 rounded-full bg-stone-950/80 text-white hover:bg-stone-800 transition"
              aria-label="ปิด"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative h-[60vh] sm:h-[70vh] w-full bg-stone-950 overflow-hidden">
              <Image
                src={selectedPhoto.src}
                alt={selectedPhoto.title}
                fill
                sizes="(max-width: 768px) 100vw, 768px"
                className="object-contain"
              />
            </div>

            <div className="p-5 sm:p-6 bg-stone-900 border-t border-stone-800 space-y-2">
              <div className="inline-block px-2 py-0.5 rounded bg-amber-500/10 text-amber-400 text-xs font-semibold">
                {selectedPhoto.tag}
              </div>
              <h3 className="text-lg font-bold text-white">{selectedPhoto.title}</h3>
              <p className="text-sm text-stone-300">{selectedPhoto.desc}</p>
              <div className="pt-3 flex flex-wrap gap-3">
                <a
                  href={`tel:${PHONE_1_RAW}`}
                  className="px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-500 text-stone-950 text-xs font-bold flex items-center gap-2"
                >
                  <PhoneCall className="w-3.5 h-3.5" />
                  <span>โทรสอบถามใบนี้: {PHONE_1_DISPLAY}</span>
                </a>
                <a
                  href={LINE_OA_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2 rounded-xl bg-[#06C755] hover:bg-[#05b34c] text-white text-xs font-bold flex items-center gap-2"
                >
                  <LineIcon className="w-3.5 h-3.5" />
                  <span>ส่งรูปคุยไลน์</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ------------------------------------------------------------- */}
      {/* 4. 3 APPLICATIONS & TECHNICAL SPECIFICATIONS (กระชับ เข้าใจง่าย) */}
      {/* ------------------------------------------------------------- */}
      <section id="applications" className="py-16 sm:py-20 bg-stone-900/60 border-b border-stone-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12 space-y-2">
            <span className="text-amber-400 text-xs uppercase tracking-widest font-bold">
              Versatile Applications & Specs
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
              การใช้งาน <span className="text-amber-400">3 มิติหลัก</span> & สเปกมาตรฐาน
            </h2>
            <p className="text-stone-300 text-sm sm:text-base">
              ถังไม้โอ๊คฝรั่งเศสแท้ เหมาะสำหรับทั้งงานหมักบ่มคุณภาพ และงานตกแต่งระดับไฮเอนด์
            </p>
          </div>

          {/* 3 Application Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
            <div className="p-6 rounded-2xl bg-stone-950 border border-stone-800 hover:border-amber-500/50 transition">
              <div className="w-12 h-12 rounded-xl bg-amber-950/70 border border-amber-600/30 flex items-center justify-center text-amber-400 mb-4">
                <Wine className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">1. บ่มไวน์ท้องถิ่น</h3>
              <p className="text-stone-300 text-sm leading-relaxed">
                การแลกเปลี่ยนออกซิเจนผ่านรูพรุนระดับไมโครของไม้โอ๊คฝรั่งเศส ช่วยให้แทนนินนุ่มลง ลดความฝาดกระด้าง และเติมโน้ตกลิ่นวานิลลา อบเชยอย่างเป็นธรรมชาติ
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-stone-950 border border-stone-800 hover:border-amber-500/50 transition">
              <div className="w-12 h-12 rounded-xl bg-amber-950/70 border border-amber-600/30 flex items-center justify-center text-amber-400 mb-4">
                <Flame className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">2. บ่มสุราคราฟต์ & สปิริต</h3>
              <p className="text-stone-300 text-sm leading-relaxed">
                นิยมนำไปบ่มวิสกี้, รัม, เบียร์คราฟต์ และเตกิลา เพื่อทำ Red Wine Cask Finish มอบสีอำพันทองประกายแดง และรสสัมผัสที่มีมิติลุ่มลึก
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-stone-950 border border-stone-800 hover:border-amber-500/50 transition">
              <div className="w-12 h-12 rounded-xl bg-amber-950/70 border border-amber-600/30 flex items-center justify-center text-amber-400 mb-4">
                <Building2 className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">3. ตกแต่งร้านอาหาร & รีสอร์ท</h3>
              <p className="text-stone-300 text-sm leading-relaxed">
                สร้างบรรยากาศชาโตว์ยุโรปแท้ นำไปจัดวางตกแต่งคาเฟ่, ไวน์บาร์, โรงแรม ดัดแปลงเป็นโต๊ะค็อกเทล หรือมุมถ่ายรูป Signature ของร้าน
              </p>
            </div>
          </div>

          {/* Technical Specs Blueprint Display */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-stone-950 border border-stone-800 rounded-3xl p-6 sm:p-10">
            {/* SVG Blueprint */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative rounded-2xl bg-stone-900 border border-amber-600/30 p-4 max-w-[280px] w-full">
                <svg viewBox="0 0 340 400" className="w-full h-auto drop-shadow-xl">
                  <defs>
                    <linearGradient id="barrelWoodGradMinimal" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#291e17" />
                      <stop offset="50%" stopColor="#543a25" />
                      <stop offset="100%" stopColor="#291e17" />
                    </linearGradient>
                    <linearGradient id="steelHoopGradMinimal" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#525252" />
                      <stop offset="50%" stopColor="#a3a3a3" />
                      <stop offset="100%" stopColor="#404040" />
                    </linearGradient>
                  </defs>

                  <path d="M 100 45 Q 60 200 100 355 L 240 355 Q 280 200 240 45 Z" fill="url(#barrelWoodGradMinimal)" stroke="#d97706" strokeWidth="2" />
                  <ellipse cx="170" cy="45" rx="70" ry="12" fill="#362217" stroke="#f59e0b" strokeWidth="1.5" />
                  <ellipse cx="170" cy="355" rx="70" ry="12" fill="#24150f" stroke="#d97706" strokeWidth="1.5" />
                  <circle cx="170" cy="200" r="7" fill="#1c1917" stroke="#f59e0b" strokeWidth="1.5" />

                  <ellipse cx="170" cy="65" rx="73" ry="11" fill="none" stroke="url(#steelHoopGradMinimal)" strokeWidth="6" />
                  <ellipse cx="170" cy="115" rx="83" ry="12" fill="none" stroke="url(#steelHoopGradMinimal)" strokeWidth="5.5" />
                  <ellipse cx="170" cy="165" rx="88" ry="13" fill="none" stroke="url(#steelHoopGradMinimal)" strokeWidth="5" />
                  <ellipse cx="170" cy="235" rx="88" ry="13" fill="none" stroke="url(#steelHoopGradMinimal)" strokeWidth="5" />
                  <ellipse cx="170" cy="285" rx="83" ry="12" fill="none" stroke="url(#steelHoopGradMinimal)" strokeWidth="5.5" />
                  <ellipse cx="170" cy="335" rx="73" ry="11" fill="none" stroke="url(#steelHoopGradMinimal)" strokeWidth="6" />

                  <text x="170" y="20" fill="#fbbf24" fontSize="12" fontWeight="bold" textAnchor="middle" fontFamily="monospace">ปาก 57 cm</text>
                  <text x="50" y="205" fill="#38bdf8" fontSize="12" fontWeight="bold" textAnchor="end" fontFamily="monospace">พุง 69 cm</text>
                  <text x="290" y="205" fill="#34d399" fontSize="12" fontWeight="bold" textAnchor="start" fontFamily="monospace">สูง 95 cm</text>
                </svg>
                <div className="text-center text-[11px] font-mono text-amber-300 mt-2 font-bold">
                  Bordeaux Barrique 225L
                </div>
              </div>
            </div>

            {/* Spec Details List */}
            <div className="lg:col-span-7 space-y-4">
              <h3 className="text-xl sm:text-2xl font-bold text-white">
                สัดส่วนและสเปกถังบอร์โดมาตรฐานฝรั่งเศส
              </h3>
              <div className="grid grid-cols-2 gap-3 pt-2 text-xs sm:text-sm">
                <div className="p-3 bg-stone-900 rounded-xl border border-stone-800">
                  <div className="text-stone-400 text-xs">ขนาดความจุ</div>
                  <div className="font-bold text-white text-base mt-0.5">225 Litres</div>
                </div>
                <div className="p-3 bg-stone-900 rounded-xl border border-stone-800">
                  <div className="text-stone-400 text-xs">ความหนาเนื้อไม้โอ๊ค</div>
                  <div className="font-bold text-white text-base mt-0.5">27 มิลลิเมตร</div>
                </div>
                <div className="p-3 bg-stone-900 rounded-xl border border-stone-800">
                  <div className="text-stone-400 text-xs">ความกว้างส่วนบน</div>
                  <div className="font-bold text-white text-base mt-0.5">57 เซนติเมตร</div>
                </div>
                <div className="p-3 bg-stone-900 rounded-xl border border-stone-800">
                  <div className="text-stone-400 text-xs">ความกว้างส่วนกลาง (พุง)</div>
                  <div className="font-bold text-white text-base mt-0.5">69 เซนติเมตร</div>
                </div>
                <div className="p-3 bg-stone-900 rounded-xl border border-stone-800">
                  <div className="text-stone-400 text-xs">ความสูงรวม</div>
                  <div className="font-bold text-white text-base mt-0.5">95 เซนติเมตร</div>
                </div>
                <div className="p-3 bg-stone-900 rounded-xl border border-stone-800">
                  <div className="text-stone-400 text-xs">สายรัดเหล็กกัลวาไนซ์</div>
                  <div className="font-bold text-white text-base mt-0.5">6 วง แน่นหนา</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------- */}
      {/* 5. BARREL STYLES / CATALOG (NO PRICES - CONTACT TO INQUIRE)     */}
      {/* ------------------------------------------------------------- */}
      <section id="barrel-styles" className="py-16 sm:py-20 bg-stone-950 border-b border-stone-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12 space-y-2">
            <span className="text-amber-400 text-xs uppercase tracking-widest font-bold">
              Available Barrel Styles
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
              รูปแบบถังไวน์ <span className="text-amber-400">ที่มีพร้อมให้บริการ</span>
            </h2>
            <p className="text-stone-300 text-sm sm:text-base">
              ท่านสามารถติดต่อเพื่อสอบถามราคา นัดหมายเข้ามาดูถังจริง หรือสั่งผลิตงานคัสตอมได้โดยตรง
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Style 1: Decor Grade */}
            <div className="bg-stone-900 border border-stone-800 rounded-2xl overflow-hidden flex flex-col justify-between group hover:border-amber-500/50 transition">
              <div>
                <div className="aspect-square bg-stone-950 overflow-hidden relative">
                  <Image
                    src="/images/sandeco/real-barrel-single.jpg"
                    alt="ถังไวน์ไม้โอ๊คฝรั่งเศส เกรดตกแต่ง"
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 bg-amber-600/90 text-stone-950 font-bold text-xs px-2.5 py-1 rounded">
                    เกรดตกแต่งสถานที่
                  </div>
                </div>
                <div className="p-5 space-y-2">
                  <h3 className="font-bold text-white text-base">ถังไวน์ Bordeaux 225L เกรดตกแต่ง</h3>
                  <p className="text-xs text-stone-400 leading-relaxed">
                    คัดผิวและลายไม้สวยงาม ขัดแต่งผิวภายนอกและเคลือบกันชื้น เหมาะสำหรับร้านอาหาร คาเฟ่ ไวน์บาร์
                  </p>
                </div>
              </div>
              <div className="p-5 pt-0">
                <a
                  href={`https://line.me/R/ti/p/${LINE_OA_ID}?text=${encodeURIComponent('สนใจสอบถามถังไวน์เกรดตกแต่ง 225L ครับ')}`}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => trackCta('style_decor_line', 'line_click')}
                  className="w-full py-2.5 rounded-xl bg-stone-800 hover:bg-amber-600 hover:text-stone-950 text-stone-200 text-xs font-bold transition flex items-center justify-center gap-1.5"
                >
                  <LineIcon className="w-4 h-4 text-[#06C755]" />
                  <span>สอบถามรายละเอียด & รูปภาพ</span>
                </a>
              </div>
            </div>

            {/* Style 2: Aging Grade */}
            <div className="bg-stone-900 border border-stone-800 rounded-2xl overflow-hidden flex flex-col justify-between group hover:border-amber-500/50 transition">
              <div>
                <div className="aspect-square bg-stone-950 overflow-hidden relative">
                  <Image
                    src="/images/sandeco/barrel-craft-spirits.jpg"
                    alt="ถังไวน์ไม้โอ๊คฝรั่งเศส เกรดบ่มไวน์และสุรา"
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 bg-emerald-600/90 text-white font-bold text-xs px-2.5 py-1 rounded">
                    เกรดหมักบ่ม (Watertight)
                  </div>
                </div>
                <div className="p-5 space-y-2">
                  <h3 className="font-bold text-white text-base">ถังไวน์ Bordeaux 225L เกรดหมักบ่ม</h3>
                  <p className="text-xs text-stone-400 leading-relaxed">
                    ผ่านการทดสอบกักเก็บของเหลวแน่นสนิท ไวน์แดงฝังลึกในเนื้อไม้ เหมาะบ่มไวน์, วิสกี้, รัม, เบียร์
                  </p>
                </div>
              </div>
              <div className="p-5 pt-0">
                <a
                  href={`https://line.me/R/ti/p/${LINE_OA_ID}?text=${encodeURIComponent('สนใจสอบถามถังไวน์เกรดบ่มไวน์และสุรา 225L ครับ')}`}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => trackCta('style_aging_line', 'line_click')}
                  className="w-full py-2.5 rounded-xl bg-stone-800 hover:bg-amber-600 hover:text-stone-950 text-stone-200 text-xs font-bold transition flex items-center justify-center gap-1.5"
                >
                  <LineIcon className="w-4 h-4 text-[#06C755]" />
                  <span>สอบถามสเปกการบ่ม & สต็อก</span>
                </a>
              </div>
            </div>

            {/* Style 3: Custom Wine Rack Bar */}
            <div className="bg-stone-900 border border-stone-800 rounded-2xl overflow-hidden flex flex-col justify-between group hover:border-amber-500/50 transition">
              <div>
                <div className="aspect-square bg-stone-950 overflow-hidden relative">
                  <Image
                    src="/images/sandeco/real-barrel-rack-1.jpg"
                    alt="ถังไวน์ดัดแปลงตู้บาร์ ชั้นวางขวดไวน์หมุน"
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 bg-amber-500 text-stone-950 font-bold text-xs px-2.5 py-1 rounded">
                    คัสตอมตู้บาร์หมุนในตัว
                  </div>
                </div>
                <div className="p-5 space-y-2">
                  <h3 className="font-bold text-white text-base">ตู้โชว์ไวน์แบบหมุนจากถังไวน์จริง</h3>
                  <p className="text-xs text-stone-400 leading-relaxed">
                    งานสั่งทำพิเศษ ซ่อนชั้นวางขวดไวน์แบบหมุนรอบตัว เหมาะเป็น Signature Display ในร้านและบ้านพัก
                  </p>
                </div>
              </div>
              <div className="p-5 pt-0">
                <a
                  href={`https://line.me/R/ti/p/${LINE_OA_ID}?text=${encodeURIComponent('สนใจงานคัสตอมถังไวน์ตู้บาร์หมุนครับ')}`}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => trackCta('style_custom_line', 'line_click')}
                  className="w-full py-2.5 rounded-xl bg-stone-800 hover:bg-amber-600 hover:text-stone-950 text-stone-200 text-xs font-bold transition flex items-center justify-center gap-1.5"
                >
                  <LineIcon className="w-4 h-4 text-[#06C755]" />
                  <span>สอบถามงานสั่งทำพิเศษ</span>
                </a>
              </div>
            </div>

            {/* Style 4: Bistro High Table */}
            <div className="bg-stone-900 border border-stone-800 rounded-2xl overflow-hidden flex flex-col justify-between group hover:border-amber-500/50 transition">
              <div>
                <div className="aspect-square bg-stone-950 overflow-hidden relative">
                  <Image
                    src="/images/sandeco/barrel-decor-table.jpg"
                    alt="โต๊ะบาร์ถังไวน์ไม้โอ๊ค Bordeaux 225L"
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 bg-stone-800 text-amber-300 font-bold text-xs px-2.5 py-1 rounded">
                    โต๊ะบาร์ทรงสูง
                  </div>
                </div>
                <div className="p-5 space-y-2">
                  <h3 className="font-bold text-white text-base">โต๊ะบาร์ถังไวน์พร้อมท็อปโต๊ะ</h3>
                  <p className="text-xs text-stone-400 leading-relaxed">
                    ความสูงมาตรฐานเคาน์เตอร์บาร์ พร้อมท็อปโต๊ะไม้หรือกระจกเทมเปอร์ แข็งแกร่ง รองรับน้ำหนักได้ดี
                  </p>
                </div>
              </div>
              <div className="p-5 pt-0">
                <a
                  href={`https://line.me/R/ti/p/${LINE_OA_ID}?text=${encodeURIComponent('สนใจโต๊ะบาร์ถังไวน์พร้อมท็อปโต๊ะครับ')}`}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => trackCta('style_table_line', 'line_click')}
                  className="w-full py-2.5 rounded-xl bg-stone-800 hover:bg-amber-600 hover:text-stone-950 text-stone-200 text-xs font-bold transition flex items-center justify-center gap-1.5"
                >
                  <LineIcon className="w-4 h-4 text-[#06C755]" />
                  <span>สอบถามแบบโต๊ะบาร์</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------- */}
      {/* 6. DIRECT INQUIRY & CONTACT FORM (ไม่มีตะกร้า - ติดต่อเข้ามาคุย) */}
      {/* ------------------------------------------------------------- */}
      <section id="contact" className="py-16 sm:py-20 bg-stone-900/60 border-b border-stone-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Contact Info Column */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <span className="text-amber-400 text-xs uppercase tracking-widest font-bold">
                  Direct Contact & Visit
                </span>
                <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight mt-1">
                  ติดต่อสอบถาม & <span className="text-amber-400">นัดชมถังจริง</span>
                </h2>
                <p className="text-stone-300 text-sm mt-2 leading-relaxed">
                  ยินดีต้อนรับผู้ประกอบการและลูกค้าทุกท่านเข้าชมถังไวน์ของจริงที่โกดังคัดแยก จ.ราชบุรี หรือโทรสอบถามทีมงานฝ่ายขายได้ทุกวัน
                </p>
              </div>

              <div className="space-y-3.5">
                {/* Phone Call Box */}
                <div className="p-4 rounded-2xl bg-stone-950 border border-stone-800 flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-amber-950/80 border border-amber-600/40 flex items-center justify-center text-amber-400 shrink-0">
                    <PhoneCall className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <div className="text-xs text-stone-400">เบอร์โทรศัพท์สายด่วน / ฝ่ายขาย</div>
                    <div className="flex flex-wrap items-center gap-3 mt-1">
                      <a href={`tel:${PHONE_1_RAW}`} className="text-base font-bold text-amber-300 hover:underline">
                        {PHONE_1_DISPLAY}
                      </a>
                      <span className="text-stone-600">•</span>
                      <a href={`tel:${PHONE_2_RAW}`} className="text-sm font-semibold text-stone-300 hover:underline">
                        {PHONE_2_DISPLAY}
                      </a>
                    </div>
                  </div>
                </div>

                {/* LINE OA Box */}
                <div className="p-4 rounded-2xl bg-stone-950 border border-stone-800 flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#06C755]/20 border border-[#06C755]/40 flex items-center justify-center text-[#06C755] shrink-0">
                    <LineIcon className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <div className="text-xs text-stone-400">LINE Official Account</div>
                    <div className="text-sm font-semibold text-white mt-0.5">
                      {LINE_ID ? `ID: ${LINE_ID}` : 'ติดต่อเจ้าหน้าที่ฝ่ายบริการลูกค้า'}
                    </div>
                    <a
                      href={LINE_OA_URL}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-1 inline-flex items-center gap-1 text-xs text-[#06C755] hover:underline font-bold"
                    >
                      <span>คลิกแอดไลน์คุยทันที</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>

                {/* Location Box */}
                <div className="p-4 rounded-2xl bg-stone-950 border border-stone-800 flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-amber-950/80 border border-amber-600/40 flex items-center justify-center text-amber-400 shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <div className="text-xs text-stone-400">ที่ตั้งคลังสินค้าและจุดรับของ</div>
                    <div className="text-xs font-semibold text-white mt-0.5">{ADDRESS_TEXT}</div>
                    <div className="mt-2 flex flex-wrap gap-2">
                      <button
                        onClick={() => copyToClipboard(ADDRESS_TEXT)}
                        className="text-[11px] text-amber-400 hover:text-amber-300 flex items-center gap-1 font-medium"
                      >
                        {copiedAddress ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                        <span>{copiedAddress ? 'คัดลอกแล้ว' : 'คัดลอกที่อยู่'}</span>
                      </button>
                      <span className="text-stone-600">•</span>
                      <a
                        href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ADDRESS_TEXT)}`}
                        target="_blank"
                        rel="noreferrer"
                        className="text-[11px] text-stone-300 hover:text-white underline flex items-center gap-1"
                      >
                        <ExternalLink className="w-3 h-3" />
                        <span>เปิด Google Maps</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Inquiry Form */}
            <div className="lg:col-span-7 bg-stone-950 border border-stone-800 p-6 sm:p-8 rounded-3xl shadow-xl">
              <h3 className="text-lg font-bold text-white mb-2 flex items-center gap-2">
                <FileText className="w-5 h-5 text-amber-400" />
                <span>ส่งข้อความให้ฝ่ายขายติดต่อกลับ</span>
              </h3>
              <p className="text-xs text-stone-400 mb-6">
                กรอกเบอร์โทรและระบุความต้องการ เจ้าหน้าที่จะติดต่อกลับพร้อมส่งรูปภาพและข้อมูลให้ทันที
              </p>

              {isSubmitted ? (
                <div className="p-6 bg-emerald-950/50 border border-emerald-500/40 rounded-2xl text-center space-y-3">
                  <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
                  <h4 className="text-base font-bold text-white">บันทึกข้อมูลเรียบร้อยแล้ว</h4>
                  <p className="text-xs text-stone-300 max-w-sm mx-auto">
                    เจ้าหน้าที่ บจก. ซันเดโก ได้รับข้อความของท่านแล้ว และจะติดต่อกลับโดยเร็วที่สุดครับ
                  </p>
                  <div className="pt-2">
                    <a
                      href={LINE_OA_URL}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#06C755] text-white text-xs font-bold"
                    >
                      <LineIcon className="w-4 h-4" />
                      <span>เปิดแชตทาง LINE เพื่อคุยด่วน</span>
                    </a>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleInquirySubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="inquiryName" className="block text-xs font-medium text-stone-300 mb-1">
                        ชื่อ-นามสกุล / ผู้ติดต่อ <span className="text-amber-500">*</span>
                      </label>
                      <input
                        id="inquiryName"
                        name="fullName"
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="คุณวิทวัส แสนสุข"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-stone-900 border border-stone-700 text-white text-xs focus:border-amber-500 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="inquiryPhone" className="block text-xs font-medium text-stone-300 mb-1">
                        เบอร์โทรศัพท์ติดต่อ <span className="text-amber-500">*</span>
                      </label>
                      <input
                        id="inquiryPhone"
                        name="phone"
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => {
                          setFormData({ ...formData, phone: e.target.value });
                          setPhoneError('');
                        }}
                        placeholder="084-461-0110"
                        className={`w-full px-3.5 py-2.5 rounded-xl bg-stone-900 border text-white text-xs focus:outline-none ${
                          phoneError ? 'border-red-500' : 'border-stone-700 focus:border-amber-500'
                        }`}
                      />
                      {phoneError && (
                        <p className="text-[11px] text-red-400 mt-1 flex items-center gap-1">
                          <AlertCircle className="w-3 h-3" />
                          <span>{phoneError}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="inquiryPurpose" className="block text-xs font-medium text-stone-300 mb-1">
                      รูปแบบที่สนใจ
                    </label>
                    <select
                      id="inquiryPurpose"
                      name="purpose"
                      value={formData.purpose}
                      onChange={(e) => setFormData({ ...formData, purpose: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-stone-900 border border-stone-700 text-white text-xs focus:border-amber-500 focus:outline-none"
                    >
                      <option value="สนใจนำไปตกแต่งร้าน / คาเฟ่ / รีสอร์ท">สนใจนำไปตกแต่งร้าน / คาเฟ่ / รีสอร์ท</option>
                      <option value="สนใจนำไปหมักบ่มไวน์ / สุราคราฟต์ (Watertight)">สนใจนำไปหมักบ่มไวน์ / สุราคราฟต์ (Watertight)</option>
                      <option value="สนใจถังไวน์คัสตอมตู้บาร์ / ชั้นวางขวดไวน์หมุน">สนใจถังไวน์คัสตอมตู้บาร์ / ชั้นวางขวดไวน์หมุน</option>
                      <option value="สนใจโต๊ะบาร์ทรงสูง หรือ สั่งซื้อจำนวนมาก">สนใจโต๊ะบาร์ทรงสูง หรือ สั่งซื้อจำนวนมาก</option>
                      <option value="ขอนัดหมายเข้าชมถังจริงที่โกดังราชบุรี">ขอนัดหมายเข้าชมถังจริงที่โกดังราชบุรี</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="inquiryMessage" className="block text-xs font-medium text-stone-300 mb-1">
                      ข้อความเพิ่มเติม (ถ้ามี)
                    </label>
                    <textarea
                      id="inquiryMessage"
                      name="message"
                      rows={2}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="เช่น ต้องการสอบถามจำนวน 4 ใบ นำไปส่งที่เชียงใหม่ หรือขอนัดดูถังวันเสาร์"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-stone-900 border border-stone-700 text-white text-xs focus:border-amber-500 focus:outline-none"
                    />
                  </div>

                  {apiError && (
                    <div className="p-3 bg-red-950/60 border border-red-500/50 rounded-xl text-red-300 text-xs">
                      {apiError}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3.5 rounded-xl bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-500 hover:to-amber-400 text-stone-950 font-bold text-xs tracking-wide shadow-lg disabled:opacity-60 transition flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? (
                      <>
                        <RefreshCw className="w-4 h-4 animate-spin" />
                        <span>กำลังส่งข้อมูล...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>ส่งข้อมูลให้ฝ่ายขายติดต่อกลับ</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------- */}
      {/* 7. FOOTER                                                     */}
      {/* ------------------------------------------------------------- */}
      <footer className="bg-stone-950 text-stone-400 text-xs py-10 border-t border-stone-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
            <div>
              <div className="text-base font-bold text-amber-400 tracking-wider">
                Sun d&apos;koh Thailand Co., Ltd.
              </div>
              <div className="text-xs text-stone-400 mt-0.5">
                ผู้นำเข้าถังไวน์ไม้โอ๊คฝรั่งเศส Bordeaux 225L คุณภาพคัดเกรดพรีเมียม
              </div>
            </div>

            <div className="flex flex-wrap justify-center gap-5 text-xs text-stone-300">
              <a href="#real-gallery" className="hover:text-amber-400 transition">ภาพจริง</a>
              <a href="#applications" className="hover:text-amber-400 transition">สเปกถัง</a>
              <a href="#barrel-styles" className="hover:text-amber-400 transition">รูปแบบสินค้า</a>
              <a href="#contact" className="hover:text-amber-400 transition">ติดต่อเรา</a>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-4 border-t border-stone-900 text-[11px] text-stone-500">
            <div>© 2026 {BRAND_NAME}. All rights reserved.</div>
            <div>
              ออกแบบและพัฒนาโดย{' '}
              <a
                href={`https://line.me/R/ti/p/@fhu6688s?text=${encodeURIComponent('สนใจบริการสร้างเว็บไซต์เซลเพจครับ')}`}
                target="_blank"
                rel="noreferrer"
                className="text-amber-400 font-semibold underline hover:text-amber-300"
              >
                SalesDesk AI
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* ------------------------------------------------------------- */}
      {/* 8. FIXED STICKY MOBILE ACTION BAR (Direct Call & LINE)        */}
      {/* ------------------------------------------------------------- */}
      <div className="lg:hidden fixed bottom-0 inset-x-0 z-50 bg-stone-950/95 backdrop-blur-lg border-t border-stone-800 p-2.5 pb-[max(0.65rem,env(safe-area-inset-bottom))] shadow-2xl">
        <div className="grid grid-cols-2 gap-2">
          <a
            href={`tel:${PHONE_1_RAW}`}
            onClick={() => trackCta('mobile_sticky_call', 'phone_click')}
            className="py-3 rounded-xl bg-stone-900 border border-amber-500/50 text-stone-100 flex items-center justify-center gap-2 text-xs font-bold active:scale-95 transition"
          >
            <PhoneCall className="w-4 h-4 text-amber-400" />
            <span>โทร {PHONE_1_DISPLAY}</span>
          </a>

          <a
            href={LINE_OA_URL}
            target="_blank"
            rel="noreferrer"
            onClick={() => trackCta('mobile_sticky_line', 'line_click')}
            className="py-3 rounded-xl bg-[#06C755] hover:bg-[#05b34c] text-white flex items-center justify-center gap-2 text-xs font-black shadow-lg active:scale-95 transition"
          >
            <LineIcon className="w-4 h-4" />
            <span>แอดไลน์ขอรูปเพิ่ม</span>
          </a>
        </div>
      </div>
    </div>
  );
}
