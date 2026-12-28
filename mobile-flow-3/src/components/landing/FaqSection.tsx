import React, { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    q: "Who is this for?",
    a: "This system is engineered specifically for digital agencies, B2B service providers, high-ticket coaches, and consultants who need a repeatable, predictable way to fill their calendars with qualified decision-makers.",
  },
  {
    q: "Do I need a large ad budget to make this work?",
    a: "No. You can comfortably launch and validate your first campaigns with as little as $10 to $20 per day. Because our qualification funnel filters out unqualified prospects upfront, you don't burn budget on tire-kickers.",
  },
  {
    q: "How soon can I start seeing results?",
    a: "Most clients deploy the templates and have their ads and calendar funnel live within 48 to 72 hours. Many book their first qualified high-ticket calls in their very first week.",
  },
  {
    q: "Is this a done-for-you service?",
    a: "This is a comprehensive plug-and-play digital system. You receive the exact copy-and-paste ad templates, VSL script frameworks, qualification filters, and automated booking funnel assets ready to install in minutes.",
  },
  {
    q: "What if it doesn't work for me?",
    a: "You are fully protected by our 30-day 100% money-back guarantee. If you review the material and don't feel it will help you acquire clients profitably, simply email us within 30 days for a full, prompt refund.",
  },
];

export const FaqSection: React.FC = () => {
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  const toggle = (idx: number) => {
    setOpenIdx((prev) => (prev === idx ? null : idx));
  };

  return (
    <section id="faq" className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <h2 className="text-center text-2xl font-black tracking-tight text-neutral-950 sm:text-3xl">
        Frequently Asked Questions
      </h2>

      <div className="mt-8 space-y-2.5">
        {faqs.map((faq, idx) => {
          const isOpen = openIdx === idx;
          return (
            <div
              key={idx}
              className="overflow-hidden rounded-xl border border-neutral-200/70 bg-[#f4f5f7] transition-all"
            >
              <button
                type="button"
                onClick={() => toggle(idx)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-xs font-bold text-neutral-900 transition-colors hover:text-neutral-950 cursor-pointer sm:text-sm"
              >
                <span>{faq.q}</span>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 text-neutral-500 transition-transform duration-200 ${
                    isOpen ? "rotate-180 text-neutral-950" : ""
                  }`}
                />
              </button>

              {isOpen && (
                <div className="border-t border-neutral-200/50 bg-white/60 px-5 pb-4 pt-3 text-xs leading-relaxed text-neutral-600 sm:text-sm">
                  {faq.a}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
};
