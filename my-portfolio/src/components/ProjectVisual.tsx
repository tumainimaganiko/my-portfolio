import { ChevronRight } from "lucide-react";

export function ProjectVisual({ steps }: { steps: string[] }) {
  return (
    <div
      aria-hidden="true"
      className="relative flex min-h-44 w-full items-center overflow-hidden rounded-xl border border-line bg-ink-900 p-5"
    >
      <div className="pointer-events-none absolute -right-10 -top-10 size-40 rounded-full bg-accent/20 blur-3xl" />
      <ol className="relative flex flex-wrap items-center gap-x-1 gap-y-3">
        {steps.map((s, i) => (
          <li key={s} className="flex items-center gap-1">
            <span className="rounded-lg border border-line bg-ink-800 px-3 py-2 font-mono text-[11px]">
              <span className="mr-2 text-accent">{String(i + 1).padStart(2, "0")}</span>
              {s}
            </span>
            {i < steps.length - 1 && <ChevronRight size={14} className="text-accent/70" />}
          </li>
        ))}
      </ol>
    </div>
  );
}
