import { createFileRoute, Link } from "@tanstack/react-router";
import { DocPage, H2, H3, P, Code, CodeBlock, Callout } from "@/components/Doc";
import { buildPageHead } from "@/lib/seo";

export const Route = createFileRoute("/docs/security")({
  head: () =>
    buildPageHead({
      title: "Security — ARPCODE Docs",
      description:
        "ARPCODE v1.0.1 verified security model: path-restricted file tools, confirmation prompts, tool caps, zero telemetry, and credential hardening planned for v1.1.0.",
      path: "/docs/security",
    }),
  component: SecurityPage,
});

function SecurityPage() {
  return (
    <DocPage
      eyebrow="docs / security"
      title="Security Model (v1.0.1)"
      lead="What ARPCODE v1.0.1 enforces today — path-restricted file tools, confirmation prompts, tool caps, and zero telemetry — plus credential hardening planned for v1.1.0."
    >
      <H2 id="confirmations">Confirmation prompts</H2>
      <P>
        By default, <Code>confirmDestructive</Code> is <Code>true</Code> in{" "}
        <Code>~/.arp-code/config.json</Code>. Before modifying files or executing shell commands,
        ARPCODE pauses and requires explicit confirmation:
      </P>
      <ul className="list-disc pl-6 text-muted-foreground space-y-1.5">
        <li>
          <Code>write_file</Code> and <Code>edit_file</Code> prompt for confirmation before writing
          changes to disk.
        </li>
        <li>
          <Code>run_command</Code> prompts for confirmation before spawning a shell command.
        </li>
      </ul>
      <Callout kind="warn">
        Setting <Code>confirmDestructive: false</Code> disables write and shell prompts. Only
        disable confirmations inside disposable sandboxes or automated CI containers.
      </Callout>

      <H2 id="tool-boundaries">File restrictions vs shell permissions</H2>
      <H3>Path-restricted file tools</H3>
      <P>
        The five file and search tools (<Code>read_file</Code>, <Code>write_file</Code>,{" "}
        <Code>edit_file</Code>, <Code>search_files</Code>, <Code>list_dir</Code>) enforce
        project-root path restrictions and symlink checks, rejecting paths that resolve outside the
        current project root.
      </P>
      <H3>User-scoped shell commands &amp; limits</H3>
      <P>
        <Code>run_command</Code> is <strong>not OS-sandboxed</strong>. Once confirmed, commands run
        with your user shell&apos;s permissions and can access anything your shell can. Across
        tools, file reads are capped at <strong className="text-foreground">50&nbsp;KB</strong>,
        tool output is truncated at <strong className="text-foreground">10K chars</strong>, and{" "}
        <Code>run_command</Code> enforces a <strong className="text-foreground">30&nbsp;s</strong>{" "}
        default timeout (<strong className="text-foreground">120&nbsp;s</strong> max).
      </P>

      <H2 id="telemetry">Telemetry &amp; outbound traffic</H2>
      <P>
        ARPCODE v1.0.1 has <strong className="text-foreground">zero telemetry</strong> (no
        analytics, crash reporting, or usage tracking) and{" "}
        <strong className="text-foreground">no built-in HTTP network tool</strong>. Outbound
        requests go only to your configured LLM provider, or stay local when using{" "}
        <Link
          to="/docs/providers"
          hash="ollama"
          className="text-primary underline decoration-primary/60 underline-offset-4 hover:decoration-primary"
        >
          Ollama
        </Link>
        .
      </P>

      <H2 id="api-keys">API key storage (v1.0.1 &amp; planned for v1.1.0)</H2>
      <P>
        In v1.0.1, provider API keys configured during onboarding or via <Code>/connect</Code> are
        stored in <Code>~/.arp-code/config.json</Code>.
      </P>
      <Callout>
        The following credential-security features are <strong>planned for v1.1.0</strong> and are
        not shipped in v1.0.1:
        <ul className="mt-2 list-disc pl-5 space-y-1 text-muted-foreground">
          <li>
            Reading API keys from environment variables (<Code>OPENROUTER_API_KEY</Code>,{" "}
            <Code>GROQ_API_KEY</Code>, <Code>GEMINI_API_KEY</Code>, <Code>OLLAMA_HOST</Code>) ahead
            of <Code>config.json</Code> without persisting them to disk —{" "}
            <strong className="text-foreground">planned for v1.1.0</strong>.
          </li>
          <li>
            Enforced <Code>0600</Code> file permissions on Unix (and owner-only ACL on Windows) when
            writing <Code>~/.arp-code/config.json</Code> —{" "}
            <strong className="text-foreground">planned for v1.1.0</strong>.
          </li>
          <li>
            Optional OS keychain storage (macOS Keychain, Windows Credential Manager, Linux{" "}
            <Code>libsecret</Code>) —{" "}
            <strong className="text-foreground">planned for v1.1.0</strong>.
          </li>
        </ul>
      </Callout>

      <H2 id="best-practices">Best practices</H2>
      <ul className="list-disc pl-6 text-muted-foreground space-y-1.5">
        <li>
          Keep <Code>confirmDestructive: true</Code> and review every <Code>run_command</Code>{" "}
          prompt carefully before approving.
        </li>
        <li>
          Run ARPCODE inside a git-tracked directory so you can inspect and revert file edits
          anytime:
        </li>
      </ul>
      <CodeBlock lang="bash">{`git status
git diff
git checkout -- <file>`}</CodeBlock>
      <ul className="list-disc pl-6 text-muted-foreground space-y-1.5">
        <li>
          Restrict access to <Code>~/.arp-code/config.json</Code> on shared systems, and rotate API
          keys if the file is ever exposed.
        </li>
        <li>Use Ollama for proprietary or offline codebases that must not leave your machine.</li>
      </ul>
    </DocPage>
  );
}
