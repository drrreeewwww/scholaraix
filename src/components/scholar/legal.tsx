import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { Shell } from "./shell";
export function LegalPage({
  title,
  date,
  toc,
  children,
  draft = false,
}: {
  title: string;
  date: string;
  toc: { id: string; title: string }[];
  children: ReactNode;
  draft?: boolean;
}) {
  return (
    <Shell>
      <div className="site-container">
        <header className="border-b border-border py-10 md:py-12">
          <p className="eyebrow mb-4">Scholar X · Legal</p>
          <h1 className="section-title">{title}</h1>
          <p className="mt-4 text-xs text-muted-foreground">Last updated: {date}</p>
          {draft && (
            <p className="mt-5 border-l-2 border-primary bg-muted px-4 py-3 text-xs leading-6">
              Draft — the information marked “To be confirmed” must be completed before publication.
            </p>
          )}
        </header>
        <div className="legal-layout">
          <aside>
            <nav aria-label="Table of contents" className="md:sticky md:top-28">
              <h2 className="mb-4 text-xs font-semibold">On this page</h2>
              <ol className="space-y-3">
                {toc.map((item) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className="text-xs leading-5 text-muted-foreground hover:text-primary"
                    >
                      {item.title}
                    </a>
                  </li>
                ))}
              </ol>
              <div className="mt-7 border-t border-border pt-5">
                <Link to="/terms" className="block text-xs text-primary">
                  Terms of Service
                </Link>
                <Link to="/privacy" className="mt-3 block text-xs text-primary">
                  Privacy Policy
                </Link>
              </div>
            </nav>
          </aside>
          <article className="legal-content">{children}</article>
        </div>
      </div>
    </Shell>
  );
}
