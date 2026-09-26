"use client";

import { useState, useEffect } from "react";
import { useTheme } from "next-themes";
import { FiSun, FiMoon } from "react-icons/fi";
import { Globe } from "lucide-react";

const NAV_ITEMS = [
  { name: "Work", href: "#projects" },
  { name: "About", href: "#about" },
  { name: "Architecture", href: "#stack-focus" },
  { name: "Resume", href: "#education-skills" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const { theme, setTheme } = useTheme();
  const [themeMounted, setThemeMounted] = useState(false);

  useEffect(() => {
    const timerId = setTimeout(() => setThemeMounted(true), 0);
    return () => clearTimeout(timerId);
  }, []);

  // Scroll detection for flat navbar border & background intensity
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Active section detection using IntersectionObserver
  useEffect(() => {
    const sectionIds = [
      "hero",
      "about",
      "experience",
      "projects",
      "achievements",
      "stack-focus",
      "education-skills",
      "contact",
    ];
    const observerOptions = {
      root: null,
      rootMargin: "-20% 0px -60% 0px",
      threshold: 0,
    };

    const handleIntersect: IntersectionObserverCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersect, observerOptions);

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.replace("#", "");
    const targetEl = document.getElementById(targetId);
    if (targetEl) {
      targetEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 w-full z-50 border-b border-border bg-background/80 backdrop-blur-md transition-all duration-300 ${
        scrolled ? "py-3 shadow-md" : "py-4"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between gap-6">
        {/* Left: Pulsing Green Status Dot + BHAVSAR DAKSH */}
        <a
          href="#hero"
          onClick={(e) => handleNavClick(e, "#hero")}
          className="flex items-center gap-3 shrink-0 group cursor-pointer"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
          </span>
          <span className="font-mono text-sm font-bold tracking-widest uppercase text-foreground group-hover:text-primary transition-colors">
            BHAVSAR DAKSH
          </span>
        </a>

        {/* Center: 4 Nav Links (Work, About, Resume, Contact) */}
        <nav className="hidden md:flex items-center gap-8 lg:gap-10">
          {NAV_ITEMS.map((item) => {
            const itemId = item.href.replace("#", "");
            const isActive = activeSection === itemId;

            return (
              <a
                key={item.name}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className={`relative font-mono text-xs lg:text-sm tracking-wide transition-colors py-1 ${
                  isActive
                    ? "text-foreground font-semibold"
                    : "text-muted-foreground hover:text-foreground"
                } after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:origin-left after:scale-x-0 after:bg-foreground after:transition-transform after:duration-300 ${
                  isActive ? "after:scale-x-100" : "hover:after:scale-x-100"
                }`}
              >
                {item.name}
              </a>
            );
          })}
        </nav>

        {/* Right: Location Text & Theme Toggle */}
        <div className="flex items-center gap-4 shrink-0">
          {/* Location Badge (hidden on mobile/tablet) */}
          <div className="font-mono text-xs text-muted-foreground hidden lg:flex items-center gap-1.5 bg-muted/40 px-3.5 py-1.5 rounded-full border border-border/60">
            <Globe className="w-3.5 h-3.5 text-primary shrink-0" />
            <span>AHMEDABAD, IN — 23.0°N 72.5°E</span>
          </div>

          {/* Theme Toggle Button */}
          <button
            type="button"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            aria-label="Toggle Theme"
            className="w-9 h-9 rounded-full border border-border bg-muted/40 hover:bg-muted flex items-center justify-center text-foreground transition-all duration-200 shrink-0"
          >
            {themeMounted && theme === "dark" ? (
              <FiSun className="w-4 h-4 text-amber-400 transition-transform duration-200 hover:rotate-45" />
            ) : (
              <FiMoon className="w-4 h-4 text-slate-700 dark:text-cyan-300 transition-transform duration-200 hover:-rotate-12" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
