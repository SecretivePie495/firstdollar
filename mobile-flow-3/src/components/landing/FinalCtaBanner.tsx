import React from "react";
import { ArrowRight } from "lucide-react";

interface FinalCtaBannerProps {
  onCtaClick: () => void;
}

export const FinalCtaBanner: React.FC<FinalCtaBannerProps> = ({ onCtaClick }) => {
  return (
    <section className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
      <div className="relative overflow-hidden rounded-3xl bg-neutral-950 px-6 py-12 text-center text-white shadow-2xl sm:px-12 sm:py-16">
        <h2 className="text-2xl font-black tracking-tight text-white sm:text-3xl md:text-4xl">
          Get the Client Acquisition System Today
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-xs text-neutral-300 sm:text-sm">
          Acquire more high-ticket clients, lower your acquisition costs, and grow your business
          with a proven, step-by-step system.
        </p>

        <div className="mt-8 flex flex-col items-center justify-center">
          <button
            onClick={onCtaClick}
            type="button"
            className="group inline-flex items-center justify-center gap-2 rounded-xl bg-white px-8 py-3.5 text-sm font-bold text-neutral-950 shadow-md transition-all hover:bg-neutral-100 active:scale-[0.98] cursor-pointer sm:text-base"
          >
            <span>Get Instant Access — $47</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </button>
          <span className="mt-2.5 text-xs text-neutral-400">One-time payment. Instant access.</span>
        </div>
      </div>
    </section>
  );
};
