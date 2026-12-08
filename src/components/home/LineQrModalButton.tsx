'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { QrCode, X, Copy, Check, MessageCircle } from 'lucide-react';
import { buildSalesDeskLineUrl } from '@/lib/line-url';
import TrackableLineButton from '@/components/TrackableLineButton';

interface LineQrModalButtonProps {
  variant?: 'header' | 'footer';
  className?: string;
}

export default function LineQrModalButton({
  variant = 'header',
  className,
}: LineQrModalButtonProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  const handleCopyId = async () => {
    try {
      await navigator.clipboard.writeText('@fhu6688s');
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  const defaultHeaderClass =
    'hidden xl:inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 hover:border-teal-500/50 text-slate-200 hover:text-white text-xs font-bold transition min-h-11 cursor-pointer whitespace-nowrap';
  const defaultFooterClass =
    'inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 text-xs font-bold transition cursor-pointer';

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className={className || (variant === 'footer' ? defaultFooterClass : defaultHeaderClass)}
        aria-label="เปิด QR Code และคัดลอก LINE ID @fhu6688s"
      >
        <QrCode className="w-4 h-4 text-teal-400" aria-hidden="true" />
        <span>{variant === 'footer' ? 'QR / คัดลอก ID' : 'QR LINE'}</span>
      </button>

      {isOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/80 backdrop-blur-md p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="line-qr-modal-title"
          onClick={() => setIsOpen(false)}
        >
          <div
            className="relative w-full max-w-sm rounded-3xl border border-slate-700 bg-slate-900 p-6 text-center shadow-2xl space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="ปิดหน้าต่าง QR Code"
              className="absolute right-4 top-4 w-9 h-9 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white flex items-center justify-center transition cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>

            <div className="space-y-1 pt-1">
              <span className="text-[11px] font-bold uppercase tracking-widest text-teal-400">
                SalesDesk Sites Official
              </span>
              <h3 id="line-qr-modal-title" className="text-xl font-black text-white">
                สแกน QR เพิ่มเพื่อน LINE OA
              </h3>
              <p className="text-xs text-slate-400">
                ใช้มือถือสแกน หรือคัดลอกไอดีเพื่อทักปรึกษาทีมงานได้ทันที
              </p>
            </div>

            <div className="mx-auto w-fit rounded-2xl bg-white p-3 shadow-lg">
              <Image
                src="/images/line-official-qr.png"
                alt="QR Code LINE Official Account @fhu6688s"
                width={220}
                height={220}
                className="w-[220px] h-[220px] object-contain"
              />
            </div>

            <div className="flex items-center justify-between gap-2 rounded-xl border border-slate-700 bg-slate-950 px-4 py-2.5">
              <div className="text-left">
                <span className="block text-[10px] text-slate-400">LINE Official ID</span>
                <span className="text-sm font-black text-emerald-400 font-mono">@fhu6688s</span>
              </div>
              <button
                type="button"
                onClick={handleCopyId}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-bold text-white transition cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                    <span className="text-emerald-300">คัดลอกแล้ว!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-teal-400" aria-hidden="true" />
                    <span>คัดลอก</span>
                  </>
                )}
              </button>
            </div>

            <TrackableLineButton
              href={buildSalesDeskLineUrl('สนใจบริการสร้างเว็บไซต์เซลเพจครับ')}
              buttonName="qr_modal_open_line"
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-gradient-to-r from-teal-500 to-emerald-500 hover:from-teal-600 hover:to-emerald-600 text-slate-950 font-black text-sm shadow-lg shadow-teal-500/20 transition active:scale-95"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>เปิดแอป LINE ทันที</span>
            </TrackableLineButton>
          </div>
        </div>
      )}
    </>
  );
}
