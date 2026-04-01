"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Gauge, Menu, X } from "lucide-react";

const navItems = [
  { label: "HOME", href: "#home" },
  { label: "SKILLS", href: "#skills" },
  { label: "PROJECTS", href: "#projects" },
  { label: "CONTACT", href: "#contact" },
];

export function Header() {
  const [activeNav, setActiveNav] = useState("HOME");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: "-20% 0px -70% 0px",
      threshold: 0,
    };

    const handleIntersect = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          const item = navItems.find((navItem) => navItem.href === `#${id}`);
          if (item) {
            setActiveNav(item.label);
          }
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersect, observerOptions);

    const sections = ["home", "skills", "projects", "contact"];
    sections.forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50 px-4 py-3"
    >
      <div className="mx-auto max-w-7xl">
        <div className="relative rounded-2xl border border-border/50 bg-card/80 backdrop-blur-xl px-6 py-4">
          {/* HUD decorative elements */}
          <div className="absolute top-0 left-6 h-px w-16 bg-gradient-to-r from-primary to-transparent" />
          <div className="absolute top-0 right-6 h-px w-16 bg-gradient-to-l from-accent to-transparent" />
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 h-px w-32 bg-gradient-to-r from-transparent via-primary/50 to-transparent" />

          <div className="flex items-center justify-between">
            {/* Logo */}
            <a href="#home" className="flex items-center gap-3 group">
              <div className="relative">
                <div className="absolute inset-0 rounded-full bg-primary/20 blur-md group-hover:bg-primary/40 transition-all duration-300" />
                <div className="relative flex h-10 w-10 items-center justify-center rounded-full border border-primary/50 bg-card">
                  <Gauge className="h-5 w-5 text-primary" />
                </div>
              </div>
              <span className="font-mono text-lg font-bold tracking-wider text-foreground">
                DEV <span className="text-primary">BRAIAN PAEZ</span>
              </span>
            </a>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-2">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setActiveNav(item.label)}
                  className="relative group"
                >
                  <div
                    className={`px-4 py-2 rounded-lg border transition-all duration-300 ${activeNav === item.label
                      ? "border-primary bg-primary/10 text-primary shadow-[0_0_15px_rgba(0,212,255,0.3)]"
                      : "border-transparent bg-transparent text-muted-foreground hover:border-border hover:text-foreground"
                      }`}
                  >
                    <span className="font-mono text-xs tracking-widest">{item.label}</span>
                    {activeNav === item.label && (
                      <motion.div
                        layoutId="activeIndicator"
                        className="absolute -bottom-1 left-1/2 -translate-x-1/2 h-1 w-1 rounded-full bg-primary"
                      />
                    )}
                  </div>
                </a>
              ))}
            </nav>

            {/* Status Indicator */}
            <div className="hidden md:flex items-center gap-3">
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-green-500/30 bg-green-500/10">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
                </span>
                <span className="font-mono text-xs text-green-400">ONLINE</span>
              </div>
            </div>

            {/* Mobile Menu Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg border border-border bg-secondary text-foreground"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <motion.nav
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden mt-4 pt-4 border-t border-border"
            >
              <div className="flex flex-col gap-2">
                {navItems.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={() => {
                      setActiveNav(item.label);
                      setMobileMenuOpen(false);
                    }}
                    className={`px-4 py-3 rounded-lg border transition-all duration-300 ${activeNav === item.label
                      ? "border-primary bg-primary/10 text-primary"
                      : "border-transparent bg-secondary/50 text-muted-foreground"
                      }`}
                  >
                    <span className="font-mono text-xs tracking-widest">{item.label}</span>
                  </a>
                ))}
              </div>
            </motion.nav>
          )}
        </div>
      </div>
    </motion.header>
  );
}
