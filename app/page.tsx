import AboutMe from "@/components/AboutMe";
import Contact from "@/components/Contact";
import Experience from "@/components/Experience";
import Hero from "@/components/Hero";
import Project from "@/components/Project";
import TechStack from "@/components/TechStack";
// import Project from "@/components/Project";
import { FloatingNav } from "@/components/ui/FloatingNav";

export default function Home() {
  const navItems = [
    { name: "Home", link: "#hero" },
    { name: "About Me", link: "#about" },
    { name: "Tech Stack", link: "#techstack" },
    { name: "Experience", link: "#experience" },
    { name: "Projects", link: "#projects" },
  ];

  return (
    <main className="relative bg-black text-white flex flex-col mx-auto sm:px-10 px-5 overflow-hidden">
      {/* Floating Navigation */}
      <FloatingNav navItems={navItems} className="fixed top-5 right-5 z-50" />

      {/* Sections */}
      <section id="hero" className="min-h-screen flex items-center justify-center">
        <Hero />
      </section>

      <section id="about" className="min-h-screen flex flex-col justify-center">
        <AboutMe />
      </section>

      <section id="techstack" className="min-h-screen flex flex-col justify-center">
        <TechStack />
      </section>

      <section id="experience" className="min-h-screen flex flex-col justify-center">
        <Experience />
      </section>

      <section id="projects" className="min-h-screen flex flex-col justify-center">
        {/* Replace with your Projects component */}
        <Project />
      </section>
      <section id="contact" className="min-h-screen flex flex-col justify-center">
        {/* Replace with your Contact component */}
        <Contact />
      </section>

    </main>
  );
}