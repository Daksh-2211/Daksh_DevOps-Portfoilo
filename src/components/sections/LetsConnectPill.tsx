"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function LetsConnectPill() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const contactEl = document.getElementById("contact");
      if (!contactEl) return;

      const rect = contactEl.getBoundingClientRect();
      // Show when user scrolls near or into the contact/footer section
      const triggerTop = window.innerHeight * 0.75;
      if (rect.top <= triggerTop) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleClick = () => {
    const contactEl = document.getElementById("contact");
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: -20, x: "-50%" }}
          animate={{ opacity: 1, y: 0, x: "-50%" }}
          exit={{ opacity: 0, y: -20, x: "-50%" }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="fixed top-20 left-1/2 z-40"
        >
          <button
            type="button"
            onClick={handleClick}
            aria-label="Scroll to Contact section"
            className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-border bg-background/90 backdrop-blur-md shadow-lg shadow-black/10 cursor-pointer hover:border-primary/50 transition-all duration-200 hover:scale-105 group"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <span className="font-mono text-[11px] font-bold tracking-widest uppercase text-foreground group-hover:text-primary transition-colors">
              LET&apos;S CONNECT
            </span>
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
