'use client';

import React, { useState } from 'react';
import { Send, Loader2, CheckCircle2, AlertCircle, MessageCircle } from 'lucide-react';
import { pushToDataLayer } from '@/lib/gtm';
import { buildSalesDeskLineUrl } from '@/lib/line-url';
import TrackableLineButton from '@/components/TrackableLineButton';

type Status = 'idle' | 'submitting' | 'success' | 'error';

export default function LeadForm() {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [note, setNote] = useState('');
  const [status, setStatus] = useState<Status>('idle');
  const [message, setMessage] = useState('');

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus('submitting');
    setMessage('');

    try {
      const response = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: fullName.trim(),
          phone: phone.trim(),
          serviceType: 'เซลเพจ SalesDesk Sites',
          notes: note.trim(),
          pageSource: 'sites.salesdesk-ai.com — Final CTA form',
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        setStatus('error');
        setMessage(data?.error || 'ส่งข้อมูลไม่สำเร็จ กรุณาลองอีกครั้ง หรือทัก LINE');
        return;
      }

      pushToDataLayer({
        event: 'generate_lead',
        lead_type: 'lead_form',
        button_name: 'final_cta_lead_form',
        page_location: typeof window !== 'undefined' ? window.location.href : '',
      });

      setStatus('success');
      setMessage('ได้รับข้อมูลแล้ว ทีมงานจะติดต่อกลับภายใน 24 ชม.');
      setFullName('');
      setPhone('');
      setNote('');
    } catch {
      setStatus('error');
      setMessage('เชื่อมต่อไม่สำเร็จ กรุณาลองอีกครั้ง หรือทัก LINE');
    }
  };

  if (status === 'success') {
    return (
      <div className="space-y-3">
        <div
          role="status"
          className="flex items-center justify-center gap-3 rounded-2xl border border-emerald-500/40 bg-emerald-950/40 px-5 py-6 text-center text-sm font-bold text-emerald-200"
        >
          <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
          <span>{message}</span>
        </div>
        <TrackableLineButton
          href={buildSalesDeskLineUrl('ส่งข้อมูลขอใบเสนอราคาผ่านหน้าเว็บเรียบร้อยแล้วครับ')}
          buttonName="lead_form_success_line"
          className="w-full inline-flex items-center justify-center gap-2 min-h-11 rounded-xl border border-teal-500/40 bg-slate-950 hover:bg-slate-800 text-teal-300 font-bold text-xs sm:text-sm transition"
        >
          <MessageCircle className="w-4 h-4" aria-hidden="true" />
          <span>หรือทักแชต LINE ด่วนเลย (@fhu6688s)</span>
        </TrackableLineButton>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="w-full text-left space-y-3">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label htmlFor="lead-name" className="block text-xs font-bold text-slate-300 mb-1.5">
            ชื่อผู้ติดต่อ
          </label>
          <input
            id="lead-name"
            name="fullName"
            type="text"
            required
            autoComplete="name"
            value={fullName}
            onChange={(event) => setFullName(event.target.value)}
            placeholder="เช่น คุณสมชาย"
            className="w-full min-h-12 rounded-xl border border-slate-700 bg-slate-900 px-4 text-sm text-white placeholder:text-slate-500 focus:border-teal-400 focus:outline-none focus:ring-2 focus:ring-teal-400/40"
          />
        </div>
        <div>
          <label htmlFor="lead-phone" className="block text-xs font-bold text-slate-300 mb-1.5">
            เบอร์โทรศัพท์
          </label>
          <input
            id="lead-phone"
            name="phone"
            type="tel"
            required
            inputMode="tel"
            autoComplete="tel"
            value={phone}
            onChange={(event) => setPhone(event.target.value)}
            placeholder="08X-XXX-XXXX"
            className="w-full min-h-12 rounded-xl border border-slate-700 bg-slate-900 px-4 text-sm text-white placeholder:text-slate-500 focus:border-teal-400 focus:outline-none focus:ring-2 focus:ring-teal-400/40"
          />
        </div>
      </div>

      <div>
        <label htmlFor="lead-note" className="block text-xs font-bold text-slate-300 mb-1.5">
          สินค้าหรือบริการที่ต้องการทำเซลเพจ <span className="font-normal text-slate-500">(ไม่บังคับ)</span>
        </label>
        <input
          id="lead-note"
          name="notes"
          type="text"
          value={note}
          onChange={(event) => setNote(event.target.value)}
          placeholder="เช่น ร้านขายเสื้อผ้าแฟชั่น ต้องการระบบ COD"
          className="w-full min-h-12 rounded-xl border border-slate-700 bg-slate-900 px-4 text-sm text-white placeholder:text-slate-500 focus:border-teal-400 focus:outline-none focus:ring-2 focus:ring-teal-400/40"
        />
      </div>

      <button
        type="submit"
        disabled={status === 'submitting'}
        className="w-full inline-flex items-center justify-center gap-2 min-h-12 rounded-xl bg-gradient-to-r from-teal-500 to-emerald-500 hover:from-teal-600 hover:to-emerald-600 text-slate-950 font-black text-sm shadow-xl shadow-teal-500/25 transition active:scale-95 disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {status === 'submitting' ? (
          <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
        ) : (
          <Send className="w-4 h-4" aria-hidden="true" />
        )}
        <span>{status === 'submitting' ? 'กำลังส่งข้อมูล...' : 'ขอใบเสนอราคา & ตัวอย่างฟรี'}</span>
      </button>

      {status === 'error' && (
        <p role="alert" className="flex items-center gap-2 text-xs font-semibold text-rose-300">
          <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{message}</span>
        </p>
      )}

      <p className="text-[11px] text-slate-500">
        ข้อมูลนี้ใช้เพื่อติดต่อกลับเรื่องใบเสนอราคาเท่านั้น ไม่มีการส่งต่อให้บุคคลที่สาม
      </p>
    </form>
  );
}
