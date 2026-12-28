import React, { useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { Lock, ArrowUpRight, Loader2, CheckCircle2 } from "lucide-react";
import { smoothScrollToTop } from "@/lib/smoothScroll";

const BUNDLE_MOCKUP_URL =
  "https://vibe.filesafe.space/1797967031339883697/attachments/4bd656aa-5413-4b18-9b7e-0eef1a75163f.jpg";
const CREATOR_THUMBNAIL_URL =
  "https://vibe.filesafe.space/1797967031339883697/assets/5c6c938b-39c1-4db6-813f-05d9564106fb.png";

interface OnPageCheckoutProps {
  id?: string;
  onSuccess?: () => void;
  /** Slim variant used beside the video in the hero. */
  compact?: boolean;
}

export const OnPageCheckout: React.FC<OnPageCheckoutProps> = ({
  id = "checkout",
  onSuccess,
  compact = false,
}) => {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    cardNumber: "",
    exp: "",
    cvc: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulated quick checkout processing
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      if (onSuccess) onSuccess();

      // Smoothly navigate to the upsell offer after brief confirmation
      setTimeout(() => {
        navigate({ to: "/upsell" });
      }, 1200);
    }, 700);
  };

  const inputClass = compact
    ? "w-full rounded-lg border border-neutral-200 bg-white px-3 py-2.5 text-xs text-neutral-950 placeholder:text-neutral-400 outline-none transition-all focus:border-neutral-950 focus:ring-1 focus:ring-neutral-950"
    : "w-full rounded-xl border border-neutral-200 bg-white px-3.5 py-3 text-xs sm:text-sm text-neutral-950 placeholder:text-neutral-400 outline-none transition-all focus:border-neutral-950 focus:ring-1 focus:ring-neutral-950";

  return (
    <section
      id={id}
      className={
        compact
          ? "scroll-mt-12 w-full"
          : "scroll-mt-12 px-4 py-12 sm:px-6 sm:py-16 bg-neutral-50/60"
      }
    >
      <div className={compact ? "w-full" : "mx-auto max-w-4xl"}>
        {/* The Card Container matching the uploaded reference */}
        <div
          className={
            compact
              ? "relative overflow-hidden rounded-2xl border border-neutral-200/90 bg-white p-4 text-left shadow-xl sm:p-5"
              : "relative overflow-hidden rounded-3xl border border-neutral-200/90 bg-white p-6 shadow-xl sm:p-8 lg:p-10"
          }
        >
          {/* Top Bar */}
          <div
            className={
              compact
                ? "flex items-center justify-between pb-3"
                : "flex items-center justify-between pb-6 sm:pb-8"
            }
          >
            <a
              href="#top"
              aria-label="Back to top"
              onClick={(e) => {
                e.preventDefault();
                smoothScrollToTop();
              }}
              className={
                compact
                  ? "inline-flex h-7 w-7 items-center justify-center rounded-lg bg-neutral-950 text-white transition-all hover:bg-neutral-800"
                  : "inline-flex h-9 w-9 items-center justify-center rounded-xl bg-neutral-950 text-white transition-all hover:bg-neutral-800"
              }
            >
              <ArrowUpRight className={compact ? "h-4 w-4" : "h-5 w-5"} />
            </a>

            <div
              className={
                compact
                  ? "flex items-center gap-1.5 text-[11px] font-semibold text-neutral-600"
                  : "flex items-center gap-1.5 text-xs font-semibold text-neutral-600 sm:text-sm"
              }
            >
              <Lock className="h-3.5 w-3.5 text-neutral-800" />
              <span>Secure Checkout</span>
            </div>
          </div>

          {isSubmitted ? (
            <div className={compact ? "py-10 text-center" : "py-16 text-center"}>
              <div
                className={
                  compact
                    ? "mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-600"
                    : "mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600"
                }
              >
                <CheckCircle2 className={compact ? "h-7 w-7" : "h-10 w-10"} />
              </div>
              <h3
                className={
                  compact
                    ? "text-lg font-black text-neutral-950"
                    : "text-2xl font-black text-neutral-950 sm:text-3xl"
                }
              >
                Payment Successful!
              </h3>
              <p className="mx-auto mt-2 max-w-md text-xs text-neutral-600 sm:text-sm">
                Welcome to <b>Client Pipeline Pro™</b>. Your login details were sent to{" "}
                <b className="text-neutral-950">{formData.email || "your email"}</b>.
              </p>
              <p className="mt-4 text-[11px] font-semibold text-neutral-500 animate-pulse">
                Redirecting you to your exclusive bonus upgrade...
              </p>
            </div>
          ) : (
            <div
              className={
                compact ? "space-y-4" : "grid gap-8 md:grid-cols-2 md:gap-10 lg:gap-12 items-center"
              }
            >
              {/* Product Bundle Image - Bigger in the middle with text removed as requested */}
              <div className="flex items-center justify-center overflow-hidden rounded-xl bg-white py-1">
                <img
                  src={BUNDLE_MOCKUP_URL}
                  alt="Client Pipeline Pro Complete System"
                  className={
                    compact
                      ? "h-auto w-full max-h-72 sm:max-h-80 scale-[1.08] object-contain transition-transform duration-300 hover:scale-[1.12]"
                      : "h-auto w-full max-h-96 sm:max-h-[440px] scale-[1.05] object-contain transition-transform duration-300 hover:scale-[1.08]"
                  }
                />
              </div>

              {/* Right Column: Order Summary & Form */}
              <div
                className={
                  compact
                    ? "rounded-xl border border-neutral-200/80 bg-neutral-50/70 p-4"
                    : "rounded-2xl border border-neutral-200/80 bg-neutral-50/70 p-5 sm:p-6 lg:p-7"
                }
              >
                <h3
                  className={
                    compact
                      ? "text-sm font-bold text-neutral-950"
                      : "text-base font-bold text-neutral-950 sm:text-lg"
                  }
                >
                  Order Summary
                </h3>

                {/* Line Item */}
                <div
                  className={
                    compact
                      ? "mt-3 flex items-center justify-between gap-2 border-b border-neutral-200/80 pb-3"
                      : "mt-4 flex items-center justify-between gap-3 border-b border-neutral-200/80 pb-4"
                  }
                >
                  <div className="flex items-center gap-2">
                    <img
                      src={CREATOR_THUMBNAIL_URL}
                      alt="Client Pipeline Pro Creator"
                      className={
                        compact
                          ? "h-9 w-9 rounded-lg object-cover border border-neutral-200 shadow-sm"
                          : "h-12 w-12 rounded-xl object-cover border border-neutral-200 shadow-sm"
                      }
                    />
                    <div>
                      <h4
                        className={
                          compact
                            ? "text-[11px] font-black text-neutral-950"
                            : "text-xs font-black text-neutral-950 sm:text-sm"
                        }
                      >
                        Client Pipeline Pro™
                      </h4>
                      <span
                        className={
                          compact ? "text-[10px] text-neutral-500" : "text-[11px] text-neutral-500"
                        }
                      >
                        Lifetime Digital Access
                      </span>
                    </div>
                  </div>
                  <span
                    className={
                      compact
                        ? "text-xs font-black text-neutral-950"
                        : "text-sm font-black text-neutral-950"
                    }
                  >
                    $47
                  </span>
                </div>

                {/* Total */}
                <div
                  className={
                    compact
                      ? "flex items-center justify-between py-3 text-xs font-black text-neutral-950"
                      : "flex items-center justify-between py-4 text-sm font-black text-neutral-950"
                  }
                >
                  <span>Total</span>
                  <span>$47 USD</span>
                </div>

                {/* Checkout Inputs Form */}
                <form onSubmit={handleSubmit} className={compact ? "space-y-2.5" : "space-y-3"}>
                  <div>
                    <input
                      required
                      type="text"
                      name="name"
                      placeholder="Full Name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <input
                      required
                      type="email"
                      name="email"
                      placeholder="Email Address"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <input
                      required
                      type="text"
                      name="cardNumber"
                      placeholder="Card Number"
                      value={formData.cardNumber}
                      onChange={(e) => setFormData({ ...formData, cardNumber: e.target.value })}
                      className={inputClass}
                    />
                  </div>

                  {/* Split Expiry & CVC inputs matching reference */}
                  <div className={compact ? "grid grid-cols-2 gap-2" : "grid grid-cols-2 gap-2.5"}>
                    <input
                      required
                      type="text"
                      name="exp"
                      placeholder="MM / YY"
                      value={formData.exp}
                      onChange={(e) => setFormData({ ...formData, exp: e.target.value })}
                      className={inputClass}
                    />
                    <input
                      required
                      type="text"
                      name="cvc"
                      placeholder="CVC"
                      value={formData.cvc}
                      onChange={(e) => setFormData({ ...formData, cvc: e.target.value })}
                      className={inputClass}
                    />
                  </div>

                  {/* Complete Purchase Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className={
                      compact
                        ? "mt-1 flex w-full items-center justify-center gap-2 rounded-lg bg-neutral-950 py-3 text-xs font-bold text-white shadow transition-all hover:bg-neutral-800 active:scale-[0.99] cursor-pointer disabled:opacity-60"
                        : "mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-neutral-950 py-3.5 text-xs sm:text-sm font-bold text-white shadow transition-all hover:bg-neutral-800 active:scale-[0.99] cursor-pointer disabled:opacity-60"
                    }
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        <span>Processing Order...</span>
                      </>
                    ) : (
                      <>
                        <Lock className="h-4 w-4" />
                        <span>Complete Purchase — $47</span>
                      </>
                    )}
                  </button>

                  <p
                    className={
                      compact
                        ? "pt-1 text-center text-[10px] text-neutral-500"
                        : "pt-1 text-center text-[11px] text-neutral-500"
                    }
                  >
                    Guaranteed Safe &amp; Secure 256-Bit Encrypted Checkout
                  </p>
                </form>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
