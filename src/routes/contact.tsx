import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Shell } from "@/components/scholar/shell";
import { Button } from "@/components/ui/button";
import { pageHead } from "@/lib/packages";
export const Route = createFileRoute("/contact")({
  head: () =>
    pageHead("Contact", "Scholar X contact information and help with packages and terms."),
  component: Contact,
});
function Contact() {
  return (
    <Shell>
      <section className="site-container min-h-[500px] py-14">
        <p className="eyebrow mb-4">Scholar X · Contact</p>
        <h1 className="section-title">How can we help?</h1>
        <p className="section-copy mt-4 max-w-md">
          For questions about packages, payments or your account, our contact details will be listed
          here once confirmed.
        </p>
        <div className="mt-7 border-l-2 border-primary bg-muted p-5 text-xs leading-6">
          <p className="font-medium">Contact email: to be confirmed.</p>
          <p className="mt-1 text-muted-foreground">A support contact has not been supplied yet.</p>
        </div>
        <Button asChild variant="outline" className="mt-6">
          <Link to="/faq">
            Browse FAQs <ArrowUpRight />
          </Link>
        </Button>
      </section>
    </Shell>
  );
}
