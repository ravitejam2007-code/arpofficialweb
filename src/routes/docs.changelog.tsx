import { createFileRoute, Link } from "@tanstack/react-router";
import { DocPage, H2, P, Code, Callout } from "@/components/Doc";
import { buildPageHead } from "@/lib/seo";

export const Route = createFileRoute("/docs/changelog")({
  head: () =>
    buildPageHead({
      title: "Changelog — ARPCODE Docs",
      description:
        "ARPCODE release history and roadmap: v1.0.1, v1.0.0, and upcoming v1.1 and v1.2 milestones.",
      path: "/docs/changelog",
    }),
  component: ChangelogPage,
});

function ChangelogPage() {
  return (
    <DocPage
      eyebrow="docs / changelog"
      title="Changelog & Roadmap"
      lead="Release notes for ARPCODE and upcoming milestones."
    >
      <H2 id="v1.0.1">v1.0.1 (Current)</H2>
      <ul className="list-disc pl-6 text-muted-foreground space-y-1.5">
        <li>
          Polished onboarding flow and <Code>/connect</Code> key handling across OpenRouter, Ollama,
          Groq, and Gemini.
        </li>
        <li>
          Hardened path-traversal and symlink checks across <Code>read_file</Code>,{" "}
          <Code>write_file</Code>, <Code>edit_file</Code>, <Code>search_files</Code>, and{" "}
          <Code>list_dir</Code>.
        </li>
        <li>
          Improved session persistence via <Code>lowdb</Code> and Markdown conversation export via{" "}
          <Code>/export</Code>.
        </li>
      </ul>

      <H2 id="v1.0.0">v1.0.0</H2>
      <ul className="list-disc pl-6 text-muted-foreground space-y-1.5">
        <li>Initial public release built on React 18 + Ink 5.</li>
        <li>
          Three interactive modes (<Code>CHAT</Code>, <Code>PLAN</Code>, <Code>BUILD</Code>) with{" "}
          <Code>Tab</Code> switching.
        </li>
        <li>
          Six built-in tools (path-restricted file ops and confirmation-gated shell) and{" "}
          <Code>/init</Code> codebase analysis generating <Code>AGENTS.md</Code>.
        </li>
        <li>Automatic provider fallback chain across OpenRouter, Ollama, Groq, and Gemini.</li>
      </ul>

      <H2 id="roadmap">Upcoming Roadmap</H2>
      <P>Planned features tracked in the documentation:</P>
      <ul className="list-disc pl-6 text-muted-foreground space-y-1.5">
        <li>
          <strong className="text-foreground">v1.1</strong> — Git checkpoint commands{" "}
          <Code>/undo</Code>, <Code>/redo</Code>, <Code>/diff</Code>, and <Code>/mcps</Code> server
          management (see{" "}
          <Link
            to="/docs/commands"
            className="text-primary underline decoration-primary/60 underline-offset-4 hover:decoration-primary"
          >
            Slash Commands
          </Link>
          ).
        </li>
        <li>
          <strong className="text-foreground">v1.2</strong> — Native OS keychain integration for
          macOS Keychain, Windows Credential Manager, and Linux <Code>libsecret</Code>.
        </li>
      </ul>

      <Callout>
        Upgrade anytime with <Code>npm install -g arp-code@latest</Code>.
      </Callout>
    </DocPage>
  );
}
