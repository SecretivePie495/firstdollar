import React from "react";
import { Check } from "lucide-react";

const LAPTOP_MOCKUP_URL =
  "https://vibe.filesafe.space/1797967031339883697/assets/b59983d2-cec8-4b41-8722-122dd24dbfcc.png";

const items = [
  {
    title: "Client Acquisition Blueprint",
    desc: "The complete system to attract and acquire high-ticket clients.",
  },
  {
    title: "Plug-and-Play Ad Templates",
    desc: "High-converting ad copy and creative examples.",
  },
  {
    title: "Booking Funnel Template",
    desc: "A ready-to-use funnel to turn interest into sales calls.",
  },
  {
    title: "Lead Qualification System",
    desc: "Filter out unqualified leads and focus on real buyers.",
  },
  {
    title: "Follow-Up & Closing Scripts",
    desc: "Proven messages to increase show up and close rates.",
  },
];

export const WhatYouGetInside: React.FC = () => {
  return (
    <section id="what-you-get" className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
      <div className="overflow-hidden rounded-3xl border border-neutral-200/70 bg-[#f4f5f7] p-6 sm:p-10 lg:p-12">
        <div className="grid items-center gap-8 lg:grid-cols-[1fr_1.1fr] lg:gap-12">
          {/* Left: 3D Laptop Mockup */}
          <div className="flex items-center justify-center">
            <div className="relative w-full max-w-md transition-transform duration-500 hover:scale-[1.02]">
              <img
                src={LAPTOP_MOCKUP_URL}
                alt="Members dashboard shown on a laptop"
                className="h-auto w-full object-contain drop-shadow-2xl"
              />
            </div>
          </div>

          {/* Right: Feature list with clean black checkmarks */}
          <div className="text-left">
            <h2 className="text-2xl font-black tracking-tight text-neutral-950 sm:text-3xl lg:text-4xl">
              What You'll Get Inside
            </h2>

            <div className="mt-6 space-y-4 sm:space-y-5">
              {items.map((item, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <div className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-sm text-neutral-950">
                    <Check className="h-4 w-4 stroke-[2.5]" />
                  </div>
                  <div>
                    <h3 className="text-sm font-black text-neutral-950 sm:text-base">
                      {item.title}
                    </h3>
                    <p className="text-xs text-neutral-600 sm:text-sm">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
