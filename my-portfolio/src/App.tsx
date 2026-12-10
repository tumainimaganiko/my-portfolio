import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Contact";
import { useHashRoute } from "./hooks/useHashRoute";
import { HomePage } from "./pages/HomePage";
import { CaseStudyPage } from "./pages/CaseStudyPage";

function App() {
  const route = useHashRoute();
  const caseMatch = route.match(/^\/case\/(.+)$/);
  const section = route === "/" ? undefined : route.replace(/^\//, "");

  return (
    <>
      <a
        href="#main"
        className="sr-only z-[60] rounded bg-accent px-3 py-2 text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        onClick={(e) => {
          e.preventDefault();
          document.querySelector("main")?.scrollIntoView();
        }}
      >
        Skip to content
      </a>
      <Navbar />
      {caseMatch ? <CaseStudyPage slug={caseMatch[1]} /> : <HomePage section={section} />}
      <Footer />
    </>
  );
}

export default App;
