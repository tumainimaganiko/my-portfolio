import { useEffect } from "react";
import { Hero } from "../components/Hero";
import { About, ExperienceSection, Work } from "../components/Sections";
import { Contact } from "../components/Contact";

export function HomePage({ section }: { section?: string }) {
  useEffect(() => {
    if (section) {
      document.getElementById(section)?.scrollIntoView();
    } else {
      window.scrollTo(0, 0);
    }
  }, [section]);

  return (
    <main>
      <Hero />
      <About />
      <ExperienceSection />
      <Work />
      <Contact />
    </main>
  );
}
