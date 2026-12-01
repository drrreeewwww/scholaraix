import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/scholar/legal";
import { termsText } from "@/lib/terms";
import { pageHead } from "@/lib/packages";
const blocks = termsText
  .trim()
  .split(/\n\s*\n/)
  .slice(2);
const heading = /^\d+\. /;
const toc = blocks
  .filter((block) => heading.test(block))
  .map((title) => ({ title, id: `section-${title.split(".")[0]}` }));
export const Route = createFileRoute("/terms")({
  head: () =>
    pageHead(
      "Terms of Service",
      "Read the complete Scholar X Terms of Service, last updated 1 December 2026.",
    ),
  component: Terms,
});
function Terms() {
  return (
    <LegalPage title="Terms of Service" date="1 December 2026" toc={toc}>
      {blocks.map((block, index) =>
        heading.test(block) ? (
          <h2 key={index} id={`section-${block.split(".")[0]}`}>
            {block}
          </h2>
        ) : block.startsWith("* ") ? (
          <ul key={index}>
            {block.split("\n").map((line) => (
              <li key={line}>{line.replace(/^\* /, "")}</li>
            ))}
          </ul>
        ) : [
            "Individual Packages",
            "Bundles",
            "Lifetime Access",
            "Free Trial",
            "Payments",
          ].includes(block) ? (
          <h3 key={index}>{block}</h3>
        ) : (
          <p key={index}>{block}</p>
        ),
      )}
    </LegalPage>
  );
}
