import React from "react";
import { ArrowRight } from "lucide-react";

interface CtaButtonProps {
  label?: string;
  price?: string;
  subtext?: string;
  onClick: () => void;
  size?: "default" | "lg" | "compact";
  variant?: "dark" | "light";
  className?: string;
}

export const CtaButton: React.FC<CtaButtonProps> = ({
  label = "Get Instant Access",
  price = "$47",
  subtext = "One-time payment. Instant access.",
  onClick,
  size = "lg",
  variant = "dark",
  className = "",
}) => {
  const isLight = variant === "light";

  return (
    <div className={`flex w-full flex-col items-center ${className}`}>
      <button
        onClick={onClick}
        type="button"
        className={`group inline-flex w-full items-center justify-center gap-2 rounded-xl font-bold tracking-tight transition-all duration-200 active:scale-[0.98] cursor-pointer sm:w-auto ${
          isLight
            ? "bg-white text-neutral-950 shadow-lg hover:bg-neutral-100"
            : "bg-neutral-950 text-white shadow-md hover:bg-neutral-800"
        } ${
          size === "lg"
            ? "px-8 py-3.5 text-base sm:text-lg"
            : size === "compact"
              ? "px-5 py-2.5 text-xs sm:text-sm"
              : "px-6 py-3 text-sm sm:text-base"
        }`}
      >
        <span>
          {label} {price ? `— ${price}` : ""}
        </span>
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
      </button>

      {subtext && (
        <p
          className={`mt-2 text-center text-xs font-medium ${
            isLight ? "text-neutral-400" : "text-neutral-500"
          }`}
        >
          {subtext}
        </p>
      )}
    </div>
  );
};
