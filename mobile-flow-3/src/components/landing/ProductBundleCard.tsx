import React from "react";
import { Check, ShieldCheck, ArrowRight, Flame } from "lucide-react";

interface ProductBundleCardProps {
  onCtaClick: () => void;
}

export const ProductBundleCard: React.FC<ProductBundleCardProps> = ({ onCtaClick }) => {
  const deliverables = [
    { title: "Full Video Masterclass", desc: "Step-by-step 4K video training" },
    { title: "Facebook & IG Ad Templates", desc: "Plug-and-play high-converting copy" },
    { title: "Complete Booking Funnel", desc: "1-click import for TanStack / Web" },
    { title: "Email & DM Closing Scripts", desc: "Turn inquiries into signed clients" },
    { title: "Client Qualification SOP", desc: "Stop wasting time on low-budget leads" },
  ];

  return (
    <div className="relative w-full overflow-hidden rounded-3xl border border-funnel-card/10 bg-funnel-card text-funnel-card-fg shadow-2xl shadow-funnel-bg/60">
      <div className="absolute right-0 top-0 flex items-center gap-1 rounded-bl-xl bg-gradient-to-l from-funnel-accent to-funnel-danger px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-funnel-fg shadow-sm">
        <Flame className="h-3 w-3 fill-current" />
        <span>84% OFF TODAY</span>
      </div>

      <div className="grid gap-8 p-6 sm:p-8 md:grid-cols-[0.85fr_1.15fr] md:gap-10 md:p-10">
        {/* Left: product mockup + price + CTA */}
        <div className="flex flex-col justify-center">
          <div className="group relative overflow-hidden rounded-2xl border border-funnel-card-fg/10 bg-funnel-card-fg/[0.04] p-3">
            <img
              src="https://vibe.filesafe.space/1797967031339883697/assets/f8a667e9-0fb0-4d06-9894-c80fa0c011be.png"
              alt="The Client Acquisition System 3D bundle mockup"
              className="h-auto w-full rounded-xl object-contain transition-transform duration-300 group-hover:scale-[1.02]"
            />
            <div className="absolute bottom-4 right-4 rounded-md bg-funnel-ink/80 px-2 py-0.5 text-[10px] font-semibold text-funnel-fg backdrop-blur-sm">
              Digital Instant Access
            </div>
          </div>

          <div className="mt-6 flex items-baseline justify-center gap-2.5">
            <span className="text-sm font-medium text-funnel-card-muted line-through">
              Normal Price $297
            </span>
            <span className="text-4xl font-black tracking-tight text-funnel-card-fg">$47</span>
            <span className="rounded-full bg-funnel-success/15 px-2 py-0.5 text-[11px] font-bold text-funnel-success">
              One-Time
            </span>
          </div>

          <button
            onClick={onCtaClick}
            type="button"
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-funnel-gold via-funnel-orange to-funnel-gold px-4 py-3.5 text-sm font-black uppercase tracking-wider text-funnel-ink shadow-lg shadow-funnel-orange/25 transition-all hover:brightness-105 active:scale-[0.98] glow-btn-orange cursor-pointer"
          >
            <span>GET INSTANT ACCESS</span>
            <ArrowRight className="h-4 w-4" />
          </button>

          <div className="mt-3 flex items-center justify-center gap-1.5 text-[11px] font-medium text-funnel-card-muted">
            <ShieldCheck className="h-4 w-4 text-funnel-success" />
            <span>30-Day Money Back Guarantee</span>
          </div>
        </div>

        {/* Right: what's inside */}
        <div className="text-left">
          <span className="inline-block rounded-full border border-funnel-brand/20 bg-funnel-brand/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-funnel-brand">
            Complete Turnkey System
          </span>
          <h3 className="mt-2 text-2xl font-black leading-tight tracking-tight text-funnel-card-fg sm:text-3xl">
            The Client <span className="text-funnel-brand">Acquisition</span> System
          </h3>
          <p className="mt-2 text-sm text-funnel-card-muted">
            Everything you need to turn cold viewers into qualified, high-ticket sales calls — in
            one download.
          </p>

          <div className="mt-6 space-y-3">
            {deliverables.map((item, idx) => (
              <div key={idx} className="flex items-start gap-3">
                <div className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-funnel-accent/12 text-funnel-accent">
                  <Check className="h-3.5 w-3.5 stroke-[3]" />
                </div>
                <div>
                  <span className="block text-sm font-bold leading-tight text-funnel-card-fg">
                    {item.title}
                  </span>
                  <span className="text-xs leading-tight text-funnel-card-muted">{item.desc}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 rounded-xl border border-funnel-card-fg/10 bg-funnel-card-fg/[0.03] p-3 text-xs text-funnel-card-muted">
            <b className="text-funnel-card-fg">Total value: $297.</b> You get the entire system
            today for a single $47 payment — including every future update.
          </div>
        </div>
      </div>
    </div>
  );
};
