import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight, Check, LockKeyhole } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Shell } from "@/components/scholar/shell";
import { getPackage, pageHead } from "@/lib/packages";
type CheckoutSearch = { package?: string };
export const Route = createFileRoute("/checkout")({
  validateSearch: (search: Record<string, unknown>): CheckoutSearch =>
    typeof search["package"] === "string" ? { package: search["package"] } : {},
  head: () =>
    pageHead(
      "Your Selected Package",
      "Review your Scholar X package, exact one-time price and legal information before registration.",
    ),
  component: Checkout,
});
function Checkout() {
  const search = Route.useSearch();
  const plan = search.package ? getPackage(search.package) : undefined;
  return (
    <Shell>
      <div className="site-container min-h-[580px] py-12">
        <Link
          to="/pricing"
          className="inline-flex items-center gap-2 text-xs text-muted-foreground"
        >
          <ArrowLeft size={14} /> Back to pricing
        </Link>
        <div className="mt-9 grid gap-10 md:grid-cols-2">
          <div>
            <p className="eyebrow mb-4">Your next step</p>
            <h1 className="section-title">
              {plan ? "Your selected package." : "Choose your package."}
            </h1>
            <p className="section-copy mt-4 max-w-md">
              {plan
                ? "A one-time payment for your selected platforms. No recurring subscription."
                : "Select a package on our pricing page to review its details."}
            </p>
            <div className="mt-7 border-l-2 border-primary bg-muted p-5 text-xs leading-6">
              <p className="font-medium">Payments are not available yet.</p>
              <p className="mt-1 text-muted-foreground">
                The payment provider and checkout arrangements are still to be confirmed. No payment
                will be taken.
              </p>
            </div>
          </div>
          {plan ? (
            <section aria-label="Order summary" className="rounded-md border border-border p-7">
              <div className="flex items-start justify-between gap-5">
                <div>
                  <p className="mb-2 text-xs text-muted-foreground">{plan.kind}</p>
                  <h2 className="text-xl font-semibold">{plan.name}</h2>
                </div>
                <p className="text-3xl font-semibold">£{plan.price}</p>
              </div>
              <div className="my-6 space-y-3 border-y border-border py-6">
                {plan.platforms.map((platform) => (
                  <p key={platform} className="flex items-center gap-2 text-sm">
                    <Check size={14} className="text-primary" />
                    {platform}
                  </p>
                ))}
                <p className="flex items-center gap-2 text-sm">
                  <Check size={14} className="text-primary" />
                  Lifetime access
                </p>
              </div>
              <div className="flex justify-between text-sm">
                <span>Total · GBP</span>
                <strong>£{plan.price}</strong>
              </div>
              <p className="my-5 text-xs leading-6 text-muted-foreground">
                Lifetime means the lifetime of the Scholar X Service, subject to our{" "}
                <Link to="/terms" className="text-primary underline">
                  Terms of Service
                </Link>
                . Please also read the{" "}
                <Link to="/privacy" className="text-primary underline">
                  Privacy Policy
                </Link>
                .
              </p>
              <Button asChild size="lg" className="w-full">
                <Link to="/signup" search={{ package: plan.id }}>
                  Continue to Sign Up <ArrowUpRight />
                </Link>
              </Button>
              <p className="mt-4 flex items-center justify-center gap-2 text-[10px] text-muted-foreground">
                <LockKeyhole size={11} />
                No payment taken
              </p>
            </section>
          ) : (
            <Button asChild className="self-start justify-self-start">
              <Link to="/pricing">
                View Pricing <ArrowUpRight />
              </Link>
            </Button>
          )}
        </div>
      </div>
    </Shell>
  );
}
