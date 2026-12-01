import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useState, type ReactNode } from "react";
import { Button } from "@/components/ui/button";

export function Wordmark() {
  return (
    <span className="wordmark">
      <svg viewBox="0 0 32 32" className="brand-symbol" fill="none" aria-hidden="true">
        <path
          d="M5 4h7l7 10-5 7L5 4Zm15 0h7L10 28H3L20 4Zm0 17 5-7 7 14h-8l-4-7Z"
          fill="currentColor"
        />
      </svg>
      Scholar X<span className="sr-only">home</span>
    </span>
  );
}
export function Shell({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <header className="site-header">
        <div className="site-container flex h-full items-center justify-between gap-6">
          <Link to="/" aria-label="Scholar X home">
            <Wordmark />
          </Link>
          <nav aria-label="Main navigation" className="hidden items-center gap-8 md:flex">
            <Link to="/" className="nav-link">
              Home
            </Link>
            <Link to="/features" className="nav-link">
              Features
            </Link>
            <Link to="/pricing" className="nav-link">
              Pricing
            </Link>
            <Link to="/faq" className="nav-link">
              FAQ
            </Link>
          </nav>
          <div className="hidden items-center gap-6 md:flex">
            <Link to="/login" className="nav-link text-foreground">
              Log in
            </Link>
            <Button asChild>
              <Link to="/signup">
                Get Started <ArrowUpRight />
              </Link>
            </Button>
          </div>
          <div className="flex items-center gap-2 md:hidden">
            <Button asChild size="sm">
              <Link to="/signup">Get Started</Link>
            </Button>
            <Button
              variant="ghost"
              size="icon"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen(!open)}
            >
              {open ? <X /> : <Menu />}
            </Button>
          </div>
        </div>
        {open && (
          <nav
            aria-label="Mobile navigation"
            className="border-b border-border bg-background px-5 py-4 md:hidden"
          >
            <div className="flex flex-col gap-5">
              <Link onClick={() => setOpen(false)} to="/" className="nav-link">
                Home
              </Link>
              <Link onClick={() => setOpen(false)} to="/features" className="nav-link">
                Features
              </Link>
              <Link onClick={() => setOpen(false)} to="/pricing" className="nav-link">
                Pricing
              </Link>
              <Link onClick={() => setOpen(false)} to="/faq" className="nav-link">
                FAQ
              </Link>
              <Link onClick={() => setOpen(false)} to="/login" className="nav-link">
                Log in
              </Link>
            </div>
          </nav>
        )}
      </header>
      <main>{children}</main>
      <footer className="border-t border-border">
        <div className="site-container py-11">
          <div className="flex flex-col justify-between gap-8 md:flex-row">
            <div>
              <Link to="/" aria-label="Scholar X home">
                <Wordmark />
              </Link>
              <p className="mt-3 text-xs text-muted-foreground">
                A simpler way to manage your homework.
              </p>
            </div>
            <nav
              aria-label="Footer navigation"
              className="flex flex-wrap gap-x-6 gap-y-4 md:items-start"
            >
              <Link className="footer-link" to="/features">
                Features
              </Link>
              <Link className="footer-link" to="/pricing">
                Pricing
              </Link>
              <Link className="footer-link" to="/faq">
                FAQ
              </Link>
              <Link className="footer-link" to="/terms">
                Terms of Service
              </Link>
              <Link className="footer-link" to="/privacy">
                Privacy Policy
              </Link>
              <Link className="footer-link" to="/contact">
                Contact
              </Link>
            </nav>
          </div>
          <div className="mt-9 flex flex-col justify-between gap-3 border-t border-border pt-5 text-[10px] leading-relaxed text-muted-foreground md:flex-row">
            <p>© 2026 Scholar X. All rights reserved.</p>
            <p>Independent service. Not affiliated with Sparx or Seneca.</p>
          </div>
        </div>
      </footer>
    </>
  );
}
