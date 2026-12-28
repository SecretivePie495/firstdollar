import React, { useState } from "react";
import {
  TrendingUp,
  BarChart3,
  Layers,
  Headphones,
  CheckCircle2,
  Calendar,
  ArrowUpRight,
} from "lucide-react";
import { CtaButton } from "./CtaButton";

interface DashboardShowcaseProps {
  onCtaClick: () => void;
}

export const DashboardShowcase: React.FC<DashboardShowcaseProps> = ({ onCtaClick }) => {
  const [activeTab, setActiveTab] = useState<"metrics" | "leads">("metrics");

  const matrixData = [
    { label: "Ad Spend", value: "$412.00", change: "+12%", badge: "Controlled" },
    { label: "Unique Leads", value: "184", change: "+38%", badge: "High Intent" },
    { label: "Booked Calls", value: "32 Calls", change: "+45%", badge: "Cal.com / GHL" },
    { label: "Cost Per Call", value: "$12.87", change: "-64%", badge: "vs $85 Avg" },
  ];

  const recentCalls = [
    { name: "Apex Dental Group", dealSize: "$4,500/mo", time: "14m ago", status: "Booked" },
    { name: "Vanguard Tech SaaS", dealSize: "$6,200/mo", time: "1h ago", status: "Booked" },
    { name: "Dr. Jonathan Hayes", dealSize: "$3,800/mo", time: "3h ago", status: "Booked" },
  ];

  const features = [
    { icon: Layers, title: "Plug & Play", desc: "20+ Video Ads", tone: "brand" },
    { icon: Calendar, title: "Booking Funnel", desc: "Direct Calendar", tone: "accent" },
    { icon: Headphones, title: "SOP Scripts", desc: "Objection Handling", tone: "gold" },
    { icon: CheckCircle2, title: "Weekly Q&A", desc: "Private Discord", tone: "success" },
  ] as const;

  const toneClasses: Record<string, string> = {
    brand: "bg-funnel-brand/10 text-funnel-brand border-funnel-brand/20",
    accent: "bg-funnel-accent/10 text-funnel-accent border-funnel-accent/20",
    gold: "bg-funnel-gold/10 text-funnel-gold border-funnel-gold/20",
    success: "bg-funnel-success/10 text-funnel-success border-funnel-success/20",
  };

  return (
    <div className="w-full">
      <div className="mb-8 text-center">
        <h2 className="text-2xl font-black leading-tight tracking-tight text-funnel-fg sm:text-3xl md:text-4xl">
          Everything you need to{" "}
          <span className="inline-block rounded-lg bg-gradient-to-r from-funnel-accent to-funnel-danger px-2.5 py-0.5 text-funnel-fg shadow-lg shadow-funnel-accent/25">
            get started
          </span>
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-sm text-funnel-muted">
          The exact campaign trackers, ad scripts, and funnel templates we use to generate 30+ calls
          every week.
        </p>
      </div>

      <div className="grid gap-5 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
        {/* Campaign matrix */}
        <div className="relative overflow-hidden rounded-2xl border border-funnel-brand/30 bg-funnel-panel/80 p-4 text-left shadow-2xl shadow-funnel-bg/80 backdrop-blur-md sm:p-5">
          <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-funnel-brand via-funnel-accent to-funnel-gold" />

          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-funnel-line/60 pb-3">
            <div className="flex items-center gap-2">
              <div className="rounded-lg border border-funnel-brand/30 bg-funnel-brand/20 p-1.5 text-funnel-brand">
                <BarChart3 className="h-4 w-4" />
              </div>
              <div>
                <span className="block text-xs font-bold text-funnel-fg">Campaign Matrix</span>
                <span className="flex items-center gap-1 text-[10px] text-funnel-muted">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-funnel-success" />
                  Live Tracking Dashboard
                </span>
              </div>
            </div>

            <div className="flex items-center rounded-lg border border-funnel-line/60 bg-funnel-bg p-0.5 text-[10px] font-semibold">
              <button
                onClick={() => setActiveTab("metrics")}
                className={`rounded-md px-2.5 py-1 transition-colors cursor-pointer ${
                  activeTab === "metrics"
                    ? "bg-funnel-brand text-funnel-fg"
                    : "text-funnel-muted hover:text-funnel-fg"
                }`}
              >
                Metrics
              </button>
              <button
                onClick={() => setActiveTab("leads")}
                className={`rounded-md px-2.5 py-1 transition-colors cursor-pointer ${
                  activeTab === "leads"
                    ? "bg-funnel-brand text-funnel-fg"
                    : "text-funnel-muted hover:text-funnel-fg"
                }`}
              >
                Recent Calls
              </button>
            </div>
          </div>

          {activeTab === "metrics" ? (
            <div className="my-3.5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {matrixData.map((item, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-funnel-line/50 bg-funnel-bg/70 p-3 transition-colors hover:border-funnel-brand/40"
                >
                  <div className="mb-1 flex items-center justify-between text-[10px] text-funnel-muted">
                    <span>{item.label}</span>
                    <span
                      className={`flex items-center font-bold ${
                        item.change.startsWith("-") ? "text-funnel-success" : "text-funnel-success"
                      }`}
                    >
                      <ArrowUpRight className="h-2.5 w-2.5" />
                      {item.change}
                    </span>
                  </div>
                  <div className="text-base font-black tracking-tight text-funnel-fg sm:text-lg">
                    {item.value}
                  </div>
                  <div className="mt-1 inline-block rounded border border-funnel-line/60 bg-funnel-panel px-1.5 py-0.5 text-[9px] font-medium text-funnel-muted">
                    {item.badge}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="my-3.5 space-y-2">
              {recentCalls.map((call, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between rounded-lg border border-funnel-line/50 bg-funnel-bg/70 p-3 text-xs"
                >
                  <div>
                    <span className="block font-bold text-funnel-fg">{call.name}</span>
                    <span className="text-[10px] text-funnel-muted">{call.time}</span>
                  </div>
                  <div className="text-right">
                    <span className="block text-xs font-bold text-funnel-success">
                      {call.dealSize}
                    </span>
                    <span className="rounded border border-funnel-success/30 bg-funnel-success/10 px-1.5 py-0.5 text-[10px] text-funnel-success">
                      {call.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="flex items-center gap-2 rounded-lg border border-funnel-brand/20 bg-funnel-brand/10 p-2.5 text-[11px] text-funnel-fg/80">
            <TrendingUp className="h-4 w-4 shrink-0 text-funnel-success" />
            <span>
              Average return on ad spend for members: <b className="text-funnel-fg">5.8x ROAS</b>
            </span>
          </div>
        </div>

        {/* Feature pills */}
        <div className="grid grid-cols-2 gap-2.5 sm:gap-3 lg:grid-cols-1">
          {features.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <div
                key={idx}
                className="flex items-center gap-2.5 rounded-xl border border-funnel-line/60 bg-funnel-panel/50 p-3 text-left"
              >
                <div
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border ${toneClasses[feature.tone]}`}
                >
                  <Icon className="h-4 w-4" />
                </div>
                <div>
                  <span className="block text-xs font-bold text-funnel-fg">{feature.title}</span>
                  <span className="text-[10px] text-funnel-muted">{feature.desc}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="mx-auto mt-8 max-w-md">
        <CtaButton
          label="Get Instant Access"
          price="$47"
          subtext="One-time payment • Lifetime updates included"
          onClick={onCtaClick}
          size="lg"
        />
      </div>
    </div>
  );
};
