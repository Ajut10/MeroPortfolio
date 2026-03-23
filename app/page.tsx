import AboutMe from "@/components/AboutMe";
import Hero from "@/components/Hero";
import TechStack from "@/components/TechStack";
import { FloatingNav } from "@/components/ui/FloatingNav";


export default function Home() {
  return (
    <main className="relative bg-black flex justify-center items-center flex-col overflow-hidden mx-auto sm:px-10 px-5">
      <div className="max-w-7xl w-full">
        <FloatingNav navItems={[
          {name:'Home', link:'/'},
          {name:'About me', link:'#about'},
          {name:'Tech Stack', link:'#techstack'},
          {name:'Projects', link:'#projects'},
        ]} />
        <Hero />
        <AboutMe />
        <TechStack />
      </div>
    </main>
  );
}
