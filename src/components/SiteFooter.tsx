import { Link } from "@tanstack/react-router";
import { GITHUB_REPO_URL, NPM_PACKAGE_URL } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-10 font-mono text-xs">
        <div className="grid gap-8 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 text-sm font-semibold">
              <img
                src="/logo.svg"
                alt=""
                aria-hidden="true"
                width={20}
                height={20}
                className="size-5 shrink-0"
              />
              <span>
                arp<span className="text-primary">code</span>
              </span>
            </div>
            <p className="mt-3 max-w-sm text-muted-foreground leading-relaxed">
              Open-source terminal AI coding assistant. React + Ink. MIT licensed. Built for
              developers who never leave the shell.
            </p>
          </div>
          <div>
            <div className="text-foreground mb-2">docs</div>
            <ul className="space-y-0.5 text-muted-foreground">
              <li>
                <Link
                  to="/docs/install"
                  className="inline-block py-1 hover:text-primary transition-colors"
                >
                  install
                </Link>
              </li>
              <li>
                <Link
                  to="/docs/providers"
                  className="inline-block py-1 hover:text-primary transition-colors"
                >
                  providers
                </Link>
              </li>
              <li>
                <Link
                  to="/docs/commands"
                  className="inline-block py-1 hover:text-primary transition-colors"
                >
                  commands
                </Link>
              </li>
              <li>
                <Link
                  to="/docs/tools"
                  className="inline-block py-1 hover:text-primary transition-colors"
                >
                  tools
                </Link>
              </li>
              <li>
                <Link
                  to="/docs/config"
                  className="inline-block py-1 hover:text-primary transition-colors"
                >
                  config
                </Link>
              </li>
              <li>
                <Link
                  to="/docs/security"
                  className="inline-block py-1 hover:text-primary transition-colors"
                >
                  security
                </Link>
              </li>
              <li>
                <Link
                  to="/docs/faq"
                  className="inline-block py-1 hover:text-primary transition-colors"
                >
                  faq
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <div className="text-foreground mb-2">project</div>
            <ul className="space-y-0.5 text-muted-foreground">
              <li>
                <a
                  href={GITHUB_REPO_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block py-1 hover:text-primary transition-colors"
                >
                  GitHub
                </a>
              </li>
              <li>
                <a
                  href={NPM_PACKAGE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block py-1 hover:text-primary transition-colors"
                >
                  npm
                </a>
              </li>
              <li>
                <Link
                  to="/docs/changelog"
                  className="inline-block py-1 hover:text-primary transition-colors"
                >
                  Changelog
                </Link>
              </li>
              <li>
                <a
                  href="https://opensource.org/licenses/MIT"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block py-1 hover:text-primary transition-colors"
                >
                  License (MIT)
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-10 flex flex-col gap-2 border-t border-border pt-6 text-muted-foreground sm:flex-row sm:justify-between">
          <div>© 2026 ARPCODE — MIT.</div>
          <div>$ uptime: shipping since v1.0.1</div>
        </div>
      </div>
    </footer>
  );
}
