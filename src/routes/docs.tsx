import { createFileRoute, Link, Outlet, useRouterState } from "@tanstack/react-router";
import { ChevronDown, ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { DocsNotFound } from "@/components/NotFound";
import { buildPageHead } from "@/lib/seo";

export const Route = createFileRoute("/docs")({
  head: () =>
    buildPageHead({
      title: "Docs — ARPCODE",
      description:
        "ARPCODE documentation: install, providers, slash commands, built-in tools, configuration, and FAQ.",
      ogTitle: "ARPCODE Documentation",
      ogDescription: "Install, providers, commands, tools, config, and FAQ.",
      path: "/docs",
      includeCanonical: false,
    }),
  notFoundComponent: DocsNotFound,
  component: DocsLayout,
});

interface DocNavItem {
  to:
    | "/docs"
    | "/docs/install"
    | "/docs/providers"
    | "/docs/commands"
    | "/docs/tools"
    | "/docs/config"
    | "/docs/security"
    | "/docs/faq"
    | "/docs/changelog";
  label: string;
  exact?: boolean;
}

const sections: { label: string; items: DocNavItem[] }[] = [
  {
    label: "Getting Started",
    items: [
      { to: "/docs", label: "Introduction", exact: true },
      { to: "/docs/install", label: "Install" },
    ],
  },
  {
    label: "Reference",
    items: [
      { to: "/docs/providers", label: "Providers" },
      { to: "/docs/commands", label: "Slash Commands" },
      { to: "/docs/tools", label: "Tools" },
      { to: "/docs/config", label: "Configuration" },
      { to: "/docs/security", label: "Security" },
    ],
  },
  {
    label: "Help",
    items: [
      { to: "/docs/faq", label: "FAQ" },
      { to: "/docs/changelog", label: "Changelog" },
    ],
  },
];

const orderedItems = sections.flatMap((s) => s.items);

function DocsLayout() {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const rawPathname = useRouterState({ select: (s) => s.location.pathname });
  const pathname = rawPathname !== "/" ? rawPathname.replace(/\/+$/, "") : rawPathname;

  const currentIndex = orderedItems.findIndex((it) =>
    it.exact ? pathname === it.to : pathname === it.to || pathname.startsWith(`${it.to}/`),
  );
  const currentItem = currentIndex >= 0 ? orderedItems[currentIndex] : null;
  const prevItem = currentIndex > 0 ? orderedItems[currentIndex - 1] : null;
  const nextItem =
    currentIndex >= 0 && currentIndex < orderedItems.length - 1
      ? orderedItems[currentIndex + 1]
      : null;

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <SiteHeader />
      <div className="mx-auto w-full max-w-7xl flex-1 px-4 sm:px-6 py-8 lg:py-10 grid gap-8 lg:gap-10 lg:grid-cols-[220px_1fr]">
        <aside className="min-w-0 lg:sticky lg:top-20 lg:self-start">
          <div className="lg:hidden">
            <button
              type="button"
              onClick={() => setMobileNavOpen((open) => !open)}
              aria-expanded={mobileNavOpen}
              aria-controls="docs-sidebar-nav"
              className="flex w-full items-center justify-between border border-border bg-card px-3 py-2 font-mono text-xs text-foreground hover:border-primary transition-colors cursor-pointer"
            >
              <span>
                <span className="text-primary">docs/</span> {currentItem?.label ?? "menu"}
              </span>
              <ChevronDown
                className={`size-4 text-muted-foreground transition-transform ${mobileNavOpen ? "rotate-180" : ""}`}
              />
            </button>
          </div>
          <nav
            id="docs-sidebar-nav"
            aria-label="Documentation"
            className={`${mobileNavOpen ? "mt-3 block border border-border bg-card/50 p-4" : "hidden"} lg:block font-mono text-sm space-y-6`}
          >
            {sections.map((s) => (
              <div key={s.label}>
                <div className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground mb-2">
                  {s.label}
                </div>
                <ul className="space-y-1">
                  {s.items.map((it) => (
                    <li key={it.to}>
                      <Link
                        to={it.to}
                        activeOptions={it.exact ? { exact: true } : undefined}
                        onClick={() => setMobileNavOpen(false)}
                        className="block border-l-2 px-3 py-1 transition-colors"
                        inactiveProps={{
                          className:
                            "border-transparent text-muted-foreground hover:text-foreground hover:border-border",
                        }}
                        activeProps={{
                          className: "border-primary text-primary bg-card",
                        }}
                      >
                        {it.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </aside>
        <main className="min-w-0">
          <Outlet />
          {(prevItem || nextItem) && (
            <nav
              aria-label="Documentation pagination"
              className="mt-14 max-w-3xl grid gap-3 border-t border-border pt-6 font-mono text-xs sm:grid-cols-2"
            >
              {prevItem ? (
                <Link
                  to={prevItem.to}
                  className="flex items-center gap-2 border border-border bg-card/40 px-4 py-3 text-muted-foreground hover:border-primary hover:text-foreground transition-colors"
                >
                  <ChevronLeft className="size-4 shrink-0 text-primary" />
                  <span className="min-w-0">
                    <span className="block text-[10px] uppercase tracking-wider text-muted-foreground">
                      Previous
                    </span>
                    <span className="block truncate text-sm text-foreground">{prevItem.label}</span>
                  </span>
                </Link>
              ) : (
                <div className="hidden sm:block" />
              )}
              {nextItem && (
                <Link
                  to={nextItem.to}
                  className="flex items-center justify-end gap-2 border border-border bg-card/40 px-4 py-3 text-right text-muted-foreground hover:border-primary hover:text-foreground transition-colors"
                >
                  <span className="min-w-0">
                    <span className="block text-[10px] uppercase tracking-wider text-muted-foreground">
                      Next
                    </span>
                    <span className="block truncate text-sm text-foreground">{nextItem.label}</span>
                  </span>
                  <ChevronRight className="size-4 shrink-0 text-primary" />
                </Link>
              )}
            </nav>
          )}
        </main>
      </div>
      <SiteFooter />
    </div>
  );
}
