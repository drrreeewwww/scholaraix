import { createFileRoute } from "@tanstack/react-router";
import { Shell } from "@/components/scholar/shell";
import { FaqSection, FinalCta } from "@/components/scholar/sections";
import { pageHead } from "@/lib/packages";
export const Route = createFileRoute("/faq")({
  head: () =>
    pageHead(
      "Frequently Asked Questions",
      "Answers about Scholar X packages, lifetime access, free trials, queuing and payments.",
    ),
  component: Faq,
});
function Faq() {
  return (
    <Shell>
      <h1 className="sr-only">Scholar X frequently asked questions</h1>
      <FaqSection all />
      <FinalCta />
    </Shell>
  );
}
