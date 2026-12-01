import { createFileRoute } from "@tanstack/react-router";
import { AccountEntry } from "@/components/scholar/account-entry";
import { pageHead } from "@/lib/packages";
type SignupSearch = { trial?: boolean; package?: string };
export const Route = createFileRoute("/signup")({
  validateSearch: (search: Record<string, unknown>): SignupSearch => ({
    ...(search["trial"] === true || search["trial"] === "true" ? { trial: true } : {}),
    ...(typeof search["package"] === "string" ? { package: search["package"] } : {}),
  }),
  head: () =>
    pageHead(
      "Get Started",
      "Start your Scholar X journey. Registration and free-trial entry point.",
    ),
  component: Signup,
});
function Signup() {
  const search = Route.useSearch();
  return (
    <AccountEntry
      mode="signup"
      trial={search.trial ?? false}
      {...(search.package ? { selectedPackage: search.package } : {})}
    />
  );
}
