import { ArrowLeft } from "lucide-react";
import { useEffect } from "react";
import { caseStudies } from "../data/content";
import { ProjectVisual } from "../components/ProjectVisual";
import { Reveal, Tag } from "../components/ui";

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <Reveal className="mt-14">
      <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-accent">{title}</h2>
      <div className="mt-4">{children}</div>
    </Reveal>
  );
}

export function CaseStudyPage({ slug }: { slug: string }) {
  const c = caseStudies.find((x) => x.slug === slug);

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = c ? `${c.title} — Tumaini Maganiko` : "Not found — Tumaini Maganiko";
    return () => {
      document.title = "Tumaini Maganiko — Full-Stack Developer";
    };
  }, [c]);

  if (!c) {
    return (
      <main className="mx-auto max-w-3xl px-5 pb-24 pt-36 sm:px-8">
        <h1 className="text-3xl font-semibold">Case study not found</h1>
        <a href="#/work" className="mt-6 inline-block text-accent hover:underline">
          Back to case studies
        </a>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-3xl px-5 pb-24 pt-32 sm:px-8">
      <a href="#/work" className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-fg">
        <ArrowLeft size={14} /> All case studies
      </a>
      <p className="mt-8 font-mono text-xs text-accent">
        {c.company} · {c.role}
      </p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-5xl">{c.title}</h1>
      <p className="mt-4 text-lg text-muted">{c.summary}</p>
      <div className="mt-5 flex flex-wrap gap-2">
        {c.tags.map((t) => (
          <Tag key={t}>{t}</Tag>
        ))}
      </div>
      <div className="mt-10">
        <ProjectVisual steps={c.architecture.map((a) => a.label)} />
        <p className="mt-3 text-xs text-muted">
          Simplified, high-level overview. Screenshots, client names and internal details are omitted for confidentiality.
        </p>
      </div>

      <Block title="Context">
        <p className="leading-relaxed text-muted">{c.context}</p>
      </Block>
      <Block title="The challenge">
        <p className="leading-relaxed text-muted">{c.challenge}</p>
      </Block>
      <Block title="The solution">
        <p className="leading-relaxed text-muted">{c.solution}</p>
      </Block>
      <Block title="Architecture">
        <ol className="space-y-3">
          {c.architecture.map((a, i) => (
            <li key={a.label} className="flex gap-4 rounded-xl border border-line bg-ink-900 p-4">
              <span className="font-mono text-sm text-accent">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <h3 className="font-medium">{a.label}</h3>
                <p className="mt-1 text-sm text-muted">{a.detail}</p>
              </div>
            </li>
          ))}
        </ol>
      </Block>
      <Block title="Challenges & solutions">
        <div className="space-y-4">
          {c.challenges.map((x) => (
            <div key={x.problem} className="rounded-xl border border-line p-4">
              <p className="font-medium">{x.problem}</p>
              <p className="mt-2 text-sm text-muted">{x.solution}</p>
            </div>
          ))}
        </div>
      </Block>
      <Block title="Outcomes">
        <ul className="list-disc space-y-2 pl-5 text-muted marker:text-accent">
          {c.outcomes.map((o) => (
            <li key={o}>{o}</li>
          ))}
        </ul>
      </Block>
    </main>
  );
}
