import { readFileSync } from "node:fs";
import path from "node:path";
import { CopyButton } from "@/components/CopyButton";

// Read at build time from docs/, so the repo and the page never drift apart.
const items = [
  {
    file: "docs/prompts/v2-session-2.md",
    title: "Kickoff prompt (v2)",
    blurb: "The first message we give the AI: context, roles, rules and how to handle any room size.",
  },
  {
    file: "docs/working-agreements.md",
    title: "Working agreements: humans + AI",
    blurb: "Ten norms for pairing a team with an AI tool, from planning out loud to running a retro on the misses.",
  },
  {
    file: "docs/templates/build-spec.md",
    title: "Build spec template",
    blurb: "Persona, Scenario, Experience, plus constraints and a definition of done.",
  },
  {
    file: "docs/templates/intake-card.md",
    title: "Intake card template",
    blurb: "How we turn one chat message into a backlog card.",
  },
  {
    file: "docs/prompts/v1-dry-run.md",
    title: "Kickoff prompt (v1, dry run)",
    blurb: "The original prompt, kept for comparison. See what we changed after our own retro.",
  },
].map((i) => ({ ...i, text: readFileSync(path.join(process.cwd(), i.file), "utf8") }));

export function Toolkit() {
  return (
    <section id="toolkit" className="border-t border-neutral-800 py-16">
      <div className="mb-8 max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-400">Take home</p>
        <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">The toolkit we used</h2>
        <p className="mt-3 text-neutral-400">
          These are the exact prompts, agreements and templates behind this page. Copy them and adapt them for your team.
        </p>
      </div>
      <div className="space-y-3">
        {items.map((i) => (
          <details key={i.file} className="group rounded-2xl border border-neutral-800 bg-neutral-900">
            <summary className="flex cursor-pointer list-none items-start justify-between gap-4 p-5">
              <div>
                <h3 className="font-semibold">{i.title}</h3>
                <p className="mt-1 text-sm text-neutral-400">{i.blurb}</p>
              </div>
              <span className="mt-1 shrink-0 text-neutral-500 transition group-open:rotate-90">›</span>
            </summary>
            <div className="border-t border-neutral-800">
              <div className="flex items-center justify-between px-5 py-3">
                <span className="font-mono text-xs text-neutral-500">{i.file}</span>
                <CopyButton text={i.text} label="Copy" />
              </div>
              <pre className="max-h-96 overflow-auto whitespace-pre-wrap px-5 pb-5 font-mono text-sm leading-relaxed text-neutral-300">
                {i.text}
              </pre>
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
