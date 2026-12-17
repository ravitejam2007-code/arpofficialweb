import { Link } from "@tanstack/react-router";
import { GITHUB_REPO_URL, NPM_PACKAGE_URL } from "@/lib/site";

const navLinkBase = "px-2 sm:px-3 py-1.5 whitespace-nowrap transition-colors";
const navLinkInactive = "text-muted-foreground hover:text-foreground";
const navLinkActive = "text-primary";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-2 px-4 sm:px-6">
        <Link
          to="/"
          className="flex shrink-0 items-center gap-2 font-mono text-sm font-semibold tracking-tight whitespace-nowrap"
        >
          <img
            src="/logo.svg"
            alt=""
            aria-hidden="true"
            width={24}
            height={24}
            className="size-6 shrink-0"
          />
          <span>
            arp<span className="text-primary">code</span>
          </span>
          <span className="hidden sm:inline text-xs text-muted-foreground">v1.0.1</span>
        </Link>
        <nav
          aria-label="Main navigation"
          className="flex items-center gap-0.5 sm:gap-1 font-mono text-xs"
        >
          <Link
            to="/"
            className={navLinkBase}
            activeOptions={{ exact: true }}
            inactiveProps={{ className: navLinkInactive }}
            activeProps={{ className: navLinkActive }}
          >
            ~/
          </Link>
          <Link
            to="/docs"
            className={navLinkBase}
            inactiveProps={{ className: navLinkInactive }}
            activeProps={{ className: navLinkActive }}
          >
            docs
          </Link>
          <a
            href={GITHUB_REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={`${navLinkBase} ${navLinkInactive}`}
          >
            github
          </a>
          <Link
            to="/docs/install"
            className="sm:hidden ml-1 border border-primary px-2.5 py-1.5 text-primary hover:bg-primary hover:text-primary-foreground transition-colors whitespace-nowrap shrink-0"
          >
            install
          </Link>
          <a
            href={NPM_PACKAGE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex ml-1 border border-primary px-3 py-1.5 text-primary hover:bg-primary hover:text-primary-foreground transition-colors whitespace-nowrap shrink-0"
          >
            npm i -g arp-code
          </a>
        </nav>
      </div>
    </header>
  );
}
