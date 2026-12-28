import { createFileRoute } from "@tanstack/react-router";
import { OnPageCheckout } from "@/components/landing/OnPageCheckout";
import { SiteHeader } from "@/components/landing/SiteHeader";
import { smoothScrollTo } from "@/lib/smoothScroll";

export const Route = createFileRoute("/checkout")({
  head: () => ({
    meta: [
      { title: "Secure Checkout | Client Pipeline Pro™" },
      {
        name: "description",
        content: "Complete your order for instant access to Client Pipeline Pro™.",
      },
      {
        property: "og:title",
        content: "Secure Checkout | Client Pipeline Pro™",
      },
      {
        property: "og:description",
        content: "Complete your order for instant access to Client Pipeline Pro™.",
      },
      { property: "og:type", content: "website" },
      {
        property: "og:image",
        content:
          "https://vibe.filesafe.space/1797967031339883697/assets/5882bade-b56c-4c3c-b88c-c5e46c9277e8.png",
      },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:image",
        content:
          "https://vibe.filesafe.space/1797967031339883697/assets/5882bade-b56c-4c3c-b88c-c5e46c9277e8.png",
      },
    ],
  }),
  component: CheckoutRoutePage,
});

function CheckoutRoutePage() {
  return (
    <div className="min-h-screen bg-neutral-50/40 text-neutral-950 font-sans selection:bg-neutral-950 selection:text-white">
      <SiteHeader onCtaClick={() => smoothScrollTo("#checkout", { offset: 84 })} />

      <main className="py-6 sm:py-10">
        <OnPageCheckout id="checkout" />
      </main>

      <footer className="border-t border-neutral-200/80 py-8 text-center text-xs text-neutral-500">
        <div className="mx-auto max-w-5xl px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p>© {new Date().getFullYear()} All Rights Reserved.</p>
          <div className="flex items-center gap-4 text-neutral-600">
            <a href="/" className="hover:text-neutral-950 transition-colors">
              Return to Homepage
            </a>
            <span>•</span>
            <a href="#top" className="hover:text-neutral-950 transition-colors">
              Privacy Policy
            </a>
            <span>•</span>
            <a href="#top" className="hover:text-neutral-950 transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
