import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { TerminalWindow, Prompt } from "@/components/Terminal";
import { DemoShowcase } from "@/components/DemoShowcase";
import { CopyButton } from "@/components/CopyButton";
import { buildPageHead } from "@/lib/seo";
import { GITHUB_REPO_URL, NPM_PACKAGE_URL, OG_IMAGE_URL, SITE_URL } from "@/lib/site";
import { motion } from "motion/react";

export const Route = createFileRoute("/")({
  head: () =>
    buildPageHead({
      title: "ARPCODE — Terminal AI Coding Assistant",
      description:
        "Open-source terminal AI coding assistant with rich TUI, multi-provider support (OpenRouter, Ollama, Groq, Gemini), plan/build modes, and built-in tools. MIT licensed.",
      ogDescription:
        "Plan, build, and refactor code without leaving the terminal. Multi-provider, local-first, MIT.",
      path: "/",
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            name: "ARPCODE",
            softwareVersion: "1.0.1",
            applicationCategory: "DeveloperApplication",
            operatingSystem: "macOS, Linux, Windows",
            url: `${SITE_URL}/`,
            image: OG_IMAGE_URL,
            codeRepository: GITHUB_REPO_URL,
            downloadUrl: NPM_PACKAGE_URL,
            offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
            description: "Open-source terminal AI coding assistant built with React + Ink.",
            license: "https://opensource.org/licenses/MIT",
          }),
        },
      ],
    }),
  component: LandingPage,
});

const providers = [
  {
    name: "OpenRouter",
    tag: "Primary · Free models",
    desc: "Aggregated access across models with free-tier filtering.",
    hash: "openrouter",
  },
  {
    name: "Ollama",
    tag: "Local · Private",
    desc: "100% on-device inference. Your code never leaves the machine.",
    hash: "ollama",
  },
  {
    name: "Groq",
    tag: "Cloud · Ultra-fast",
    desc: "Low-latency inference with a free tier.",
    hash: "groq",
  },
  {
    name: "Gemini",
    tag: "Cloud · Free tier",
    desc: "Google's Gemini models — check Google AI Studio for current free-tier limits.",
    hash: "gemini",
  },
] as const;

const features = [
  {
    k: "01",
    t: "Rich TUI",
    d: "Component-based rendering via React 18 + Ink 5. Overlays, command palette, keyboard-driven navigation.",
    to: "/docs" as const,
  },
  {
    k: "02",
    t: "Plan / Build / Chat",
    d: "Three distinct workflows — free-form chat, structured planning, and step-by-step execution.",
    to: "/docs/commands" as const,
  },
  {
    k: "03",
    t: "6 Built-in Tools",
    d: "read_file, write_file, edit_file, search_files, list_dir, run_command — with path-safety enforcement.",
    to: "/docs/tools" as const,
  },
  {
    k: "04",
    t: "Project Aware",
    d: "/init analyzes your codebase and generates AGENTS.md for context-aware AI responses.",
    to: "/docs/commands" as const,
  },
  {
    k: "05",
    t: "Multi-Provider",
    d: "OpenRouter, Ollama, Groq, Gemini — switch instantly with a fallback chain.",
    to: "/docs/providers" as const,
  },
  {
    k: "06",
    t: "Persistent Sessions",
    d: "Conversations stored locally via lowdb. Multiple sessions, export to Markdown.",
    to: "/docs/faq" as const,
  },
];

const tools = ["read_file", "write_file", "edit_file", "search_files", "list_dir", "run_command"];

const comparisonRows = [
  {
    feature: "Local-first (offline models)",
    arpcode: "Yes — native Ollama integration",
    cloudCli: "Usually cloud-only",
    ideExt: "Depends on extension",
  },
  {
    feature: "Free-tier providers",
    arpcode: "OpenRouter, Ollama, Groq, Gemini",
    cloudCli: "Typically single paid plan",
    ideExt: "Often metered or paid",
  },
  {
    feature: "Open source",
    arpcode: "Yes (MIT license)",
    cloudCli: "Often closed source",
    ideExt: "Mixed",
  },
  {
    feature: "Telemetry",
    arpcode: "None — zero tracking",
    cloudCli: "Usually opt-out or required",
    ideExt: "Varies by vendor",
  },
  {
    feature: "Terminal-native TUI",
    arpcode: "Yes (React + Ink)",
    cloudCli: "Yes",
    ideExt: "No (requires IDE)",
  },
] as const;

const sectionMotion = {
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: "some" as const },
  transition: { duration: 0.45, ease: "easeOut" as const },
};

function LandingPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />

      {/* HERO */}
      <section className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0 bg-grid opacity-60" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 py-10 sm:py-12 lg:py-14 grid gap-8 lg:gap-12 lg:grid-cols-2 lg:items-center">
          <div className="min-w-0">
            <div className="inline-flex items-center gap-2 border border-border bg-card/60 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
              <span className="size-1.5 rounded-full bg-primary animate-pulse" />
              v1.0.1 · MIT · open source
            </div>
            <h1 className="mt-4 font-mono text-3xl sm:text-4xl lg:text-5xl font-bold leading-[1.08] tracking-tight">
              The AI pair programmer
              <br />
              that lives in your <span className="text-primary text-glow">terminal</span>.
            </h1>
            <p className="mt-4 max-w-xl text-base sm:text-lg text-muted-foreground leading-relaxed">
              ARPCODE is an open-source TUI coding assistant. Plan, build, and refactor across
              multiple providers — OpenRouter, Ollama, Groq, Gemini — without alt-tabbing to a
              browser or IDE.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href="#install"
                className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-5 py-2.5 font-mono text-sm font-semibold hover:bg-primary/90 transition-colors"
              >
                $ install <span className="opacity-60">→</span>
              </a>
              <Link
                to="/docs"
                className="inline-flex items-center gap-2 border border-border px-5 py-2.5 font-mono text-sm hover:border-primary hover:text-primary transition-colors"
              >
                read the docs
              </Link>
            </div>

            <div className="mt-7 flex flex-wrap gap-x-6 gap-y-2 font-mono text-xs text-muted-foreground">
              <span>
                <span className="text-primary">✓</span> Node ≥ 20
              </span>
              <span>
                <span className="text-primary">✓</span> macOS · Linux · Windows
              </span>
              <span>
                <span className="text-primary">✓</span> Zero telemetry
              </span>
              <span>
                <span className="text-primary">✓</span> Free forever
              </span>
            </div>
          </div>

          <div className="min-w-0">
            <TerminalWindow title="~/projects/payments — arpcode">
              <Prompt>arpcode</Prompt>
              <div className="mt-2 text-muted-foreground">
                <div>
                  <span className="text-primary">▍</span> ARPCODE{" "}
                  <span className="text-muted-foreground">v1.0.1</span>
                </div>
                <div className="text-[11px]">
                  Provider: openrouter · Model: &lt;model-id&gt; · Mode: PLAN
                </div>
              </div>
              <div className="mt-4">
                <Prompt>refactor src/api/auth.ts to use the new token rotation flow</Prompt>
              </div>
              <div className="mt-3 pl-4 border-l-2 border-accent/60 text-foreground/90">
                <div className="text-accent">▸ PLAN — 4 steps</div>
                <div className="mt-1.5 space-y-1 text-[12.5px]">
                  <div>
                    1. <span className="text-primary">read_file</span> src/api/auth.ts
                  </div>
                  <div>
                    2. <span className="text-primary">search_files</span> refreshToken usages
                  </div>
                  <div>
                    3. <span className="text-primary">edit_file</span> rotate on 401
                  </div>
                  <div>
                    4. <span className="text-primary">run_command</span> npm test -- auth
                  </div>
                </div>
              </div>
              <div className="mt-3">
                <Prompt user="ai">
                  <span className="caret">approve plan? (y/n)</span>
                </Prompt>
              </div>
            </TerminalWindow>
          </div>
        </div>
      </section>

      {/* INSTALL */}
      <section id="install" className="scroll-mt-20 border-b border-border">
        <motion.div {...sectionMotion} className="mx-auto max-w-7xl px-4 sm:px-6 py-12 sm:py-14">
          <div className="grid gap-8 md:grid-cols-3">
            <div className="min-w-0">
              <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary">/install</p>
              <h2 className="mt-2 font-mono text-3xl font-bold">One command. You're in.</h2>
              <p className="mt-3 text-sm text-muted-foreground">
                Install globally via npm, run from any project directory.
              </p>
            </div>
            <div className="min-w-0 md:col-span-2 grid gap-3">
              {[
                { label: "npm", cmd: "npm install -g arp-code" },
                { label: "pnpm", cmd: "pnpm add -g arp-code" },
                { label: "bun", cmd: "bun add -g arp-code" },
                { label: "run", cmd: "arpcode" },
              ].map((row) => (
                <div
                  key={row.label}
                  className="flex min-w-0 items-center gap-3 border border-border bg-card px-4 py-3 font-mono text-sm"
                >
                  <span className="w-12 shrink-0 text-xs uppercase tracking-wider text-muted-foreground">
                    {row.label}
                  </span>
                  <span className="shrink-0 text-accent">$</span>
                  <span className="min-w-0 flex-1 text-foreground truncate">{row.cmd}</span>
                  <CopyButton value={row.cmd} />
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </section>

      {/* FEATURES */}
      <section className="border-b border-border">
        <motion.div {...sectionMotion} className="mx-auto max-w-7xl px-4 sm:px-6 py-14 sm:py-16">
          <div className="flex items-baseline justify-between flex-wrap gap-4">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary">
                /features
              </p>
              <h2 className="mt-2 font-mono text-3xl sm:text-4xl font-bold">
                Built for the keyboard.
              </h2>
            </div>
            <p className="max-w-md text-sm text-muted-foreground">
              No mouse. No Electron. No subscription. A small, fast, transparent CLI you can read
              end-to-end.
            </p>
          </div>
          <div className="mt-10 grid gap-px bg-border md:grid-cols-2 lg:grid-cols-3 border border-border">
            {features.map((f) => (
              <Link
                key={f.k}
                to={f.to}
                className="block bg-background p-6 hover:bg-card transition-colors group"
              >
                <div className="flex items-baseline justify-between font-mono text-xs">
                  <span className="text-primary">[{f.k}]</span>
                  <span className="text-muted-foreground opacity-0 group-hover:opacity-100 transition">
                    →
                  </span>
                </div>
                <h3 className="mt-3 font-mono text-lg font-semibold group-hover:text-primary transition-colors">
                  {f.t}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{f.d}</p>
              </Link>
            ))}
          </div>
        </motion.div>
      </section>

      {/* MODES */}
      <section className="border-b border-border bg-card/30">
        <motion.div
          {...sectionMotion}
          className="mx-auto max-w-7xl px-4 sm:px-6 py-14 sm:py-16 grid gap-10 lg:grid-cols-2"
        >
          <div className="min-w-0">
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary">/modes</p>
            <h2 className="mt-2 font-mono text-3xl sm:text-4xl font-bold">
              Three modes. <span className="text-accent">Tab</span> to switch.
            </h2>
            <p className="mt-4 text-muted-foreground">
              ARPCODE separates exploration from execution. Brainstorm in{" "}
              <strong className="text-foreground">chat</strong>, draft structured steps in{" "}
              <strong className="text-foreground">plan</strong>, then watch the agent execute
              tool-by-tool in <strong className="text-foreground">build</strong>.
            </p>
            <div className="mt-8 space-y-4">
              {[
                {
                  k: "CHAT",
                  c: "text-magenta",
                  d: "Free-form conversation. Ask questions, paste errors, sketch ideas.",
                },
                {
                  k: "PLAN",
                  c: "text-accent",
                  d: "AI proposes a numbered implementation plan. Approve, modify, or reject before execution.",
                },
                {
                  k: "BUILD",
                  c: "text-primary",
                  d: "Steps execute sequentially. Pause, resume, skip, or retry — full visibility into every tool call.",
                },
              ].map((m) => (
                <div
                  key={m.k}
                  className="flex gap-4 border-l-2 border-border pl-4 hover:border-primary transition-colors"
                >
                  <span className={`shrink-0 font-mono text-sm font-bold tracking-widest ${m.c}`}>
                    {m.k}
                  </span>
                  <p className="text-sm text-muted-foreground">{m.d}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="min-w-0">
            <TerminalWindow title="mode: build">
              <div className="text-muted-foreground text-[11px]">step 2 of 4 — running</div>
              <div className="mt-2">
                <span className="text-primary">▸</span>{" "}
                <span className="text-accent">search_files</span>{" "}
                <span className="text-muted-foreground">{`{ "pattern": "refreshToken", "cwd": "src/" }`}</span>
              </div>
              <div className="mt-1 pl-5 text-foreground/80 text-[12px]">
                <div>src/api/auth.ts:42 → const refreshToken = …</div>
                <div>src/api/client.ts:118 → if (err.status === 401) refreshToken()</div>
                <div>src/hooks/useSession.ts:9 → refreshToken()</div>
              </div>
              <div className="mt-3">
                <span className="text-primary">▸</span>{" "}
                <span className="text-accent">edit_file</span>{" "}
                <span className="text-muted-foreground">src/api/auth.ts</span>
              </div>
              <div className="mt-1 pl-5 text-[12px]">
                <div className="text-destructive">
                  - if (token.expired) throw new Error('expired')
                </div>
                <div className="text-primary">+ if (token.expired) return rotateToken()</div>
              </div>
              <div className="mt-3 text-muted-foreground text-[11px]">
                <span className="text-primary">✓</span> 1 file changed · 3 insertions(+) · 1
                deletion(-)
              </div>
              <div className="mt-3">
                <Prompt user="build">
                  <span className="caret">continue to step 3?</span>
                </Prompt>
              </div>
            </TerminalWindow>
          </div>
        </motion.div>
      </section>

      {/* PROVIDERS */}
      <section className="border-b border-border">
        <motion.div {...sectionMotion} className="mx-auto max-w-7xl px-4 sm:px-6 py-14 sm:py-16">
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary">/providers</p>
          <h2 className="mt-2 font-mono text-3xl sm:text-4xl font-bold">Bring your own model.</h2>
          <p className="mt-3 max-w-2xl text-muted-foreground">
            Four providers ship in v1.0. Configure one or all — ARPCODE handles failover
            automatically.
          </p>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {providers.map((p) => (
              <Link
                key={p.name}
                to="/docs/providers"
                hash={p.hash}
                className="block border border-border bg-card p-5 hover:border-primary transition-colors"
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-mono text-lg font-bold">{p.name}</h3>
                  <span className="text-primary text-xs">●</span>
                </div>
                <p className="mt-1 font-mono text-[11px] uppercase tracking-wider text-accent">
                  {p.tag}
                </p>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{p.desc}</p>
              </Link>
            ))}
          </div>
        </motion.div>
      </section>

      {/* TOOLS */}
      <section className="border-b border-border bg-card/30">
        <motion.div
          {...sectionMotion}
          className="mx-auto max-w-7xl px-4 sm:px-6 py-14 sm:py-16 grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:items-center"
        >
          <div className="min-w-0">
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary">/tools</p>
            <h2 className="mt-2 font-mono text-3xl sm:text-4xl font-bold">
              Six tools.
              <br />
              Path-restricted files.
            </h2>
            <p className="mt-4 text-muted-foreground">
              File tools (<code className="text-foreground">read_file</code>,{" "}
              <code className="text-foreground">write_file</code>,{" "}
              <code className="text-foreground">edit_file</code>,{" "}
              <code className="text-foreground">search_files</code>,{" "}
              <code className="text-foreground">list_dir</code>) are path-restricted to your project
              root. <code className="text-foreground">run_command</code> is confirmation-gated and
              executes with your user shell&apos;s access. Reads cap at 50KB and tool output
              truncates at 10K chars.
            </p>
          </div>
          <div className="min-w-0 grid gap-2 sm:grid-cols-2">
            {tools.map((t, i) => (
              <Link
                key={t}
                to="/docs/tools"
                hash={t}
                className="flex min-w-0 items-center gap-3 border border-border bg-background px-4 py-3 font-mono text-sm hover:border-primary transition-colors"
              >
                <span className="shrink-0 text-primary text-xs">
                  [{String(i + 1).padStart(2, "0")}]
                </span>
                <span className="min-w-0 truncate text-foreground">{t}</span>
                <span className="ml-auto shrink-0 text-[11px] text-muted-foreground">
                  {t.startsWith("run") ? "confirm-gated" : "path-scoped"}
                </span>
              </Link>
            ))}
          </div>
        </motion.div>
      </section>

      {/* DEMO & COMPARISON */}
      <section id="demo" className="scroll-mt-20 border-b border-border">
        <motion.div
          {...sectionMotion}
          className="mx-auto max-w-7xl px-4 sm:px-6 py-14 sm:py-16 space-y-14"
        >
          <div className="grid gap-10 lg:grid-cols-[1fr_1.35fr] lg:items-center">
            <div className="min-w-0">
              <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary">/demo</p>
              <h2 className="mt-2 font-mono text-3xl sm:text-4xl font-bold">
                See the workflow end to end.
              </h2>
              <p className="mt-4 text-muted-foreground">
                Step through <code className="text-foreground">/init</code> indexing,{" "}
                <strong className="text-foreground">PLAN</strong> review, and confirmation-gated{" "}
                <strong className="text-foreground">BUILD</strong> execution — or attach an
                asciinema <code className="text-foreground">.cast</code> or{" "}
                <code className="text-foreground">.gif</code> recording directly to{" "}
                <code className="text-foreground">DemoShowcase</code>.
              </p>
            </div>
            <DemoShowcase />
          </div>

          <div className="min-w-0">
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary">/compare</p>
            <h2 className="mt-2 font-mono text-2xl sm:text-3xl font-bold">How ARPCODE compares.</h2>
            <div className="mt-6 overflow-x-auto border border-border">
              <table className="w-full text-left text-sm">
                <thead className="bg-card font-mono text-xs uppercase tracking-wider text-muted-foreground">
                  <tr>
                    <th scope="col" className="px-4 py-3 border-b border-border">
                      Capability
                    </th>
                    <th scope="col" className="px-4 py-3 border-b border-border text-primary">
                      ARPCODE
                    </th>
                    <th scope="col" className="px-4 py-3 border-b border-border">
                      Cloud-only CLI tools
                    </th>
                    <th scope="col" className="px-4 py-3 border-b border-border">
                      IDE AI extensions
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {comparisonRows.map((row) => (
                    <tr key={row.feature} className="border-b border-border last:border-0">
                      <th
                        scope="row"
                        className="px-4 py-3 font-mono text-xs font-semibold text-foreground"
                      >
                        {row.feature}
                      </th>
                      <td className="px-4 py-3 text-foreground">{row.arpcode}</td>
                      <td className="px-4 py-3 text-muted-foreground">{row.cloudCli}</td>
                      <td className="px-4 py-3 text-muted-foreground">{row.ideExt}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </motion.div>
      </section>

      {/* CTA */}
      <section className="border-b border-border">
        <motion.div
          {...sectionMotion}
          className="mx-auto max-w-4xl px-4 sm:px-6 py-16 sm:py-20 text-center"
        >
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-primary">$ start</p>
          <h2 className="mt-3 font-mono text-4xl sm:text-5xl font-bold">Stay in the terminal.</h2>
          <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
            Install ARPCODE in under 10 seconds. Free, MIT, no signup, no credit card, no telemetry.
          </p>
          <div className="mt-8 inline-flex max-w-full items-center gap-3 border border-primary bg-card px-4 sm:px-5 py-3 font-mono text-sm sm:text-base">
            <span className="shrink-0 text-accent">$</span>
            <span className="min-w-0 truncate">npm install -g arp-code</span>
            <CopyButton value="npm install -g arp-code" className="ml-1 sm:ml-2" />
          </div>
          <div className="mt-6">
            <Link to="/docs" className="font-mono text-sm text-muted-foreground hover:text-primary">
              or read the docs first →
            </Link>
          </div>
        </motion.div>
      </section>

      <SiteFooter />
    </div>
  );
}
