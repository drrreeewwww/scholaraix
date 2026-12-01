import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Shell } from "@/components/scholar/shell";
import { Dashboard } from "@/components/scholar/dashboard";
import {
  FaqSection,
  FeaturesSection,
  FinalCta,
  HowItWorks,
  PlatformStrip,
  PricingSection,
} from "@/components/scholar/sections";
import { pageHead } from "@/lib/packages";
export const Route = createFileRoute("/")({
  head: () =>
    pageHead(
      "Your Homework. Automated.",
      "Scholar X makes managing your online homework simpler. Explore one-time lifetime packages for Sparx Maths, Sparx Science and Seneca.",
    ),
  component: Index,
});
function Index() {
  return (
    <Shell>
      <section className="site-container hero-layout">
        <div>
          <p className="eyebrow">Homework, without the hassle</p>
          <h1 className="hero-title">
            Your Homework.
            <br />
            <span className="text-primary">Automated.</span>
          </h1>
          <p className="hero-description">
            Scholar X makes managing your online homework simpler. Choose your platform, select your
            package and let our automated system handle the process.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <Link to="/signup" search={{ trial: true }}>
                Start Free Trial <ArrowUpRight />
              </Link>
            </Button>
            <Button variant="outline" asChild size="lg">
              <Link to="/pricing">
                View Pricing <ArrowRight />
              </Link>
            </Button>
          </div>
          <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-[10px] text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <Check size={12} />
              One-time payment
            </span>
            <span className="flex items-center gap-1.5">
              <Check size={12} />
              Lifetime access
            </span>
            <span className="flex items-center gap-1.5">
              <Check size={12} />
              No subscription
            </span>
          </div>
        </div>
        <Dashboard />
      </section>
      <PlatformStrip />
      <FeaturesSection />
      <HowItWorks />
      <PricingSection />
      <section className="section-space border-b border-border">
        <div className="site-container grid items-center gap-9 md:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="eyebrow mb-4">Your workspace, simplified</p>
            <h2 className="section-title">
              Everything in view.
              <br />
              Everything in order.
            </h2>
            <p className="section-copy mt-4 max-w-sm">
              Your platforms, package and task queue — brought together in one uncluttered
              dashboard.
            </p>
            <ul className="mt-6 space-y-3 text-xs">
              {[
                "See your selected platform and current package",
                "Follow your queue and processing progress",
                "Manage your account in one place",
              ].map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <Check size={13} className="text-primary" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <Dashboard interactive />
        </div>
      </section>
      <FaqSection />
      <FinalCta />
    </Shell>
  );
}
