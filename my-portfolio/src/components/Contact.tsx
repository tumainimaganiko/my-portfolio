import { Mail } from "lucide-react";
import { profile } from "../data/content";
import { Button, Reveal, Section } from "./ui";

export function Contact() {
  return (
    <Section id="contact" eyebrow="Contact" title="Let's build something dependable.">
      <Reveal>
        <p className="max-w-xl text-muted">
          Open to frontend and full-stack roles, and engineering collaborations. The quickest way to reach me is email.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href={`mailto:${profile.email}`}
            className="group inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-white transition-all duration-300 hover:bg-accent-soft hover:shadow-[0_0_30px_-4px_var(--color-accent)]"
          >
            <Mail size={16} /> {profile.email}
          </a>
          <Button href={profile.github} variant="ghost" external>
            GitHub
          </Button>
          <Button href={profile.linkedin} variant="ghost" external>
            LinkedIn
          </Button>
        </div>
      </Reveal>
    </Section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto max-w-6xl px-5 py-8 text-sm text-muted sm:px-8">
        © {new Date().getFullYear()} {profile.name}. Built with React, TypeScript, Tailwind CSS and Framer Motion.
      </div>
    </footer>
  );
}
