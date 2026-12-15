import { useEffect, useState } from "react";
import { Amenities } from "./components/Amenities";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { Hero } from "./components/Hero";
import { Nav } from "./components/Nav";
import { ProjectModal } from "./components/ProjectModal";
import { Projects } from "./components/Projects";
import { Stats } from "./components/Stats";
import type { ProjectItem } from "./data/site";

export function App() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [enquiryProject, setEnquiryProject] = useState("");

  useEffect(() => {
    const updateScroll = () => {
      const y = window.scrollY;
      const viewportHeight = window.innerHeight || 1;
      // Orbit smoothly across the hero scroll range (~1.05x viewport height)
      const heroOrbitRange = viewportHeight * 1.05;
      const progress = Math.min(1, Math.max(0, y / heroOrbitRange));

      setScrollProgress(progress);
      setIsScrolled(y > 32);
    };

    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("resize", updateScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("resize", updateScroll);
    };
  }, []);

  const handleEnquireFromModal = (projectName: string) => {
    setActiveProject(null);
    setEnquiryProject(projectName);
    const contactEl = document.getElementById("contact");
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    contactEl?.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
    const enquiryNameEl = document.getElementById("enquiry-name");
    enquiryNameEl?.focus({ preventScroll: true });
  };

  return (
    <div className="min-h-screen bg-canvas text-ink">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:border focus:border-ink focus:bg-canvas focus:px-4 focus:py-2 focus:text-xs focus:font-medium focus:tracking-[0.16em] focus:text-ink focus:uppercase"
      >
        Skip to main content
      </a>
      <Nav isScrolled={isScrolled} />
      <main id="main-content" tabIndex={-1} className="focus:outline-none">
        <Hero scrollProgress={scrollProgress} />
        <Projects onSelectProject={setActiveProject} />
        <Amenities />
        <Stats />
        <Contact selectedProjectName={enquiryProject} />
      </main>
      <Footer />
      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
        onEnquire={handleEnquireFromModal}
      />
    </div>
  );
}

export default App;
