import React from "react";
import { Users, Target, CalendarCheck, TrendingUp } from "lucide-react";

const outcomes = [
  {
    icon: Users,
    topText: "More",
    bottomText: "Qualified Clients",
  },
  {
    icon: Target,
    topText: "Lower",
    bottomText: "Acquisition Costs",
  },
  {
    icon: CalendarCheck,
    topText: "A Consistent",
    bottomText: "Sales Pipeline",
  },
  {
    icon: TrendingUp,
    topText: "Higher",
    bottomText: "Profit Margins",
  },
];

export const TheOutcome: React.FC = () => {
  return (
    <section className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
      <div className="rounded-3xl border border-neutral-200/70 bg-[#f4f5f7] p-6 text-center sm:p-10 lg:p-12">
        <h2 className="text-2xl font-black tracking-tight text-neutral-950 sm:text-3xl lg:text-4xl">
          The Outcome
        </h2>
        <p className="mx-auto mt-2 max-w-2xl text-xs text-neutral-600 sm:text-sm">
          Implement the system and start generating a consistent flow of qualified sales calls while
          spending less to acquire each client.
        </p>

        {/* 4 White Outcome Cards */}
        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
          {outcomes.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="flex flex-col items-center justify-center rounded-2xl border border-neutral-200/80 bg-white p-5 text-center shadow-xs transition-transform duration-200 hover:-translate-y-0.5"
              >
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl text-neutral-900">
                  <Icon className="h-6 w-6 stroke-[1.8]" />
                </div>
                <div className="text-xs font-semibold text-neutral-900 sm:text-sm">
                  {item.topText}
                </div>
                <div className="text-xs font-bold text-neutral-950 sm:text-sm">
                  {item.bottomText}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
