'use client';

import React, { useState } from 'react';
import { CreditCard } from 'lucide-react';
import { pushToDataLayer } from '@/lib/gtm';
import { buildSalesDeskLineUrl } from '@/lib/line-url';

interface PricingCheckoutButtonProps {
  planId: 'starter' | 'pro' | 'starter_monthly' | 'pro_monthly';
  label: string;
  className?: string;
  iconClassName?: string;
}

export default function PricingCheckoutButton({
  planId,
  label,
  className = 'w-full inline-flex items-center justify-center gap-1.5 min-h-11 py-2.5 text-xs font-semibold text-slate-300 hover:text-teal-300 transition cursor-pointer disabled:opacity-60',
  iconClassName = 'w-3.5 h-3.5 text-slate-400',
}: PricingCheckoutButtonProps) {
  const [isCheckingOut, setIsCheckingOut] = useState(false);

  const handleCheckout = async () => {
    try {
      setIsCheckingOut(true);
      pushToDataLayer({
        event: 'begin_checkout',
        plan_id: planId,
        page_location: typeof window !== 'undefined' ? window.location.href : '',
      });

      const res = await fetch('/api/stripe/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ planId }),
      });
      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
      } else {
        window.open(
          buildSalesDeskLineUrl(`สนใจชำระเงินแพ็กเกจ ${planId} ตัดบัตรเครดิตครับ`),
          '_blank'
        );
      }
    } catch {
      window.open(
        buildSalesDeskLineUrl(`สนใจชำระเงินแพ็กเกจ ${planId} ตัดบัตรเครดิตครับ`),
        '_blank'
      );
    } finally {
      setIsCheckingOut(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handleCheckout}
      disabled={isCheckingOut}
      className={className}
    >
      <CreditCard className={iconClassName} aria-hidden="true" />
      <span>{isCheckingOut ? 'กำลังเชื่อมต่อระบบชำระเงิน...' : label}</span>
    </button>
  );
}
