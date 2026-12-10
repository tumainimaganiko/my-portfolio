import { motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
import { highlights, profile } from "../data/content";
import { Button } from "./ui";

export function Hero() {
  const [photoOk, setPhotoOk] = useState(true);
  const reduce = useReducedMotion();
  const fade = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] as const },
  });

  return (
    <header className="relative isolate overflow-hidden">
      <div className="grid-bg absolute inset-0 -z-10" />
      <div className="absolute left-1/2 top-0 -z-10 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-accent/15 blur-[120px]" />
      <div className="mx-auto grid min-h-[92vh] max-w-6xl items-center gap-12 px-5 pb-16 pt-32 sm:px-8 lg:grid-cols-[1fr_380px]">
        <div className="order-2 flex flex-col lg:order-1">
        <motion.p {...fade(0.05)} className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
          {profile.title}
        </motion.p>
        <motion.h1
          {...fade(0.1)}
          className="mt-5 max-w-4xl text-4xl font-semibold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl"
        >
          {profile.tagline.split(". ")[0].replace(/\.$/, "")}
          <span className="text-gradient">.</span>
        </motion.h1>
        <motion.p {...fade(0.2)} className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
          {profile.intro}
        </motion.p>
        <motion.div {...fade(0.3)} className="mt-10 flex flex-wrap gap-3">
          <Button href="#/work">View case studies</Button>
          <Button href="#/contact" variant="ghost">
            Get in touch
          </Button>
          <Button href="/2maini-resume.pdf" variant="ghost" external>
            Download CV
          </Button>
        </motion.div>
        <motion.dl {...fade(0.4)} className="mt-14 grid grid-cols-2 gap-6 border-t border-line pt-8 sm:grid-cols-4">
          {highlights.map((h) => (
            <div key={h.label}>
              <dt className="sr-only">{h.label}</dt>
              <dd className="text-2xl font-semibold sm:text-3xl">{h.value}</dd>
              <p aria-hidden="true" className="mt-1 text-xs text-muted">
                {h.label}
              </p>
            </div>
          ))}
        </motion.dl>
        </div>
        <motion.div {...fade(0.15)} className="relative order-1 mx-auto w-64 sm:w-80 lg:order-2 lg:w-full">
          <div className="absolute -inset-3 -z-10 rounded-[2rem] bg-gradient-to-br from-accent/30 to-accent-soft/20 blur-2xl" />
          {photoOk ? (
            <img
              src={profile.photo}
              alt={`Portrait of ${profile.name}`}
              width={900}
              height={1350}
              onError={() => setPhotoOk(false)}
              className="aspect-[4/5] w-full rounded-3xl border border-line object-cover object-top shadow-xl"
            />
          ) : (
            <div
              aria-hidden="true"
              className="grid aspect-[4/5] w-full place-items-center rounded-3xl border border-line bg-ink-800 text-6xl font-semibold text-gradient"
            >
              TM
            </div>
          )}
          <div className="absolute -bottom-4 left-4 rounded-xl border border-line bg-ink-900/90 px-4 py-2.5 shadow-lg backdrop-blur">
            <p className="text-sm font-semibold">{profile.name}</p>
            <p className="text-xs text-muted">{profile.location}</p>
          </div>
        </motion.div>
      </div>
    </header>
  );
}
