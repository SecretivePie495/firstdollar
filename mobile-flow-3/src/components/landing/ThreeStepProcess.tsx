import React from "react";
import { Target, Video, CalendarCheck2, Sparkles } from "lucide-react";
import { CtaButton } from "./CtaButton";

interface ThreeStepProcessProps {
  onCtaClick: () => void;
}

export const ThreeStepProcess: React.FC<ThreeStepProcessProps> = ({ onCtaClick }) => {
  const steps = [
    {
      num: "01",
      icon: Target,
      title: "Define your audience",
      desc: "Identify only who can afford you and the specific, burning problem they need solved right now. No more tire-kickers.",
    },
    {
      num: "02",
      icon: Video,
      title: "Build your first ad",
      desc: "Use our 60-second fill-in-the-blanks video scripts to attract high-intent buyers ready to book without feeling salesy.",
    },
    {
      num: "03",
      icon: CalendarCheck2,
      title: "Make booking easy",
      desc: "Route viewers directly into our automated calendar qualification funnel so your diary fills with primed, warm calls.",
    },
  ];

  return (
    <div className="relative w-full overflow-hidden rounded-3xl border border-funnel-card/10 bg-funnel-card p-6 text-funnel-card-fg shadow-2xl shadow-funnel-bg/60 sm:p-8 md:p-10">
      <div className="mb-8 text-center">
        <div className="mb-2 flex items-center justify-center gap-1.5">
          <Sparkles className="h-4 w-4 text-funnel-accent" />
          <span className="text-[11px] font-extrabold uppercase tracking-wider text-funnel-accent">
            The Proven 3-Step Formula
          </span>
        </div>
        <h3 className="text-2xl font-black leading-tight tracking-tight text-funnel-card-fg sm:text-3xl md:text-4xl">
          From ad to{" "}
          <span className="relative inline-block">
            <span className="relative z-10">booked call</span>
            <span
              className="absolute -bottom-1 left-0 right-0 z-0 h-3 -rotate-1 rounded-sm bg-funnel-accent/35"
              aria-hidden="true"
            />
          </span>
        </h3>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-funnel-card-muted">
          3 practical and effective steps that turn strangers into clients without losing another
          dollar on boosted posts.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {steps.map((step, idx) => {
          const Icon = step.icon;
          return (
            <div
              key={idx}
              className="flex flex-col rounded-2xl border border-funnel-card-fg/10 bg-funnel-card-fg/[0.03] p-5 text-left transition-colors hover:border-funnel-accent/40"
            >
              <div className="mb-3 flex items-center justify-between">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-funnel-accent to-funnel-danger text-sm font-black text-funnel-fg shadow-md shadow-funnel-accent/20">
                  {step.num}
                </div>
                <Icon className="h-5 w-5 text-funnel-accent" />
              </div>
              <h4 className="text-base font-extrabold leading-snug text-funnel-card-fg">
                {step.title}
              </h4>
              <p className="mt-1.5 text-xs leading-relaxed text-funnel-card-muted">{step.desc}</p>
            </div>
          );
        })}
      </div>

      <div className="mx-auto mt-8 max-w-md">
        <CtaButton
          label="Get Instant Access"
          price="$47"
          subtext="Immediate access to all 3 modules"
          onClick={onCtaClick}
          size="lg"
        />
      </div>
    </div>
  );
};
