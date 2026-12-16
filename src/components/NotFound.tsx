import { Link, useRouterState } from "@tanstack/react-router";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";

export function DocsNotFound() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  return (
    <div className="max-w-xl py-8 font-mono">
      <p className="text-xs uppercase tracking-[0.3em] text-primary">error · 404</p>
      <h1 className="mt-3 text-3xl sm:text-4xl font-bold text-foreground">doc page not found</h1>
      <p className="mt-3 break-all text-sm text-muted-foreground">
        $ cat {pathname} → no such documentation entry.
      </p>
      <div className="mt-6 flex flex-wrap gap-3">
        <Link
          to="/docs"
          className="inline-block border border-primary px-4 py-2 text-sm text-primary hover:bg-primary hover:text-primary-foreground transition-colors"
        >
          docs index
        </Link>
        <Link
          to="/"
          className="inline-block border border-border px-4 py-2 text-sm text-foreground hover:border-primary hover:text-primary transition-colors"
        >
          ~/return-home
        </Link>
      </div>
    </div>
  );
}

export function NotFoundPage() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <SiteHeader />
      <main className="flex flex-1 items-center justify-center px-4 py-20 font-mono">
        <div className="max-w-md text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-primary">error · 404</p>
          <h1 className="mt-4 text-4xl sm:text-5xl font-bold text-foreground">route not found</h1>
          <p className="mt-3 break-all text-sm text-muted-foreground">
            $ cd {pathname} → no such directory.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link
              to="/"
              className="inline-block border border-primary px-4 py-2 text-sm text-primary hover:bg-primary hover:text-primary-foreground transition-colors"
            >
              ~/return-home
            </Link>
            <Link
              to="/docs"
              className="inline-block border border-border px-4 py-2 text-sm text-foreground hover:border-primary hover:text-primary transition-colors"
            >
              open docs
            </Link>
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
