import React from "react";
import { Spotlight } from "./ui/Spotlight";
import { cn } from "@/utils/utils";
import { TextGenerateEffect } from "./ui/TextGenerator";
import MagicButton from "./ui/MagicButton";

const Hero = () => {
  return (
    <div className="pb-20 pt-36">
      <div>
        <Spotlight
          className="top-40 left-10 md:left-32 md:top-20 h-screen"
          fill="white"
        />
        <Spotlight
          className="top-10 left-full h-[80vh] w-[50vw]"
          fill="purple"
        />
        <Spotlight className="top-28 left-80 h-[80vh] w-[50vw]" fill="blue" />
      </div>
      <div className="flex h-screen w-full items-center justify-center absolute top-0 left-0">
        <div
        className={cn(
          "h-screen w-full",
          "bg-white dark:bg-black-100",
          "bg-grid-white/[0.05] dark:bg-grid-black/[0.2]",
          "flex items-center justify-center absolute top-0 left-0"
        )}
      >
        {/* Radial gradient for the container to give a faded look */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)] dark:bg-black"></div>
      </div>
      </div>
      <div className="flex justify-center">
        <div className="max-w-[89vw] md:max-w-2xl lg:max-w-[60vw] flex flex-col justify-center items-center">
          <h4 className="text-xl tracking-widest md:text-6xl text-white" style={{fontFamily: 'var(--font-orbitron)'}}>
           Hi, I am Ajut Dangol
          </h4>
        <TextGenerateEffect
          words="Full Stack Developer"
          className="max-w-[89vw] mt-10 text-5xl font-semibold md:text-2xl leading-relaxed"
        />
        <p className="mb-10 text-center">HI, Iam john </p>
        <a href='#' >
          <MagicButton title="Explore My Work" />
        </a>
        </div>
       
      </div>
    </div>
  );
};

export default Hero;
