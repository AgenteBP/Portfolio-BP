"use client";

import { motion } from "framer-motion";
import { ChevronDown, Code2, Rocket, Zap } from "lucide-react";

export function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24 pb-20"
    >
      {/* Background Grid Pattern */}
      <div className="absolute inset-0 opacity-20">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `
              linear-gradient(rgba(0,212,255,0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(0,212,255,0.1) 1px, transparent 1px)
            `,
            backgroundSize: "50px 50px",
          }}
        />
      </div>

      {/* Radial Glow */}
      <div className="absolute top-1/2 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute top-1/2 right-1/4 translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-accent/5 rounded-full blur-3xl" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 w-full">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex flex-col items-center text-center space-y-10"
        >
          {/* Status Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/5 backdrop-blur-sm"
          >
            <Zap className="h-4 w-4 text-primary" />
            <span className="font-mono text-xs text-primary tracking-wider">
              FULL STACK DEVELOPER
            </span>
          </motion.div>

          {/* Main Heading */}
          <div className="space-y-6 max-w-4xl">
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight tracking-tight">
              <span className="text-foreground">Hi, </span>
              <span className="text-primary">my name is Braian Paez</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              I'm a degree in Computer Science (UNSL). I specialize in building robust and scalable solutions, combining academic rigor with an agile mindset for teamwork and solving complex technical problems.
            </p>
          </div>

          {/* Actions & Stats Group */}
          <div className="flex flex-col lg:flex-row items-center justify-center gap-12 w-full">
            {/* CTA Buttons */}
            <div className="flex flex-wrap justify-center gap-6">
              <a
                href="#projects"
                className="group relative inline-flex items-center gap-2 px-8 py-4 rounded-xl border-2 border-primary bg-primary/10 text-primary font-mono text-sm tracking-wider transition-all duration-300 hover:bg-primary hover:text-primary-foreground hover:shadow-[0_0_30px_rgba(0,212,255,0.4)]"
              >
                <Rocket className="h-4 w-4" />
                VIEW PROJECTS
                <div className="absolute inset-0 rounded-xl bg-primary/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-xl border border-border bg-secondary/50 text-foreground font-mono text-sm tracking-wider transition-all duration-300 hover:border-accent hover:text-accent"
              >
                <Code2 className="h-4 w-4" />
                GET IN TOUCH
              </a>
            </div>

            {/* Quick Stats */}
            <div className="flex flex-wrap justify-center gap-12">
              {[
                { value: "5+", label: "Projects" },
                { value: "1+", label: "Years Exp" },
              ].map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                  className="text-center"
                >
                  <div className="font-mono text-4xl font-bold text-primary">{stat.value}</div>
                  <div className="font-mono text-xs text-muted-foreground tracking-wider uppercase">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 1.5 }}
            className="pt-4"
          >
            <a href="#skills" className="flex flex-col items-center gap-2 group">
              <span className="font-mono text-xs text-muted-foreground tracking-wider group-hover:text-primary transition-colors">
                SCROLL
              </span>
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 1.5, repeat: Number.POSITIVE_INFINITY }}
              >
                <ChevronDown className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
              </motion.div>
            </a>
          </motion.div>

        </motion.div>
      </div>


    </section>
  );
}
