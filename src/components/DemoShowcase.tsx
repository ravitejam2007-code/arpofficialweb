import { useState } from "react";
import { Film, Terminal } from "lucide-react";

interface DemoFrame {
  id: string;
  label: string;
  command: string;
  status: string;
  lines: { prefix?: string; tone?: "primary" | "accent" | "muted" | "destructive"; text: string }[];
}

const frames: DemoFrame[] = [
  {
    id: "init",
    label: "01 /init",
    command: "/init",
    status: "context indexed",
    lines: [
      { prefix: "▸", tone: "accent", text: "Scanning repository structure..." },
      { prefix: "▸", tone: "primary", text: "list_dir src/ (depth: 2)" },
      { prefix: "✓", tone: "primary", text: "Generated AGENTS.md (stack, routes, conventions)" },
      { tone: "muted", text: "Ready. Press Tab to switch CHAT · PLAN · BUILD." },
    ],
  },
  {
    id: "plan",
    label: "02 PLAN",
    command: "add rate-limit retry helper to src/lib/http.ts",
    status: "awaiting approval",
    lines: [
      { prefix: "▸", tone: "accent", text: "PLAN — 3 steps" },
      { text: "1. read_file src/lib/http.ts" },
      { text: "2. edit_file retry 429 with exponential backoff" },
      { text: "3. run_command npm test -- http" },
      { prefix: "?", tone: "accent", text: "Approve plan? (y/n)" },
    ],
  },
  {
    id: "build",
    label: "03 BUILD",
    command: "y",
    status: "step 3 of 3 complete",
    lines: [
      { prefix: "▸", tone: "primary", text: "edit_file src/lib/http.ts (+14 -2)" },
      { prefix: "?", tone: "accent", text: "Confirm run_command: npm test -- http (y/n) → y" },
      { prefix: "✓", tone: "primary", text: "12 passed, 0 failed" },
      { tone: "muted", text: "Session saved locally (~/.arp-code/sessions/)" },
    ],
  },
];

const toneClass: Record<NonNullable<DemoFrame["lines"][number]["tone"]>, string> = {
  primary: "text-primary",
  accent: "text-accent",
  muted: "text-muted-foreground",
  destructive: "text-destructive",
};

export function DemoShowcase({ gifSrc, castSrc }: { gifSrc?: string; castSrc?: string }) {
  const [activeId, setActiveId] = useState<string>(frames[0].id);
  const current = frames.find((f) => f.id === activeId) ?? frames[0];

  return (
    <div className="min-w-0 overflow-hidden rounded-md border border-border bg-card shadow-2xl ring-glow">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-background/80 px-3 py-2">
        <div className="flex items-center gap-2 min-w-0">
          <span className="size-2.5 shrink-0 rounded-full bg-destructive/80" />
          <span className="size-2.5 shrink-0 rounded-full bg-amber/80" />
          <span className="size-2.5 shrink-0 rounded-full bg-primary/80" />
          <span className="ml-2 truncate font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
            demo.cast — arpcode session
          </span>
        </div>
        <div className="flex items-center gap-1" role="tablist" aria-label="Demo workflow steps">
          {frames.map((frame) => {
            const isSelected = frame.id === current.id;
            return (
              <button
                key={frame.id}
                id={`demo-tab-${frame.id}`}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls="demo-tabpanel"
                onClick={() => setActiveId(frame.id)}
                className={`px-2 py-1 font-mono text-[11px] transition-colors cursor-pointer ${
                  isSelected
                    ? "border border-primary bg-primary/10 text-primary"
                    : "border border-transparent text-muted-foreground hover:text-foreground"
                }`}
              >
                {frame.label}
              </button>
            );
          })}
        </div>
      </div>

      {gifSrc ? (
        <div
          id="demo-tabpanel"
          role="tabpanel"
          aria-labelledby={`demo-tab-${current.id}`}
          className="bg-background p-2"
        >
          <img
            src={gifSrc}
            alt="ARPCODE terminal session recording"
            className="w-full rounded border border-border"
          />
        </div>
      ) : (
        <div
          id="demo-tabpanel"
          role="tabpanel"
          aria-labelledby={`demo-tab-${current.id}`}
          className="relative"
        >
          <div className="pointer-events-none absolute inset-0 bg-scanlines opacity-40" />
          <div className="relative p-4 sm:p-6 font-mono text-[13px] leading-relaxed">
            <div className="flex flex-wrap items-center justify-between gap-2 border border-dashed border-border bg-background/60 px-3 py-2 text-[11px] text-muted-foreground mb-4">
              <span className="inline-flex items-center gap-2">
                <Film className="size-3.5 text-primary" />
                <span>
                  {castSrc
                    ? `Asciinema cast: ${castSrc}`
                    : "Interactive preview · Drop an asciinema .cast or .gif recording here"}
                </span>
              </span>
              <span className="inline-flex items-center gap-1.5 text-accent">
                <Terminal className="size-3" />
                {current.status}
              </span>
            </div>

            <div className="break-words">
              <span className="text-primary">you@arp</span>
              <span className="text-muted-foreground"> ~ </span>
              <span className="text-accent">❯ </span>
              <span className="text-foreground">{current.command}</span>
            </div>

            <div className="mt-3 space-y-1.5 pl-4 border-l-2 border-border">
              {current.lines.map((line, idx) => (
                <div key={idx} className={line.tone ? toneClass[line.tone] : "text-foreground/90"}>
                  {line.prefix && <span className="mr-2">{line.prefix}</span>}
                  <span>{line.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
