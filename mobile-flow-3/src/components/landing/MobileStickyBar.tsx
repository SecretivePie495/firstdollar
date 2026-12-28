import React, { useState, useEffect } from "react";
import { ArrowRight } from "lucide-react";

interface MobileStickyBarProps {
  onCtaClick: () => void;
}

export const MobileStickyBar: React.FC<MobileStickyBarProps> = ({ onCtaClick }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 420) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!isVisible) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-neutral-200/80 bg-white/95 p-3 shadow-2xl backdrop-blur-md md:hidden">
      <div className="mx-auto flex max-w-md items-center justify-between gap-3">
        <div>
          <div className="text-xs font-black text-neutral-950">Instant Access</div>
          <div className="text-[10px] text-neutral-500">$47 One-time access</div>
        </div>

        <button
          type="button"
          onClick={onCtaClick}
          className="flex items-center gap-1.5 rounded-xl bg-neutral-950 px-4 py-2 text-xs font-bold text-white shadow-sm transition-all active:scale-95 cursor-pointer"
        >
          <span>Get Access — $47</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
};
