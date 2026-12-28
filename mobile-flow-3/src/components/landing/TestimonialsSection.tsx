import React from "react";
import { Star } from "lucide-react";

const testimonials = [
  {
    avatar:
      "https://vibe.filesafe.space/1797967031339883697/assets/55bcf9c0-a979-460c-92e7-7e763603407e.png",
    quote: "We cut our cost per call by 42% and booked 6 new clients in the first 3 weeks.",
    name: "Brian M.",
    role: "Agency Owner",
  },
  {
    avatar:
      "https://vibe.filesafe.space/1797967031339883697/assets/5ceb0346-d757-49a3-874d-02f6c7573669.png",
    quote: "The templates and funnel made it simple to get everything running fast.",
    name: "Jessica R.",
    role: "Online Coach",
  },
  {
    avatar:
      "https://vibe.filesafe.space/1797967031339883697/assets/04cc8415-a64a-4948-a39e-67cf42ee6dcc.png",
    quote:
      "Best $47 I've spent. It gave me a clear, repeatable system to bring in high-ticket clients.",
    name: "Marcus T.",
    role: "Consultant",
  },
];

export const TestimonialsSection: React.FC = () => {
  return (
    <section id="results" className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
      <div className="grid gap-4 sm:gap-5 md:grid-cols-3">
        {testimonials.map((t, idx) => (
          <div
            key={idx}
            className="flex items-start gap-3.5 rounded-2xl border border-neutral-200/70 bg-[#f4f5f7] p-5 text-left transition-all duration-200 hover:border-neutral-300"
          >
            <img
              src={t.avatar}
              alt={t.name}
              className="h-10 w-10 shrink-0 rounded-full object-cover ring-2 ring-white"
            />
            <div className="flex-1">
              {/* 5 Stars */}
              <div className="flex items-center gap-0.5 text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                ))}
              </div>

              {/* Quote */}
              <p className="mt-1.5 text-xs font-medium leading-relaxed text-neutral-800">
                "{t.quote}"
              </p>

              {/* Author info */}
              <div className="mt-2.5">
                <div className="text-xs font-bold text-neutral-950">{t.name}</div>
                <div className="text-[11px] text-neutral-500">{t.role}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
