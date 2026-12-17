import { createFileRoute, Link } from "@tanstack/react-router";
import { DocPage, H2, H3, P, Code, CodeBlock, Callout } from "@/components/Doc";
import { buildPageHead } from "@/lib/seo";

export const Route = createFileRoute("/docs/security")({
  head: () =>
    buildPageHead({
      title: "Security — ARPCODE Docs",
      description:
        "ARPCODE v1.0.1 security model: API key storage, file permissions, confirmation prompts, tool boundaries, and best practices.",
      path: "/docs/security",
    }),
  component: SecurityPage,
});

function SecurityPage() {
  return (
    <DocPage
      eyebrow="docs / security"
      title="Security Model (v1.0.1)"
      lead="How ARPCODE v1.0.1 stores API keys, restricts file tools, gates destructive operations, and what to keep in mind when running shell commands."
    >
      <H2 id="api-keys">API key storage</H2>
      <P>In v1.0.1, ARPCODE resolves provider credentials in this order:</P>
      <ol className="list-decimal pl-6 text-muted-foreground space-y-1.5">
        <li>
          <strong className="text-foreground">Environment variables first</strong> —{" "}
          <Code>OPENROUTER_API_KEY</Code>, <Code>GROQ_API_KEY</Code>, <Code>GEMINI_API_KEY</Code>,
          and <Code>OLLAMA_HOST</Code> override disk config at startup and are{" "}
          <strong>never written to disk</strong>.
        </li>
        <li>
          <strong className="text-foreground">Local config file fallback</strong> — Keys configured
          via onboarding or <Code>/connect</Code> are stored in <Code>~/.arp-code/config.json</Code>{" "}
          with file mode <Code>0600</Code> (owner read/write only on Unix) and an equivalent
          owner-only ACL on Windows.
        </li>
      </ol>
      <Callout>
        OS keychain storage (macOS Keychain, Windows Credential Manager, Linux{" "}
        <Code>libsecret</Code>) is <strong>not</strong> shipped in v1.0.1 and remains on the{" "}
        <Link
          to="/docs/changelog"
          className="text-primary underline decoration-primary/60 underline-offset-4 hover:decoration-primary"
        >
          v1.2 roadmap
        </Link>
        . If you do not want keys stored in JSON on disk, export them as environment variables in
        your shell session instead.
      </Callout>

      <H2 id="confirmations">Confirmation prompts</H2>
      <P>
        By default, <Code>confirmDestructive</Code> is <Code>true</Code> in{" "}
        <Code>~/.arp-code/config.json</Code>. Before modifying files or executing shell commands,
        ARPCODE pauses and requires explicit confirmation (<Code>y</Code>):
      </P>
      <ul className="list-disc pl-6 text-muted-foreground space-y-1.5">
        <li>
          <Code>write_file</Code> and <Code>edit_file</Code> display the proposed changes before
          touching disk.
        </li>
        <li>
          <Code>run_command</Code> displays the command before spawning a shell, allowing one-time
          or session approval.
        </li>
      </ul>
      <Callout kind="warn">
        Setting <Code>confirmDestructive: false</Code> disables all write and shell prompts. Only
        disable confirmations inside disposable sandboxes or automated CI containers.
      </Callout>

      <H2 id="tool-boundaries">File restrictions vs shell permissions</H2>
      <H3>Path-restricted file tools</H3>
      <P>
        The five file and search tools (<Code>read_file</Code>, <Code>write_file</Code>,{" "}
        <Code>edit_file</Code>, <Code>search_files</Code>, <Code>list_dir</Code>) resolve paths
        relative to the current project root via <Code>path.resolve(projectRoot, input)</Code>,
        follow and verify symlinks, and reject any path escaping the project root or targeting{" "}
        <Code>~/.arp-code</Code>.
      </P>
      <H3>User-scoped shell commands</H3>
      <P>
        <Code>run_command</Code> is <strong>not OS-sandboxed</strong>. Once approved, commands run
        with the permissions of your current user shell and can access anything your shell can. Tool
        reads are capped at <strong className="text-foreground">50&nbsp;KB</strong>, tool output is
        truncated at <strong className="text-foreground">10K chars</strong>, and{" "}
        <Code>run_command</Code> enforces a 30&nbsp;s default timeout (120&nbsp;s max).
      </P>

      <H2 id="telemetry">Telemetry &amp; outbound traffic</H2>
      <P>
        ARPCODE v1.0.1 includes <strong className="text-foreground">zero telemetry</strong> — no
        analytics, crash reporting, or usage tracking, and no built-in HTTP tool. Outbound network
        requests only go to your configured cloud LLM provider, or stay entirely local when using{" "}
        <Link
          to="/docs/providers"
          hash="ollama"
          className="text-primary underline decoration-primary/60 underline-offset-4 hover:decoration-primary"
        >
          Ollama
        </Link>
        .
      </P>

      <H2 id="best-practices">Best practices</H2>
      <ul className="list-disc pl-6 text-muted-foreground space-y-1.5">
        <li>
          Keep <Code>confirmDestructive: true</Code> and read every <Code>run_command</Code> prompt
          carefully before approving.
        </li>
        <li>
          Run ARPCODE inside a git-tracked directory so you can inspect and revert edits anytime:
        </li>
      </ul>
      <CodeBlock lang="bash">{`git status
git diff
git checkout -- <file>`}</CodeBlock>
      <ul className="list-disc pl-6 text-muted-foreground space-y-1.5">
        <li>
          Use environment variables instead of <Code>/connect</Code> on shared machines, and rotate
          keys immediately if a shell history or config file is exposed.
        </li>
        <li>Use Ollama for proprietary or offline codebases that must not leave your machine.</li>
      </ul>
    </DocPage>
  );
}
