import React from "react";
import { Calendar, Layers, Zap, BarChart3 } from "lucide-react";

const trustItems = [
  {
    icon: Calendar,
    title: "5–7 Sales Calls",
    subtitle: "Per Day",
  },
  {
    icon: Layers,
    title: "Proven Ad",
    subtitle: "& Funnel System",
  },
  {
    icon: Zap,
    title: "Lower",
    subtitle: "Acquisition Cost",
  },
  {
    icon: BarChart3,
    title: "Used by 250+",
    subtitle: "Business Owners",
  },
];

export const TrustBar: React.FC = () => {
  return (
    <div className="mx-auto mt-12 max-w-4xl border-y border-neutral-200/80 px-4 py-6">
      <div className="grid grid-cols-2 gap-6 sm:grid-cols-4 sm:gap-4">
        {trustItems.map((item, idx) => {
          const Icon = item.icon;
          return (
            <div key={idx} className="flex items-center gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-neutral-900">
                <Icon className="h-5 w-5 stroke-[2]" />
              </div>
              <div className="text-left">
                <div className="text-xs font-black text-neutral-950 sm:text-sm">{item.title}</div>
                <div className="text-[11px] text-neutral-600 sm:text-xs">{item.subtitle}</div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
