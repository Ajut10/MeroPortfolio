"use client";

import {
  SiJavascript,
  SiTypescript,
  SiReact,
  SiNextdotjs,
  SiNodedotjs,
  SiMongodb,
  SiTailwindcss,
  SiLaravel,
  SiMysql,
  SiExpress,
  
} from "react-icons/si";

const techStack = [
  { name: "JavaScript", icon: SiJavascript, color: "text-yellow-400" },
  { name: "TypeScript", icon: SiTypescript, color: "text-blue-500" },
  { name: "React", icon: SiReact, color: "text-cyan-400" },
  { name: "Next.js", icon: SiNextdotjs, color: "text-white" },
  { name: "Express", icon: SiExpress, color: "text-white" },
  
  { name: "Node.js", icon: SiNodedotjs, color: "text-green-500" },
  { name: "MongoDB", icon: SiMongodb, color: "text-green-400" },
  { name: "Tailwind", icon: SiTailwindcss, color: "text-sky-400" },
  { name: "Laravel", icon: SiLaravel, color: "text-red-500" },
  { name: "MySQL", icon: SiMysql, color: "text-blue-400" },
];

export default function TechStack() {
  return (
    <section className="py-20 "
      style={{
        fontFamily: "var(--font-orbitron)",
      }}
    >
      <h2 className="text-3xl font-bold text-white text-center mb-12">
        Tech Stack
      </h2>

      <div className="grid grid-cols-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-8">
        {techStack.map((tech, index) => {
          const Icon = tech.icon;
          return (
            <div
              key={index}
              className="flex flex-col items-center justify-center p-6 bg-white/5 border border-white/10 rounded-xl backdrop-blur-md hover:scale-110 transition duration-300"
            >
              <Icon className={`text-6xl mb-3 ${tech.color}`} />
              
            </div>
          );
        })}
      </div>
    </section>
  );
}