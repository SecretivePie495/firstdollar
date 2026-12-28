import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { SiteHeader } from "@/components/landing/SiteHeader";
import { VslPlayer } from "@/components/landing/VslPlayer";
import { TrustBar } from "@/components/landing/TrustBar";
import { WhatYouGetInside } from "@/components/landing/WhatYouGetInside";
import { TheOutcome } from "@/components/landing/TheOutcome";
import { TestimonialsSection } from "@/components/landing/TestimonialsSection";
import { FaqSection } from "@/components/landing/FaqSection";
import { OnPageCheckout } from "@/components/landing/OnPageCheckout";
import { MobileStickyBar } from "@/components/landing/MobileStickyBar";
import { smoothScrollTo, smoothScrollToTop } from "@/lib/smoothScroll";

const HERO_IMAGE_URL =
  "https://vibe.filesafe.space/1797967031339883697/attachments/395816d8-fb6e-42dc-9a13-fd809afe2990.png";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "How to Acquire More High-Ticket Clients at a Lower Cost" },
      {
        name: "description",
        content:
          "The step-by-step client acquisition system for attracting qualified buyers, booking more sales calls, and growing your business without sacrificing your profit margins.",
      },
      {
        property: "og:title",
        content: "How to Acquire More High-Ticket Clients at a Lower Cost",
      },
      {
        property: "og:description",
        content:
          "The step-by-step client acquisition system for attracting qualified buyers, booking more sales calls, and growing your business without sacrificing your profit margins.",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: HERO_IMAGE_URL },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: HERO_IMAGE_URL },
    ],
  }),
  component: LandingPage,
});

function LandingPage() {
  const scrollToCheckout = () => {
    smoothScrollTo("#checkout", { offset: 84 });
    const el = document.getElementById("checkout");
    const nameInput = el?.querySelector<HTMLInputElement>("input[name='name']");
    if (nameInput) {
      setTimeout(() => nameInput.focus({ preventScroll: true }), 900);
    }
  };

  return (
    <div
      id="top"
      className="min-h-screen bg-white text-neutral-950 font-sans selection:bg-neutral-950 selection:text-white"
    >
      {/* Sticky Header */}
      <SiteHeader onCtaClick={scrollToCheckout} />

      <main>
        {/* HERO SECTION */}
        <section className="px-4 pt-10 pb-6 sm:px-6 sm:pt-14 sm:pb-8 text-center">
          <div className="mx-auto max-w-4xl">
            {/* Eyebrow */}
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-neutral-600 sm:text-xs">
              FOR AGENCIES, COACHES &amp; HIGH-TICKET SERVICE BRANDS
            </p>

            {/* Main Headline */}
            <h1 className="mt-4 text-3xl font-black tracking-tight text-neutral-950 sm:text-5xl lg:text-[54px] lg:leading-[1.12]">
              How to Acquire More High-Ticket <br className="hidden sm:inline" />
              Clients at a{" "}
              <span className="underline decoration-neutral-950 decoration-[3px] sm:decoration-[4px] underline-offset-[6px]">
                Lower Cost
              </span>
            </h1>

            {/* Subheadline */}
            <p className="mx-auto mt-4 max-w-2xl text-xs leading-relaxed text-neutral-600 sm:text-base">
              The step-by-step client acquisition system for attracting qualified buyers, booking
              more sales calls, and growing your business without sacrificing your profit margins.
            </p>
          </div>

          {/* Video + slim checkout side by side */}
          <div className="mx-auto mt-8 max-w-6xl sm:mt-10">
            <div className="grid items-start gap-6 lg:grid-cols-[1.55fr_1fr] lg:gap-8">
              <div className="w-full">
                <VslPlayer onCtaClick={scrollToCheckout} />

                {/* Main CTA Button under Video */}
                <div className="mt-6 flex flex-col items-center justify-center">
                  <button
                    onClick={scrollToCheckout}
                    type="button"
                    className="group inline-flex items-center justify-center gap-2 rounded-xl bg-neutral-950 px-8 py-3.5 text-sm font-bold text-white shadow-md transition-all hover:bg-neutral-800 active:scale-[0.98] cursor-pointer sm:text-base"
                  >
                    <span>Get Instant Access — $47</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </button>
                  <span className="mt-2 text-xs text-neutral-500">
                    One-time payment. Instant access.
                  </span>
                </div>
              </div>

              {/* Slim checkout card */}
              <OnPageCheckout id="checkout" compact />
            </div>
          </div>

          {/* Trust Badges Strip */}
          <div className="mx-auto max-w-4xl">
            <TrustBar />
          </div>
        </section>

        {/* WHAT YOU'LL GET INSIDE */}
        <WhatYouGetInside />

        {/* THE OUTCOME */}
        <TheOutcome />

        {/* TESTIMONIALS */}
        <TestimonialsSection />

        {/* FREQUENTLY ASKED QUESTIONS */}
        <FaqSection />
      </main>

      {/* Clean Minimalist Footer */}
      <footer className="border-t border-neutral-200/80 py-8 text-center text-xs text-neutral-500">
        <div className="mx-auto max-w-5xl px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p>© {new Date().getFullYear()} All Rights Reserved.</p>
          <div className="flex items-center gap-4 text-neutral-600">
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                smoothScrollToTop();
              }}
              className="hover:text-neutral-950 transition-colors"
            >
              Privacy Policy
            </a>
            <span>•</span>
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                smoothScrollToTop();
              }}
              className="hover:text-neutral-950 transition-colors"
            >
              Terms of Service
            </a>
            <span>•</span>
            <a
              href="#faq"
              onClick={(e) => {
                e.preventDefault();
                smoothScrollTo("#faq");
              }}
              className="hover:text-neutral-950 transition-colors"
            >
              Support
            </a>
          </div>
        </div>
      </footer>

      {/* Mobile Sticky Bar */}
      <MobileStickyBar onCtaClick={scrollToCheckout} />
    </div>
  );
}
