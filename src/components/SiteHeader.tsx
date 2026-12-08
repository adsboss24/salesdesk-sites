'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Flame, MessageCircle, Menu, X, ArrowRight } from 'lucide-react';
import TrackableLineButton from '@/components/TrackableLineButton';
import LineQrModalButton from '@/components/home/LineQrModalButton';

const NAV_LINKS = [
  { href: '/#seo-breakthrough', label: 'AI SEO ปลดล็อกแอด' },
  { href: '/#pricing', label: 'แพ็กเกจราคา' },
  { href: '/blog', label: 'บทความ & ความรู้' },
  { href: '/#tracking', label: 'ระบบ Tracking & แอด' },
  { href: '/#faqs', label: 'คำถามที่พบบ่อย' },
];

import { buildSalesDeskLineUrl } from '@/lib/line-url';

const LINE_HREF = buildSalesDeskLineUrl('สนใจบริการสร้างเว็บไซต์เซลเพจครับ');

export default function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    if (!isMenuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isMenuOpen]);

  return (
    <header className="sticky top-0 z-50 bg-slate-950/95 backdrop-blur-md border-b border-slate-800 shadow-lg shadow-black/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2.5 lg:py-3.5 flex items-center justify-between gap-3">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 shrink-0 min-h-11">
          <Image
            src="/images/salesdesk-logo-square.png"
            alt="SalesDesk AI Logo"
            width={40}
            height={40}
            className="w-9 h-9 lg:w-10 lg:h-10 rounded-xl object-contain shadow-lg shadow-teal-500/20 bg-slate-900 border border-slate-700/60 p-1 shrink-0"
          />
          <span className="block leading-tight">
            <span className="text-base lg:text-lg font-black tracking-tight text-white block whitespace-nowrap">
              SalesDesk <span className="text-teal-400">Sites</span>
            </span>
            <span className="hidden sm:block text-[10px] text-slate-400 uppercase tracking-widest font-medium whitespace-nowrap">
              Psychological Salepage Studio
            </span>
          </span>
        </Link>

        {/* Desktop navigation */}
        <nav aria-label="เมนูหลัก" className="hidden lg:flex items-center gap-1">
          <Link
            href="/#seo-breakthrough"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-amber-300 hover:text-amber-200 transition px-3 py-2 rounded-lg bg-amber-500/10 border border-amber-500/30 hover:border-amber-500/60 whitespace-nowrap"
          >
            <Flame className="w-4 h-4 text-amber-400" aria-hidden="true" />
            <span>AI SEO ปลดล็อกแอด</span>
          </Link>
          {NAV_LINKS.slice(1).map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-semibold text-slate-300 hover:text-white transition px-3 py-2 rounded-lg whitespace-nowrap"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2 shrink-0">
          <LineQrModalButton variant="header" />
          <TrackableLineButton
            href={LINE_HREF}
            buttonName="nav_cta_line"
            className="inline-flex items-center justify-center gap-2 px-3.5 py-2.5 lg:px-5 rounded-xl bg-gradient-to-r from-teal-500 to-emerald-500 hover:from-teal-600 hover:to-emerald-600 text-slate-950 font-bold text-sm shadow-md shadow-teal-500/20 transition active:scale-95 min-h-11 whitespace-nowrap"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            <span className="hidden sm:inline">ขอตัวอย่างฟรีใน LINE</span>
            <span className="sm:hidden">LINE</span>
          </TrackableLineButton>

          <button
            type="button"
            onClick={() => setIsMenuOpen((open) => !open)}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
            aria-label={isMenuOpen ? 'ปิดเมนู' : 'เปิดเมนู'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl bg-slate-900 border border-slate-700 text-slate-200 hover:text-white hover:border-slate-600 transition active:scale-95"
          >
            {isMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu sheet */}
      {isMenuOpen && (
        <div
          id="mobile-menu"
          className="lg:hidden border-t border-slate-800 bg-slate-950/98 backdrop-blur-md"
        >
          <nav aria-label="เมนูหลักบนมือถือ" className="max-w-7xl mx-auto px-4 py-3">
            <ul className="space-y-1">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setIsMenuOpen(false)}
                    className="flex items-center justify-between gap-3 px-3 py-3 rounded-xl text-sm font-semibold text-slate-200 hover:text-white hover:bg-slate-900 transition min-h-11"
                  >
                    <span>{link.label}</span>
                    <ArrowRight className="w-4 h-4 text-slate-500" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      )}
    </header>
  );
}
