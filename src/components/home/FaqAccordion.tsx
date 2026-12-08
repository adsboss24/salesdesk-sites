'use client';

import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface FaqItem {
  q: string;
  a: string;
}

interface FaqAccordionProps {
  faqs: FaqItem[];
}

export default function FaqAccordion({ faqs }: FaqAccordionProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const toggleFaq = (idx: number) => {
    setOpenFaq(openFaq === idx ? null : idx);
  };

  return (
    <div className="space-y-4">
      {faqs.map((faq, idx) => {
        const isOpen = openFaq === idx;
        return (
          <div
            key={idx}
            className="bg-slate-950 border border-slate-800 rounded-2xl overflow-hidden transition"
          >
            <button
              type="button"
              onClick={() => toggleFaq(idx)}
              id={`faq-question-${idx}`}
              aria-expanded={isOpen}
              aria-controls={`faq-answer-${idx}`}
              className="w-full text-left p-5 sm:p-6 flex items-center justify-between gap-4 font-bold text-sm sm:text-base text-white hover:text-teal-300 transition cursor-pointer min-h-12"
            >
              <span>{faq.q}</span>
              <ChevronDown
                className={`w-5 h-5 text-teal-400 shrink-0 transition-transform duration-300 ${
                  isOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>
            {isOpen && (
              <div
                id={`faq-answer-${idx}`}
                role="region"
                aria-labelledby={`faq-question-${idx}`}
                className="px-5 sm:px-6 pb-6 text-sm text-slate-300 leading-relaxed border-t border-slate-800/80 pt-4"
              >
                {faq.a}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
