"use client";

import React, { useState } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useMotionValueEvent,
} from "motion/react";
import { cn } from "@/utils/utils";

export const FloatingNav = ({
  navItems,
  className,
}: {
  navItems: {
    name: string;
    link: string;
    icon?: React.ReactNode;
  }[];
  className?: string;
}) => {
  const { scrollYProgress } = useScroll();
  const [visible, setVisible] = useState(true); // Start visible

  useMotionValueEvent(scrollYProgress, "change", (current) => {
    if (typeof current !== "number") return;

    const previous = scrollYProgress.getPrevious() ?? 0;
    const direction = current - previous;

    // Show nav when scrolling up OR at the very top
    if (current < 0.05 || direction < 0) {
      setVisible(true);
    } 
    // Hide nav when scrolling down (but not at the very bottom)
    else if (current > 0.05 && direction > 0 && current < 0.95) {
      setVisible(false);
    }
  });

  return (
    <AnimatePresence mode="wait">
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: -80 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -80 }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
          className={cn(
            "fixed top-6 inset-x-0 z-[5000] mx-auto flex max-w-fit items-center justify-center",
            className
          )}
        >
          <div className="flex items-center justify-center gap-2 rounded-2xl border border-white/10 bg-black/70 px-3 py-2 shadow-2xl shadow-black/50 backdrop-blur-xl">
            
            {/* Navigation Links */}
            <div className="flex items-center gap-1">
              {navItems.map((navItem, idx) => (
                <a
                  key={`nav-${idx}`}
                  href={navItem.link}
                  className={cn(
                    "relative flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-medium text-neutral-200 transition-all hover:bg-white/10 hover:text-white"
                  )}
                >
                  {navItem.icon && (
                    <span className="text-lg">{navItem.icon}</span>
                  )}
                  <span className="hidden sm:block">{navItem.name}</span>
                </a>
              ))}
            </div>

            {/* Divider */}
            <div className="h-6 w-px bg-white/20 mx-2" />

            {/* CTA Button */}
            <button className="rounded-xl bg-white px-6 py-2.5 text-sm font-semibold text-black transition-all hover:bg-neutral-200 active:scale-95">
              Login
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};