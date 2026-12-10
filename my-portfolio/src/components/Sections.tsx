import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { caseStudies, education, experiences, mentoring, principles, profile, stack } from "../data/content";
import { ProjectVisual } from "./ProjectVisual";
import { Reveal, Section, Tag } from "./ui";

export function About() {
  return (
    <Section id="about" eyebrow="About" title="Experienced developer, business-minded builder.">
      <div className="grid gap-10 lg:grid-cols-2">
        <Reveal>
          <p className="leading-relaxed text-muted">{profile.intro}</p>
          <ul className="mt-8 space-y-5">
            {principles.map((p) => (
              <li key={p.title} className="border-l border-accent/50 pl-4">
                <h3 className="font-medium">{p.title}</h3>
                <p className="mt-1 text-sm text-muted">{p.text}</p>
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="grid gap-4 sm:grid-cols-2">
            {stack.map((g) => (
              <div key={g.group} className="rounded-xl border border-line bg-ink-900 p-5">
                <h3 className="font-mono text-xs uppercase tracking-widest text-accent">{g.group}</h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {g.items.map((i) => (
                    <Tag key={i}>{i}</Tag>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
      <div className="mt-12 grid gap-4 md:grid-cols-2">
        {[...education.map((e) => ({ title: e.title, sub: `${e.org} · ${e.period}`, points: e.points })),
          { title: mentoring.title, sub: `Volunteering · ${mentoring.period}`, points: mentoring.points }].map((b, i) => (
          <Reveal key={b.title} delay={i * 0.08}>
            <div className="h-full rounded-xl border border-line bg-ink-900 p-5">
              <h3 className="font-medium">{b.title}</h3>
              <p className="mt-1 font-mono text-xs text-accent">{b.sub}</p>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-muted marker:text-accent">
                {b.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

export function ExperienceSection() {
  return (
    <Section id="experience" eyebrow="Experience" title="Real products, real responsibilities.">
      <ol className="relative space-y-10 border-l border-line pl-6 sm:pl-10">
        {experiences.map((e, i) => (
          <Reveal key={e.company} delay={i * 0.08}>
            <li className="relative">
              <span className="absolute -left-[31px] top-2 size-2.5 rounded-full bg-accent shadow-[0_0_12px_var(--color-accent)] sm:-left-[47px]" />
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-xl font-semibold">
                  {e.company} <span className="font-normal text-muted">· {e.role}</span>
                </h3>
                <span className="font-mono text-xs text-muted">
                  {e.period} · {e.type}
                </span>
              </div>
              <p className="mt-2 max-w-2xl text-muted">{e.summary}</p>
              <ul className="mt-4 max-w-2xl list-disc space-y-2 pl-5 text-sm text-muted marker:text-accent">
                {e.responsibilities.map((r) => (
                  <li key={r}>{r}</li>
                ))}
              </ul>
              <div className="mt-4 flex flex-wrap gap-2">
                {e.stack.map((s) => (
                  <Tag key={s}>{s}</Tag>
                ))}
              </div>
              {e.caseStudy && (
                <a
                  href={`#/case/${e.caseStudy}`}
                  className="mt-4 inline-flex items-center gap-1 text-sm text-accent hover:underline"
                >
                  Read the case study <ArrowRight size={14} />
                </a>
              )}
            </li>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}

export function Work() {
  return (
    <Section id="work" eyebrow="Case studies" title="Selected work, explained in depth.">
      <div className="grid gap-6 md:grid-cols-2">
        {caseStudies.map((c, i) => (
          <Reveal key={c.slug} delay={i * 0.08}>
            <motion.a
              href={`#/case/${c.slug}`}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.25 }}
              className="group block rounded-2xl border border-line bg-ink-900 p-4 transition-colors duration-300 hover:border-accent/50"
            >
              <ProjectVisual steps={c.architecture.map((a) => a.label)} />
              <div className="p-2 pt-5">
                <p className="font-mono text-xs text-accent">{c.company}</p>
                <h3 className="mt-1 text-xl font-semibold">{c.title}</h3>
                <p className="mt-2 text-sm text-muted">{c.summary}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {c.tags.map((t) => (
                    <Tag key={t}>{t}</Tag>
                  ))}
                </div>
                <span className="mt-5 inline-flex items-center gap-1 text-sm font-medium">
                  Case study
                  <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </div>
            </motion.a>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
