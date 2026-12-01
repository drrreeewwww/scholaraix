import { createFileRoute } from "@tanstack/react-router";
import { Shell } from "@/components/scholar/shell";
import { FeaturesSection, HowItWorks, FinalCta } from "@/components/scholar/sections";
import { Dashboard } from "@/components/scholar/dashboard";
import { pageHead } from "@/lib/packages";
export const Route = createFileRoute("/features")({
  head: () =>
    pageHead(
      "Features",
      "Explore Scholar X lifetime access, automated task queuing and straightforward homework management.",
    ),
  component: Features,
});
function Features() {
  return (
    <Shell>
      <div className="site-container pt-12">
        <p className="eyebrow mb-4">Scholar X features</p>
        <h1 className="section-title">A more organised homework routine.</h1>
        <p className="section-copy mt-4">Purposeful tools. Straightforward access.</p>
      </div>
      <FeaturesSection />
      <HowItWorks />
      <section className="section-space bg-muted">
        <div className="site-container max-w-3xl">
          <h2 className="section-title mb-7">Your dashboard</h2>
          <Dashboard interactive />
        </div>
      </section>
      <FinalCta />
    </Shell>
  );
}
