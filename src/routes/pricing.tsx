import { createFileRoute } from "@tanstack/react-router";
import { Shell } from "@/components/scholar/shell";
import { PricingSection, FaqSection, FinalCta } from "@/components/scholar/sections";
import { pageHead } from "@/lib/packages";
export const Route = createFileRoute("/pricing")({
  head: () =>
    pageHead(
      "Pricing",
      "Scholar X individual packages £5, Double Sparx £8 and Full Lifetime £12. One-time payments, lifetime access, no recurring subscription.",
    ),
  component: Pricing,
});
function Pricing() {
  return (
    <Shell>
      <div className="sr-only">
        <h1>Scholar X pricing</h1>
      </div>
      <PricingSection standalone />
      <FaqSection />
      <FinalCta />
    </Shell>
  );
}
