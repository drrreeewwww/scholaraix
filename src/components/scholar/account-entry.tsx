import { Link } from "@tanstack/react-router";
import { ArrowUpRight, ArrowLeft, Check, LockKeyhole } from "lucide-react";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Shell } from "./shell";
import { getPackage } from "@/lib/packages";
export function AccountEntry({
  mode,
  trial = false,
  selectedPackage,
}: {
  mode: "login" | "signup";
  trial?: boolean;
  selectedPackage?: string;
}) {
  const [message, setMessage] = useState("");
  const plan = selectedPackage ? getPackage(selectedPackage) : undefined;
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage(
      mode === "login"
        ? "Sign-in is not available yet. No account service is connected."
        : "Registration is not open yet. Your details have not been saved. Trial conditions will be confirmed before launch.",
    );
  }
  return (
    <Shell>
      <div className="site-container grid min-h-[620px] gap-12 py-12 md:grid-cols-2 md:items-center">
        <div className="max-w-md">
          <Link
            to="/"
            className="mb-8 inline-flex items-center gap-2 text-xs text-muted-foreground"
          >
            <ArrowLeft size={14} /> Back to Scholar X
          </Link>
          <p className="eyebrow mb-4">Your Scholar X account</p>
          <h1 className="section-title">
            {mode === "login"
              ? "Welcome back."
              : trial
                ? "A simpler routine starts here."
                : "Get started with Scholar X."}
          </h1>
          <p className="section-copy mt-4">
            {mode === "login"
              ? "Access your platforms, package and homework queue."
              : "Choose your platform. Keep everything in one place."}
          </p>
          <ul className="mt-7 space-y-4 text-sm">
            {[
              "Straightforward lifetime packages",
              "No recurring subscription",
              "One organised workspace",
            ].map((text) => (
              <li key={text} className="flex items-center gap-2">
                <Check size={15} className="text-primary" />
                {text}
              </li>
            ))}
          </ul>
        </div>
        <div className="w-full max-w-md md:justify-self-end">
          <h2 className="mb-2 text-xl font-semibold">
            {mode === "login" ? "Log in" : trial ? "Start Free Trial" : "Sign up"}
          </h2>
          <p className="mb-6 text-xs leading-6 text-muted-foreground">
            {mode === "login"
              ? "Sign-in will be available when accounts launch."
              : "Registration is not open yet. No details will be saved."}
          </p>
          {plan && (
            <div className="mb-5 border-l-2 border-primary bg-muted p-4 text-sm">
              <p className="font-medium">
                {plan.name} · £{plan.price}
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                One-time payment · Lifetime access
              </p>
            </div>
          )}
          <form onSubmit={submit} className="space-y-5">
            {mode === "signup" && (
              <label className="block text-xs font-medium">
                Name
                <input
                  className="form-field mt-2"
                  name="name"
                  autoComplete="name"
                  required
                  placeholder="Your name"
                />
              </label>
            )}
            <label className="block text-xs font-medium">
              Email address
              <input
                className="form-field mt-2"
                name="email"
                type="email"
                autoComplete="email"
                required
                placeholder="you@example.com"
              />
            </label>
            <label className="block text-xs font-medium">
              Password
              <input
                className="form-field mt-2"
                name="password"
                type="password"
                autoComplete={mode === "login" ? "current-password" : "new-password"}
                required
                placeholder="Your password"
              />
            </label>
            {mode === "signup" && (
              <p className="text-[11px] leading-6 text-muted-foreground">
                By creating an account, you agree to our{" "}
                <Link to="/terms" className="text-primary underline">
                  Terms of Service
                </Link>
                . Read our{" "}
                <Link to="/privacy" className="text-primary underline">
                  Privacy Policy
                </Link>{" "}
                before registration.
              </p>
            )}
            <Button type="submit" size="lg" className="w-full">
              {mode === "login" ? "Log in" : "Continue"} <ArrowUpRight />
            </Button>
            {message && (
              <p role="status" className="border-l-2 border-primary bg-muted p-4 text-xs leading-6">
                {message}
              </p>
            )}
          </form>
          <p className="mt-5 text-center text-xs text-muted-foreground">
            {mode === "login" ? (
              <>
                New to Scholar X?{" "}
                <Link to="/signup" className="font-medium text-primary">
                  Sign up
                </Link>
              </>
            ) : (
              <>
                Already have an account?{" "}
                <Link to="/login" className="font-medium text-primary">
                  Log in
                </Link>
              </>
            )}
          </p>
          <p className="mt-7 flex items-center justify-center gap-2 text-[10px] text-muted-foreground">
            <LockKeyhole size={12} />
            No payments are taken on this page.
          </p>
        </div>
      </div>
    </Shell>
  );
}
