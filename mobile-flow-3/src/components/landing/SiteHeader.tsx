import React from "react";
import { ArrowUpRight } from "lucide-react";
import { smoothScrollTo, smoothScrollToTop } from "@/lib/smoothScroll";

interface SiteHeaderProps {
  onCtaClick: () => void;
}

const NAV_LINKS = [
  { label: "What You Get", target: "#what-you-get" },
  { label: "Results", target: "#results" },
  { label: "FAQ", target: "#faq" },
];

export const SiteHeader: React.FC<SiteHeaderProps> = ({ onCtaClick }) => {
  const handleAnchor = (e: React.MouseEvent<HTMLAnchorElement>, target: string) => {
    e.preventDefault();
    smoothScrollTo(target);
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-neutral-200/70 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3.5 sm:px-6">
        {/* Brand */}
        <a
          href="#top"
          aria-label="Back to top"
          onClick={(e) => {
            e.preventDefault();
            smoothScrollToTop();
          }}
          className="flex items-center transition-opacity hover:opacity-85"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-neutral-950 text-white">
            <ArrowUpRight className="h-4 w-4 stroke-[2.5]" />
          </span>
        </a>

        {/* Right Nav */}
        <div className="flex items-center gap-4 sm:gap-7">
          <nav className="hidden items-center gap-6 text-xs font-semibold text-neutral-600 md:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.target}
                href={link.target}
                onClick={(e) => handleAnchor(e, link.target)}
                className="transition-colors hover:text-neutral-950"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <button
            onClick={onCtaClick}
            type="button"
            className="rounded-full bg-neutral-950 px-4 py-2 text-xs font-bold text-white shadow-xs transition-all hover:bg-neutral-800 active:scale-95 cursor-pointer sm:px-5 sm:text-xs"
          >
            Get Access — $47
          </button>
        </div>
      </div>
    </header>
  );
};
