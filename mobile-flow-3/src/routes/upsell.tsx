import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight, Check, CheckCircle2, Lock, ShieldCheck, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { VslPlayer } from "@/components/landing/VslPlayer";
import { UPSELL_POSTER } from "@/components/landing/upsellPoster";

const UPSELL_LAPTOP_MOCKUP =
  "https://vibe.filesafe.space/1797967031339883697/assets/b59983d2-cec8-4b41-8722-122dd24dbfcc.png";

const UPSELL_VIDEO_SRC =
  "https://storage.googleapis.com/youtube34/Thank%20You%20Page%20Video%20%E2%80%93%20Client%20Acquisition%20System.mp4";

export const Route = createFileRoute("/upsell")({
  head: () => ({
    meta: [
      { title: "Purchase Successful | Client Acquisition System" },
      {
        name: "description",
        content:
          "Want us to build your entire client acquisition system for you? Book your free strategy call today.",
      },
      {
        property: "og:title",
        content: "Purchase Successful | Client Acquisition System",
      },
      {
        property: "og:description",
        content:
          "Want us to build your entire client acquisition system for you? Book your free strategy call today.",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: UPSELL_LAPTOP_MOCKUP },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: UPSELL_LAPTOP_MOCKUP },
    ],
  }),
  component: UpsellPage,
});

const features = [
  "Custom client acquisition strategy",
  "Facebook & Instagram ad setup",
  "Complete sales and booking funnel",
  "Automated lead follow-up",
  "Lead qualification and CRM integration",
];

function UpsellPage() {
  const navigate = useNavigate();
  const [isUpgrading, setIsUpgrading] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);

  const handleAcceptUpsell = () => {
    setIsUpgrading(true);
    setTimeout(() => {
      setIsUpgrading(false);
      setIsCompleted(true);
      toast.success("Strategy Call Requested! Check your inbox for details.");
    }, 1200);
  };

  const handleDeclineUpsell = () => {
    setIsCompleted(true);
    toast.info("Taking you to your training portal.");
  };

  if (isCompleted) {
    return (
      <div className="min-h-screen bg-white text-neutral-950 font-sans flex flex-col items-center justify-center p-4">
        <div className="max-w-md w-full text-center border border-neutral-200 rounded-3xl p-8 sm:p-10 shadow-xl bg-white">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
            <CheckCircle2 className="h-10 w-10" />
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 px-3 py-1 text-[11px] font-bold">
            ACCESS CONFIRMED
          </span>
          <h1 className="mt-4 text-2xl sm:text-3xl font-black text-neutral-950">
            Your Training is Ready!
          </h1>
          <p className="mt-3 text-sm text-neutral-600 leading-relaxed">
            We've sent your members portal login and access credentials to your email. Check your
            inbox (and spam folder just in case) to dive in.
          </p>
          <button
            onClick={() => navigate({ to: "/" })}
            className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-neutral-950 py-3.5 text-sm font-bold text-white hover:bg-neutral-800 transition-all cursor-pointer shadow-md"
          >
            <span>Back to Main Page</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white text-neutral-950 font-sans selection:bg-neutral-950 selection:text-white">
      <main className="px-4 pt-10 pb-16 sm:px-6 sm:pt-16 sm:pb-24">
        <div className="mx-auto max-w-5xl">
          {/* Purchase successful lockup */}
          <div className="text-center">
            <div className="flex items-center justify-center gap-2.5">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-emerald-500 text-white shadow-sm">
                <Check className="h-4 w-4 stroke-[3]" />
              </span>
              <span className="text-2xl font-black tracking-tight text-neutral-950 sm:text-3xl">
                Purchase Successful!
              </span>
            </div>
            <p className="mt-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-neutral-400">
              Your Access Is Ready
            </p>

            {/* Main Headline */}
            <h1 className="mx-auto mt-6 max-w-3xl text-3xl font-black tracking-tight text-neutral-950 sm:text-5xl lg:text-[52px] lg:leading-[1.14]">
              <span className="sm:block">Want Us to Build Your Entire</span>{" "}
              <span className="mt-1 block underline decoration-neutral-950 decoration-[3px] underline-offset-[6px] sm:decoration-[4px]">
                Client Acquisition System
              </span>{" "}
              <span className="sm:block">for You?</span>
            </h1>

            {/* Subheadline */}
            <p className="mx-auto mt-4 max-w-2xl text-xs leading-relaxed text-neutral-600 sm:text-base">
              Instead of spending time setting everything up yourself, let us handle the
              implementation for your business.
            </p>
          </div>

          {/* Thank-you video */}
          <div className="mt-8 sm:mt-10">
            <VslPlayer src={UPSELL_VIDEO_SRC} poster={UPSELL_POSTER} />
          </div>

          {/* What we can handle — wide card, mockup + checklist */}
          <div className="mt-8 sm:mt-10 overflow-hidden rounded-3xl border border-neutral-200/80 bg-[#f7f7f7] p-6 sm:p-10 lg:p-12 text-left">
            <div className="grid items-center gap-8 lg:grid-cols-[1fr_1.1fr] lg:gap-12">
              {/* Left: Product Mockup */}
              <div className="flex flex-col items-center justify-center">
                <div className="relative w-full max-w-lg transition-transform duration-500 hover:scale-[1.02]">
                  <img
                    src={UPSELL_LAPTOP_MOCKUP}
                    alt="Done-For-You Client Acquisition System shown on laptop"
                    className="h-auto w-full scale-[1.18] object-contain [mask-image:radial-gradient(ellipse_at_center,black_56%,transparent_80%)]"
                  />
                </div>
                <div className="mt-4 text-center">
                  <span className="inline-block rounded-full bg-white px-3.5 py-1 text-xs font-bold text-neutral-800 shadow-sm border border-neutral-200">
                    Built &amp; Launched For You
                  </span>
                </div>
              </div>

              {/* Right: Checklist */}
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-neutral-500">
                  Done-For-You Implementation
                </span>
                <h2 className="mt-1 text-2xl font-black tracking-tight text-neutral-950 sm:text-3xl">
                  Here's what we can handle for you:
                </h2>

                <div className="mt-6 space-y-3.5">
                  {features.map((item, idx) => (
                    <div key={idx} className="flex items-center gap-3">
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-neutral-950 text-white">
                        <Check className="h-3 w-3 stroke-[3]" />
                      </span>
                      <span className="text-sm font-semibold text-neutral-800 sm:text-base">
                        {item}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* CTA block */}
          <div className="mx-auto mt-8 max-w-2xl rounded-2xl border border-neutral-200 bg-neutral-50/70 p-6 sm:p-8 text-center">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-white border border-neutral-200 px-3.5 py-1 text-[11px] font-bold uppercase tracking-wide text-neutral-700">
              <Sparkles className="h-3.5 w-3.5 text-amber-500 fill-amber-500" />
              Free 30-Minute Strategy Call
            </div>

            <div className="mt-3 text-2xl font-black text-neutral-950 sm:text-3xl">
              Let's Build It Together
            </div>
            <p className="mt-1 text-xs text-neutral-500 sm:text-sm">
              No cost, no obligation — just a direct audit of your offer, funnel and ads.
            </p>

            <div className="mt-6 flex flex-col items-center justify-center">
              <button
                onClick={handleAcceptUpsell}
                disabled={isUpgrading}
                type="button"
                className="group inline-flex w-full max-w-md items-center justify-center gap-2 rounded-xl bg-neutral-950 px-8 py-4 text-sm font-bold text-white shadow-xl transition-all hover:bg-neutral-800 active:scale-[0.98] cursor-pointer sm:text-base disabled:opacity-70"
              >
                <Lock className="h-4 w-4" />
                <span>
                  {isUpgrading ? "Securing Your Slot..." : "Book Your Free Strategy Call"}
                </span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>

              <div className="mt-3 flex items-center justify-center gap-4 text-xs font-medium text-neutral-500">
                <span className="flex items-center gap-1">
                  <Lock className="h-3.5 w-3.5" /> 1-Click Booking
                </span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <ShieldCheck className="h-4 w-4 text-emerald-600" /> No Card Required
                </span>
              </div>

              {/* Decline Link */}
              <button
                onClick={handleDeclineUpsell}
                type="button"
                className="mt-5 text-xs font-medium text-neutral-400 hover:text-neutral-700 underline underline-offset-4 cursor-pointer transition-colors"
              >
                No thanks, take me to my purchased training
              </button>
            </div>
          </div>
        </div>
      </main>

      {/* Simple Footer */}
      <footer className="border-t border-neutral-200/80 py-8 text-center text-xs text-neutral-500">
        <div className="mx-auto max-w-5xl px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p>© {new Date().getFullYear()} All Rights Reserved.</p>
          <div className="flex items-center gap-4 text-neutral-600">
            <span>Privacy Policy</span>
            <span>•</span>
            <span>Terms of Service</span>
            <span>•</span>
            <span>Support</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
