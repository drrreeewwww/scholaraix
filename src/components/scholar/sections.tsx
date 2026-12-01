import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  CreditCard,
  Infinity as InfinityIcon,
  Layers,
  ListOrdered,
  LockKeyhole,
  MousePointer2,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { packages } from "@/lib/packages";
import { faqs } from "@/lib/faq";

const features = [
  {
    title: "Lifetime Access",
    text: "One payment for continued access to your selected package.",
    icon: InfinityIcon,
  },
  {
    title: "Automated Queuing & Completion",
    text: "A streamlined system to manage and process your queued homework tasks.",
    icon: ListOrdered,
  },
  {
    title: "Cheapest Prices",
    text: "Affordable pricing. Straightforward packages. No hidden subscriptions.",
    icon: CreditCard,
  },
  {
    title: "Fast Processing",
    text: "Efficient processing designed to minimise waiting times.",
    icon: Zap,
  },
  {
    title: "Easy to Use",
    text: "A simple interface. A straightforward experience from the start.",
    icon: MousePointer2,
  },
  {
    title: "Secure Payments & Data Storage",
    text: "Responsible data storage and secure payment handling are priorities.",
    icon: LockKeyhole,
  },
];
export function FeaturesSection() {
  return (
    <section className="section-space border-b border-border">
      <div className="site-container">
        <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="eyebrow mb-4">Built around you</p>
            <h2 className="section-title">Less admin. More breathing room.</h2>
          </div>
          <p className="section-copy max-w-80">
            The essentials you need, without the complexity you don’t.
          </p>
        </div>
        <div className="grid gap-x-12 gap-y-9 md:grid-cols-3">
          {features.map(({ title, text, icon: Icon }) => (
            <div key={title}>
              <div className="feature-icon mb-4">
                <Icon size={18} strokeWidth={1.6} />
              </div>
              <h3 className="mb-2 text-sm font-semibold">{title}</h3>
              <p className="section-copy text-[13px]">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
export function PricingSection({ standalone = false }: { standalone?: boolean }) {
  return (
    <section className={`section-space ${standalone ? "" : "bg-muted border-b border-border"}`}>
      <div className="site-container">
        <div className="mb-10 text-center">
          <p className="eyebrow mb-4 justify-center">Simple, transparent pricing</p>
          <h2 className="section-title">One payment. Lifetime access.</h2>
          <p className="section-copy mt-3">Choose what you need. No recurring subscription.</p>
        </div>
        <div className="pricing-grid">
          {packages.map((plan) => (
            <article
              key={plan.id}
              className={`price-card ${plan.id === "full-lifetime" ? "featured" : ""}`}
            >
              {plan.id === "full-lifetime" && (
                <span className="plan-flag">All three platforms</span>
              )}
              <p className="mb-3 text-[10px] text-muted-foreground">{plan.kind}</p>
              <h3 className="text-sm font-semibold">{plan.name}</h3>
              <div className="mb-1 mt-5 text-[36px] font-semibold leading-none">£{plan.price}</div>
              <p className="mb-5 text-[10px] text-muted-foreground">One-time payment</p>
              <div className="mb-5 flex-1 space-y-2.5 border-t border-border pt-4">
                <p className="flex items-center gap-2 text-[11px]">
                  <Check size={12} className="text-primary" />
                  Lifetime access
                </p>
                {plan.platforms.map((platform) => (
                  <p
                    key={platform}
                    className="flex items-center gap-2 text-[11px] text-muted-foreground"
                  >
                    <Check size={12} className="text-primary" />
                    {platform}
                  </p>
                ))}
              </div>
              <Button
                variant={plan.id === "full-lifetime" ? "default" : "outline"}
                asChild
                className="w-full text-xs"
              >
                <Link to="/checkout" search={{ package: plan.id }}>
                  Choose Package <ArrowUpRight />
                </Link>
              </Button>
            </article>
          ))}
        </div>
        <div className="mt-7 flex flex-col items-center justify-center gap-3 text-xs text-muted-foreground sm:flex-row">
          <span>Want to try Scholar X first?</span>
          <Link
            to="/signup"
            search={{ trial: true }}
            className="flex items-center gap-1 font-medium text-primary"
          >
            Start Free Trial <ArrowRight size={13} />
          </Link>
        </div>
        <p className="mt-4 text-center text-[10px] leading-relaxed text-muted-foreground">
          Lifetime access is for the lifetime of the Scholar X Service.{" "}
          <Link to="/terms" className="underline underline-offset-2">
            See terms.
          </Link>
        </p>
      </div>
    </section>
  );
}
export function HowItWorks() {
  return (
    <section className="section-space border-b border-border">
      <div className="site-container">
        <p className="eyebrow mb-4">How it works</p>
        <h2 className="section-title">A simple start. A simpler routine.</h2>
        <div className="mt-9 grid gap-7 md:grid-cols-3">
          {[
            ["Choose Your Package", "Select an individual platform or a bundle."],
            ["Set Up Your Account", "Complete the straightforward onboarding process."],
            ["Get Started", "Access your selected features through your dashboard."],
          ].map(([title, text], index) => (
            <div key={title} className="border-t border-border pt-5">
              <div className="mb-4 flex items-center justify-between">
                <span className="text-xs font-medium text-primary">0{index + 1}</span>
                {index < 2 ? (
                  <ArrowRight size={17} className="text-muted-foreground" />
                ) : (
                  <Check size={17} className="text-primary" />
                )}
              </div>
              <h3 className="mb-2 text-sm font-semibold">{title}</h3>
              <p className="section-copy text-[13px]">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
export function FaqSection({ all = false }: { all?: boolean }) {
  return (
    <section className="section-space">
      <div className="site-container grid gap-8 md:grid-cols-[0.75fr_1.25fr]">
        <div>
          <p className="eyebrow mb-4">A little clarity</p>
          <h2 className="section-title">
            Good questions.
            <br />
            Straight answers.
          </h2>
          <p className="section-copy mt-4">
            Everything you need to know before
            <br className="hidden md:block" /> getting started.
          </p>
          {!all && (
            <Button variant="link" asChild className="mt-4 px-0">
              <Link to="/faq">
                View all FAQs <ArrowUpRight />
              </Link>
            </Button>
          )}
        </div>
        <div>
          {(all ? faqs : faqs.slice(0, 5)).map(([question, answer]) => (
            <details key={question} className="group border-b border-border first:border-t">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-[13px] font-medium [&::-webkit-details-marker]:hidden">
                {question}
                <ChevronDown
                  size={15}
                  className="shrink-0 text-muted-foreground transition-transform group-open:rotate-180"
                />
              </summary>
              <p className="pb-5 pr-5 text-[13px] leading-7 text-muted-foreground">
                {answer}
                {question === "What does lifetime access mean?" && (
                  <>
                    {" "}
                    <Link to="/terms" className="text-primary underline">
                      Read the terms.
                    </Link>
                  </>
                )}
                {question === "How is my data stored?" && (
                  <>
                    {" "}
                    <Link to="/privacy" className="text-primary underline">
                      Privacy Policy.
                    </Link>
                  </>
                )}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
export function FinalCta() {
  return (
    <section className="bg-primary text-primary-foreground">
      <div className="site-container flex flex-col items-start justify-between gap-7 py-11 md:flex-row md:items-center">
        <div>
          <h2 className="text-2xl font-medium">Ready to simplify your homework?</h2>
          <p className="mt-3 text-[13px] text-primary-foreground/75">
            Explore the Scholar X packages and find the option that works for you.
          </p>
        </div>
        <Button variant="secondary" size="lg" asChild>
          <Link to="/signup">
            Get Started <ArrowUpRight />
          </Link>
        </Button>
      </div>
    </section>
  );
}
export function PlatformStrip() {
  return (
    <section className="border-y border-border bg-muted">
      <div className="site-container flex flex-col items-center justify-between gap-5 py-6 md:flex-row">
        <p className="text-xs text-muted-foreground">Your platforms. One place.</p>
        <div className="flex flex-wrap items-center justify-center gap-7 md:gap-16">
          <div className="flex items-center gap-2 text-[15px] font-semibold text-primary">
            <Layers size={19} />
            Sparx <span className="font-normal text-muted-foreground">Maths</span>
          </div>
          <div className="flex items-center gap-2 text-[15px] font-semibold text-primary">
            <Layers size={19} />
            Sparx <span className="font-normal text-muted-foreground">Science</span>
          </div>
          <div className="text-[19px] font-semibold text-primary">
            seneca<span className="text-muted-foreground">.</span>
          </div>
        </div>
        <span className="text-[10px] text-muted-foreground">Independent, not affiliated.</span>
      </div>
    </section>
  );
}
