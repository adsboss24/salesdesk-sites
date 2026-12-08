'use client';

import React from 'react';
import { MessageCircle, PhoneCall, Tag } from 'lucide-react';
import { buildSalesDeskLineUrl } from '@/lib/line-url';
import TrackableLineButton from '@/components/TrackableLineButton';

/**
 * Fixed mobile action bar — the pattern the site itself sells as
 * "Fixed Mobile Action Bar". Hidden from lg up, where the header is always visible.
 */
export default function MobileActionBar() {
  return (
    <div
      className="lg:hidden fixed inset-x-0 bottom-0 z-40 border-t border-slate-800 bg-slate-950/95 backdrop-blur-md"
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
    >
      <nav aria-label="ปุ่มติดต่อด่วน" className="flex items-stretch gap-2 px-3 py-2">
        <a
          href="tel:0817726444"
          className="flex-1 inline-flex flex-col items-center justify-center gap-0.5 min-h-12 rounded-xl bg-slate-900 border border-slate-700 text-slate-200 text-[11px] font-bold active:scale-95 transition"
        >
          <PhoneCall className="w-4 h-4 text-teal-400" aria-hidden="true" />
          <span>โทรเลย</span>
        </a>
        <a
          href="#pricing"
          className="flex-1 inline-flex flex-col items-center justify-center gap-0.5 min-h-12 rounded-xl bg-slate-900 border border-slate-700 text-slate-200 text-[11px] font-bold active:scale-95 transition"
        >
          <Tag className="w-4 h-4 text-amber-400" aria-hidden="true" />
          <span>ดูแพ็กเกจ</span>
        </a>
        <TrackableLineButton
          href={buildSalesDeskLineUrl('สนใจบริการสร้างเว็บไซต์เซลเพจครับ')}
          buttonName="mobile_action_bar_line"
          className="flex-[1.6] inline-flex flex-col items-center justify-center gap-0.5 min-h-12 rounded-xl bg-gradient-to-r from-teal-500 to-emerald-500 text-slate-950 text-xs font-black active:scale-95 transition"
        >
          <MessageCircle className="w-4 h-4" aria-hidden="true" />
          <span>ขอตัวอย่างฟรี</span>
        </TrackableLineButton>
      </nav>
    </div>
  );
}
