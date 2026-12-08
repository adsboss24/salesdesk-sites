'use client';

import React, { useState } from 'react';
import { Calculator, MessageCircle, TrendingUp, AlertTriangle, Sparkles } from 'lucide-react';
import { buildSalesDeskLineUrl } from '@/lib/line-url';
import TrackableLineButton from '@/components/TrackableLineButton';

type FunnelType = 'chat' | 'slow_web';

export default function AdWasteCalculator() {
  const [monthlyBudget, setMonthlyBudget] = useState<number>(30000);
  const [funnelType, setFunnelType] = useState<FunnelType>('chat');

  const wasteRate = funnelType === 'chat' ? 0.55 : 0.6;
  const recoveryRate = 0.72;
  const avgOrderValue = 1800;

  const monthlyWaste = Math.round(monthlyBudget * wasteRate);
  const recoveredBudget = Math.round(monthlyWaste * recoveryRate);
  const projectedExtraOrders = Math.max(1, Math.round(recoveredBudget / (avgOrderValue * 0.35)));
  const projectedExtraRevenue = projectedExtraOrders * avgOrderValue;

  const lineHref = buildSalesDeskLineUrl(
    `สวัสดีครับ สนใจทำเซลเพจลดค่าแอดรั่วไหล งบยิงแอดประมาณ ฿${monthlyBudget.toLocaleString()}/เดือนครับ`
  );

  return (
    <section
      id="roi-calculator"
      className="py-16 md:py-24 bg-slate-950 border-t border-slate-800/80 relative overflow-hidden"
    >
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-teal-500/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="max-w-5xl mx-auto px-4 relative z-10">
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-12">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-300 uppercase tracking-widest bg-amber-950/80 px-3.5 py-1 rounded-full border border-amber-500/30">
            <Calculator className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Ad Waste &amp; ROI Calculator</span>
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white">
            คำนวณค่าแอดที่รั่วไหลในแต่ละเดือน
          </h2>
          <p className="text-sm text-slate-400">
            ลองปรับงบโฆษณาของคุณ เพื่อดูว่าคุณกำลังเสียค่าแอดไปกับ &ldquo;แชตเงียบ&rdquo; หรือ &ldquo;เว็บโหลดช้า&rdquo; เดือนละเท่าไหร่
          </p>
        </div>

        <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 sm:p-10 shadow-2xl space-y-8">
          {/* Controls */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-7 space-y-3">
              <div className="flex items-center justify-between gap-4">
                <label
                  htmlFor="ad-budget-range"
                  className="text-sm font-bold text-slate-200"
                >
                  งบยิงแอดต่อเดือนของคุณ:
                </label>
                <span className="text-xl sm:text-2xl font-black text-teal-300 font-mono">
                  ฿{monthlyBudget.toLocaleString()}
                </span>
              </div>
              <input
                id="ad-budget-range"
                type="range"
                min={5000}
                max={300000}
                step={5000}
                value={monthlyBudget}
                onChange={(e) => setMonthlyBudget(Number(e.target.value))}
                className="w-full h-2.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-teal-400"
              />
              <div className="flex justify-between text-[11px] text-slate-500 font-mono">
                <span>฿5,000</span>
                <span>฿150,000</span>
                <span>฿300,000</span>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-2">
              <span className="block text-sm font-bold text-slate-200">
                ช่องทางที่ยิงแอดอยู่ปัจจุบัน:
              </span>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setFunnelType('chat')}
                  className={`px-3 py-3 rounded-xl text-xs sm:text-sm font-bold transition cursor-pointer min-h-11 ${
                    funnelType === 'chat'
                      ? 'bg-gradient-to-r from-teal-500 to-emerald-500 text-slate-950 shadow-lg shadow-teal-500/20'
                      : 'bg-slate-950 text-slate-300 border border-slate-800 hover:border-slate-700'
                  }`}
                >
                  ยิงแอดเข้าแชต / Inbox
                </button>
                <button
                  type="button"
                  onClick={() => setFunnelType('slow_web')}
                  className={`px-3 py-3 rounded-xl text-xs sm:text-sm font-bold transition cursor-pointer min-h-11 ${
                    funnelType === 'slow_web'
                      ? 'bg-gradient-to-r from-teal-500 to-emerald-500 text-slate-950 shadow-lg shadow-teal-500/20'
                      : 'bg-slate-950 text-slate-300 border border-slate-800 hover:border-slate-700'
                  }`}
                >
                  เว็บโหลดช้า &gt; 5 วิ
                </button>
              </div>
            </div>
          </div>

          {/* Results */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="bg-gradient-to-b from-rose-950/40 to-slate-950 border border-rose-500/30 rounded-2xl p-6 space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold text-rose-300 uppercase tracking-wider">
                <AlertTriangle className="w-4 h-4 text-rose-400" aria-hidden="true" />
                <span>ค่าแอดที่สูญเปล่าโดยประมาณ / เดือน</span>
              </div>
              <p className="text-3xl sm:text-4xl font-black text-amber-300 font-mono">
                ฿{monthlyWaste.toLocaleString()}
              </p>
              <p className="text-xs text-slate-300 leading-relaxed">
                {funnelType === 'chat'
                  ? 'จากการทักแล้วอ่านไม่ตอบ แอดมินตอบช้าเกิน 3 นาที และลูกค้าเปลี่ยนใจ'
                  : 'จากอัตรา Bounce Rate ของเว็บที่โหลดช้าเกิน 3-5 วินาทีบนมือถือ'}
              </p>
            </div>

            <div className="bg-gradient-to-b from-emerald-950/40 to-slate-950 border border-emerald-500/40 rounded-2xl p-6 space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold text-emerald-300 uppercase tracking-wider">
                <TrendingUp className="w-4 h-4 text-emerald-400" aria-hidden="true" />
                <span>งบที่กู้คืนได้ + โอกาสยอดขายเพิ่ม / เดือน</span>
              </div>
              <div className="flex items-baseline gap-3 flex-wrap">
                <p className="text-3xl sm:text-4xl font-black text-emerald-300 font-mono">
                  +฿{projectedExtraRevenue.toLocaleString()}
                </p>
                <span className="text-xs font-bold text-teal-200 bg-teal-950/80 px-2.5 py-1 rounded-full border border-teal-500/30">
                  ประหยัดค่าแอด ~฿{recoveredBudget.toLocaleString()}/ด.
                </span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                คาดการณ์ออเดอร์เพิ่มขึ้นประมาณ <strong className="text-white">+{projectedExtraOrders} ออเดอร์/เดือน</strong> ด้วยเซลเพจ 0.8 วิ + ระบบปิดการขาย COD 24 ชม.
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2 border-t border-slate-800">
            <p className="text-[11px] text-slate-400">
              * ตัวเลขประมาณการจากค่าเฉลี่ยสถิติ Conversion Rate ของธุรกิจออนไลน์
            </p>
            <TrackableLineButton
              href={lineHref}
              buttonName="roi_calculator_line"
              leadValue={4990}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-teal-500 to-emerald-500 hover:from-teal-600 hover:to-emerald-600 text-slate-950 font-black text-sm shadow-lg shadow-teal-500/25 transition active:scale-95 min-h-11 whitespace-nowrap"
            >
              <Sparkles className="w-4 h-4" aria-hidden="true" />
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>อุดรูรั่วค่าแอดทันที (ปรึกษาฟรีใน LINE)</span>
            </TrackableLineButton>
          </div>
        </div>
      </div>
    </section>
  );
}
