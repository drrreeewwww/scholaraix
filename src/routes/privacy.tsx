import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/scholar/legal";
import { pageHead } from "@/lib/packages";
const toc = [
  "About this policy",
  "Account and service information",
  "Payments",
  "Visitor analytics",
  "Necessary hosting cookie",
  "Storage, retention and sharing",
  "Your rights and contact",
].map((title, index) => ({ id: `privacy-${index + 1}`, title: `${index + 1}. ${title}` }));
export const Route = createFileRoute("/privacy")({
  head: () =>
    pageHead(
      "Privacy Policy — Draft",
      "Scholar X draft Privacy Policy, with confirmed hosting disclosures and clearly marked outstanding service information.",
    ),
  component: Privacy,
});
function Privacy() {
  return (
    <LegalPage title="Privacy Policy" date="1 December 2026" toc={toc} draft>
      <h2 id="privacy-1">1. About this policy</h2>
      <p>
        This draft describes the confirmed hosting and visitor-analytics arrangements for the
        Scholar X website. Service-specific privacy details are not yet confirmed.
      </p>
      <p>
        <strong>To be confirmed:</strong> the identity of the data controller, applicable contact
        details and the effective date of the completed policy.
      </p>
      <h2 id="privacy-2">2. Account and service information</h2>
      <p>
        The registration, login and checkout pages are currently entry points only. They do not
        create accounts, authenticate users or accept payments. Information typed into these forms
        is not submitted to an account service.
      </p>
      <p>
        <strong>To be confirmed:</strong> what information will be collected for accounts, platform
        connections and task processing; why it is needed; the lawful basis for using it; and any
        arrangements for younger users.
      </p>
      <h2 id="privacy-3">3. Payments</h2>
      <p>
        <strong>To be confirmed:</strong> the payment provider, information shared with that
        provider, payment records retained by Scholar X and the provider’s privacy policy. Payments
        are not currently enabled.
      </p>
      <h2 id="privacy-4">4. Visitor analytics</h2>
      <p>
        On the published website, we use Lovable’s visitor analytics. It uses no cookies, stores
        nothing on your device, does not keep IP addresses and does not identify visitors. The
        editor preview is not counted.
      </p>
      <p>
        Lovable collects this data for us.{" "}
        <a href="https://lovable.dev/privacy" target="_blank" rel="noreferrer">
          Lovable’s privacy policy
        </a>{" "}
        explains how it handles it.
      </p>
      <p>
        It records pages visited, where visitors came from, their country, browser, operating system
        and device type, how long they stay, how fast pages load, errors, and clicks on buttons and
        links. Detailed data is kept for 90 days and daily summaries for a year.
      </p>
      <p>
        We record clicks and other actions for every visitor, unless your browser sends a Global
        Privacy Control signal.
      </p>
      <p>
        We count basic visit statistics for every visitor: pages visited, time on page, page speed
        and errors. This uses no cookies and doesn’t identify you.
      </p>
      <h2 id="privacy-5">5. Necessary hosting cookie</h2>
      <p>
        Our hosting provider sets one strictly necessary cookie. It makes sure every page you load
        comes from the same version of the site. It holds no information about you and expires
        within 7 days.
      </p>
      <p>
        This website loads the Geist typeface from Google Fonts. Your browser contacts Google to
        request the font files, which exposes connection information such as your IP address and
        browser request details to Google. See{" "}
        <a href="https://policies.google.com/privacy" target="_blank" rel="noreferrer">
          Google’s privacy policy
        </a>{" "}
        for its handling of that information.
      </p>
      <h2 id="privacy-6">6. Storage, retention and sharing</h2>
      <p>
        <strong>To be confirmed:</strong> account and service-data hosting locations, security
        safeguards, retention periods, deletion procedures, service providers, recipients and any
        international data transfers. The analytics retention periods above apply only to Lovable’s
        visitor analytics.
      </p>
      <h2 id="privacy-7">7. Your rights and contact</h2>
      <p>
        <strong>To be confirmed:</strong> how to request access, correction or deletion; exercise
        applicable privacy rights; submit a complaint; and contact Scholar X about personal
        information.
      </p>
    </LegalPage>
  );
}
