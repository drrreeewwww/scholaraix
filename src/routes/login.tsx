import { createFileRoute } from "@tanstack/react-router";
import { AccountEntry } from "@/components/scholar/account-entry";
import { pageHead } from "@/lib/packages";
export const Route = createFileRoute("/login")({
  head: () => pageHead("Log In", "The Scholar X account sign-in entry point."),
  component: Login,
});
function Login() {
  return <AccountEntry mode="login" />;
}
