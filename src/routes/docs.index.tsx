import { createFileRoute, Link } from "@tanstack/react-router";
import { DocPage, H2, P, Code, CodeBlock } from "@/components/Doc";
import { buildPageHead } from "@/lib/seo";
import { GITHUB_REPO_URL } from "@/lib/site";

export const Route = createFileRoute("/docs/")({
  head: () =>
    buildPageHead({
      title: "Introduction — ARPCODE Docs",
      description: "What ARPCODE is, what it isn't, and how to get started in 60 seconds.",
      path: "/docs",
    }),
  component: DocsIndex,
});

const nextLinks = [
  ["/docs/install", "Install", "Install via npm, pnpm, or bun and run your first session."],
  ["/docs/providers", "Providers", "Configure OpenRouter, Ollama, Groq, or Gemini."],
  ["/docs/commands", "Slash Commands", "Every command available in the prompt."],
  ["/docs/tools", "Tools", "The six built-in tools and their safety rules."],
  ["/docs/config", "Configuration", "Schema reference for ~/.arp-code/config.json."],
  ["/docs/security", "Security", "API key storage, confirmations, and tool boundaries."],
  ["/docs/changelog", "Changelog", "Release notes and upcoming roadmap."],
] as const;

function DocsIndex() {
  return (
    <DocPage
      eyebrow="docs / intro"
      title="Welcome to ARPCODE"
      lead="ARPCODE is an open-source terminal AI coding assistant built with React 18 + Ink 5. It runs entirely in your shell — no IDE, no browser, no Electron."
    >
      <P>
        These docs cover installation, configuring providers, the slash-command reference, the
        built-in tool system, and the configuration schema. If you're new, start with{" "}
        <Link
          to="/docs/install"
          className="text-primary underline decoration-primary/60 underline-offset-4 hover:decoration-primary"
        >
          Install
        </Link>
        .
      </P>

      <H2 id="what-arpcode-is">What ARPCODE is</H2>
      <P>
        A small, fast, MIT-licensed CLI that talks to LLMs over a pluggable provider interface
        (OpenRouter, Ollama, Groq, Gemini). It can read your code, propose plans, execute tools, and
        persist conversations — all from the terminal.
      </P>

      <H2 id="tour">60-second tour</H2>
      <CodeBlock lang="bash">{`# 1. Install
npm install -g arp-code

# 2. Launch in any project
cd ~/projects/myapp && arpcode

# 3. Analyze the project (generates AGENTS.md)
/init

# 4. Switch modes with Tab — CHAT · PLAN · BUILD
# 5. Ask away.`}</CodeBlock>

      <H2 id="next">Where to go next</H2>
      <ul className="space-y-1.5 list-none pl-0">
        {nextLinks.map(([href, t, d]) => (
          <li key={href} className="border-l-2 border-border hover:border-primary pl-4 py-1">
            <Link to={href} className="font-mono text-primary">
              {t}
            </Link>
            <span className="text-muted-foreground"> — {d}</span>
          </li>
        ))}
      </ul>

      <H2 id="help">Need help?</H2>
      <P>
        File issues on{" "}
        <a
          href={GITHUB_REPO_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="text-primary underline decoration-primary/60 underline-offset-4 hover:decoration-primary"
        >
          GitHub
        </a>{" "}
        or read the source — it's all in <Code>src/</Code>.
      </P>
    </DocPage>
  );
}
