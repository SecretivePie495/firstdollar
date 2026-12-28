import React, { useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { X, CheckCircle2, Lock, ShieldCheck, Zap, ArrowRight } from "lucide-react";

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({ isOpen, onClose }) => {
  const navigate = useNavigate();
  const [includeBump, setIncludeBump] = useState(true);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    cardNumber: "",
    exp: "",
    cvc: "",
  });

  if (!isOpen) return null;

  const basePrice = 47;
  const bumpPrice = 27;
  const totalPrice = includeBump ? basePrice + bumpPrice : basePrice;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-neutral-950/70 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Modal Dialog */}
      <div className="relative z-10 max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl border border-neutral-200 bg-white p-6 shadow-2xl sm:p-8">
        <button
          onClick={onClose}
          type="button"
          aria-label="Close modal"
          className="absolute right-4 top-4 rounded-full p-2 text-neutral-400 hover:bg-neutral-100 hover:text-neutral-900 cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>

        {submitted ? (
          <div className="py-8 text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
              <CheckCircle2 className="h-8 w-8" />
            </div>
            <h3 className="text-2xl font-black text-neutral-950">You're All Set!</h3>
            <p className="mt-2 text-sm text-neutral-600">
              Your order has been processed. Check your inbox at{" "}
              <b className="text-neutral-950">{formData.email || "your email"}</b> for immediate
              login access.
            </p>
            <div className="mt-6 flex flex-col gap-2.5">
              <button
                onClick={() => {
                  onClose();
                  navigate({ to: "/upsell" });
                }}
                type="button"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-neutral-950 py-3.5 text-sm font-bold text-white hover:bg-neutral-800 transition-all cursor-pointer"
              >
                <span>Continue to Your Order Confirmation</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                onClick={onClose}
                type="button"
                className="text-xs text-neutral-400 hover:text-neutral-700 py-1 transition-colors cursor-pointer"
              >
                Close &amp; Stay on Page
              </button>
            </div>
          </div>
        ) : (
          <div>
            <div className="border-b border-neutral-100 pb-4">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-neutral-100 px-3 py-1 text-[11px] font-bold text-neutral-800">
                <Zap className="h-3 w-3 text-amber-500 fill-amber-500" />
                SECURE 256-BIT ENCRYPTED CHECKOUT
              </span>
              <h3 className="mt-2 text-xl font-black text-neutral-950 sm:text-2xl">
                Get Instant Access
              </h3>
              <p className="mt-1 text-xs text-neutral-500">
                The complete Client Acquisition System: blueprints, ad copy, funnel assets, & SOPs.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              <div>
                <label className="block text-xs font-bold text-neutral-800">Full Name</label>
                <input
                  required
                  type="text"
                  placeholder="e.g. Alex Morgan"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-neutral-300 bg-neutral-50 px-3.5 py-2.5 text-sm text-neutral-900 outline-none transition-all focus:border-neutral-950 focus:bg-white"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-neutral-800">Email Address</label>
                <input
                  required
                  type="email"
                  placeholder="alex@company.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-neutral-300 bg-neutral-50 px-3.5 py-2.5 text-sm text-neutral-900 outline-none transition-all focus:border-neutral-950 focus:bg-white"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-neutral-800">
                  Card Details (Demo)
                </label>
                <div className="mt-1 grid grid-cols-4 gap-2">
                  <input
                    required
                    type="text"
                    placeholder="4242 •••• •••• 4242"
                    value={formData.cardNumber}
                    onChange={(e) => setFormData({ ...formData, cardNumber: e.target.value })}
                    className="col-span-2 rounded-xl border border-neutral-300 bg-neutral-50 px-3 py-2.5 text-sm text-neutral-900 outline-none focus:border-neutral-950 focus:bg-white"
                  />
                  <input
                    required
                    type="text"
                    placeholder="MM/YY"
                    value={formData.exp}
                    onChange={(e) => setFormData({ ...formData, exp: e.target.value })}
                    className="rounded-xl border border-neutral-300 bg-neutral-50 px-3 py-2.5 text-sm text-neutral-900 outline-none focus:border-neutral-950 focus:bg-white"
                  />
                  <input
                    required
                    type="text"
                    placeholder="CVC"
                    value={formData.cvc}
                    onChange={(e) => setFormData({ ...formData, cvc: e.target.value })}
                    className="rounded-xl border border-neutral-300 bg-neutral-50 px-3 py-2.5 text-sm text-neutral-900 outline-none focus:border-neutral-950 focus:bg-white"
                  />
                </div>
              </div>

              {/* Order Bump */}
              <div
                onClick={() => setIncludeBump(!includeBump)}
                className={`flex cursor-pointer items-start gap-3 rounded-2xl border p-3.5 transition-all ${
                  includeBump
                    ? "border-neutral-950 bg-neutral-50"
                    : "border-neutral-200 bg-white hover:border-neutral-300"
                }`}
              >
                <input
                  type="checkbox"
                  checked={includeBump}
                  onChange={() => setIncludeBump(!includeBump)}
                  className="mt-1 h-4 w-4 rounded border-neutral-300 text-neutral-950 accent-neutral-950"
                />
                <div className="text-left text-xs">
                  <div className="font-extrabold text-neutral-950">
                    ONE-TIME OFFER: Objection Handling Vault (+$27)
                  </div>
                  <p className="mt-0.5 text-[11px] text-neutral-600">
                    Get our exact word-for-word closing call scripts and recorded sales
                    conversations.
                  </p>
                </div>
              </div>

              {/* Price summary */}
              <div className="flex items-center justify-between border-t border-neutral-200 pt-3 text-sm">
                <span className="font-bold text-neutral-700">Total Investment:</span>
                <span className="text-xl font-black text-neutral-950">${totalPrice}.00</span>
              </div>

              <button
                type="submit"
                className="w-full rounded-xl bg-neutral-950 py-3.5 text-sm font-bold text-white shadow-md transition-all hover:bg-neutral-800 active:scale-[0.98] cursor-pointer"
              >
                Complete Secure Order (${totalPrice})
              </button>

              <div className="flex items-center justify-center gap-4 pt-1 text-[11px] font-medium text-neutral-500">
                <span className="flex items-center gap-1">
                  <Lock className="h-3 w-3" /> 256-Bit SSL
                </span>
                <span className="flex items-center gap-1">
                  <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" /> 30-Day Money-Back
                </span>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
