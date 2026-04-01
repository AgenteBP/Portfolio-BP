"use client";

import { motion } from "framer-motion";
import { Activity } from "lucide-react";

const skills = [
  { name: "Java", shortName: "JA", level: 100, color: "#f89820" },
  { name: "JavaScript", shortName: "JS", level: 100, color: "#f7df1e" },
  { name: "React", shortName: "RE", level: 50, color: "#00d4ff" },
  { name: "PHP", shortName: "PH", level: 100, color: "#68a063" },
  { name: "Python", shortName: "PY", level: 60, color: "#3178c6" },
  { name: "SQL", shortName: "DB", level: 100, color: "#f22c3d" },
];

const additionalSystems = [
  "Spring Boot",
  "Node.js",
  "CodeIgniter",
  "MySQL",
  "PostgreSQL",
  "SQL Oracle",
  "HTML5/CSS3",
  "Docker",
  "Git/GitHub",
  "TypeScript",
  "Tailwind",
];

function RadialGauge({
  skill,
  index,
}: {
  skill: { name: string; shortName: string; level: number; color: string };
  index: number;
}) {
  const radius = 45;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (skill.level / 100) * circumference;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true }}
      className="group relative"
    >
      <div className="relative p-6 rounded-2xl border border-border/50 bg-card/50 backdrop-blur-sm transition-all duration-300 hover:border-primary/30 hover:bg-card/80 hover:shadow-[0_0_30px_rgba(0,212,255,0.1)]">
        {/* Corner Accents */}
        <div className="absolute top-0 left-0 w-4 h-4 border-t border-l border-primary/30 rounded-tl-2xl" />
        <div className="absolute top-0 right-0 w-4 h-4 border-t border-r border-primary/30 rounded-tr-2xl" />
        <div className="absolute bottom-0 left-0 w-4 h-4 border-b border-l border-primary/30 rounded-bl-2xl" />
        <div className="absolute bottom-0 right-0 w-4 h-4 border-b border-r border-primary/30 rounded-br-2xl" />

        <div className="flex flex-col items-center">
          {/* Gauge */}
          <div className="relative w-32 h-32">
            <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
              {/* Background Track */}
              <circle
                cx="60"
                cy="60"
                r={radius}
                fill="none"
                stroke="currentColor"
                strokeWidth="8"
                className="text-secondary"
              />
              {/* Tick Marks */}
              {[...Array(12)].map((_, i) => (
                <line
                  key={i}
                  x1="60"
                  y1="8"
                  x2="60"
                  y2="12"
                  stroke="currentColor"
                  strokeWidth="1"
                  className="text-border"
                  transform={`rotate(${i * 30} 60 60)`}
                />
              ))}
              {/* Progress Arc */}
              <motion.circle
                cx="60"
                cy="60"
                r={radius}
                fill="none"
                stroke={skill.color}
                strokeWidth="8"
                strokeLinecap="round"
                strokeDasharray={circumference}
                initial={{ strokeDashoffset: circumference }}
                whileInView={{ strokeDashoffset: offset }}
                transition={{ duration: 1.5, delay: 0.2 + index * 0.1, ease: "easeOut" }}
                viewport={{ once: true }}
                style={{
                  filter: `drop-shadow(0 0 8px ${skill.color}50)`,
                }}
              />
            </svg>

            {/* Center Value (Acronym instead of percentage) */}
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <motion.span
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.3, delay: 0.5 + index * 0.1 }}
                viewport={{ once: true }}
                className="font-mono text-2xl font-bold tracking-widest"
                style={{ color: skill.color }}
              >
                {skill.shortName}
              </motion.span>
            </div>
          </div>

          {/* Skill Name */}
          <div className="mt-4 text-center">
            <h3 className="font-mono text-sm font-semibold text-foreground tracking-wider uppercase">
              {skill.name}
            </h3>
            {/* <div className="flex items-center justify-center gap-1 mt-1">
              <Activity className="h-3 w-3 text-primary" />
              <span className="font-mono text-[10px] text-muted-foreground">ACTIVE NODE</span>
            </div> */}
          </div>
        </div>

        {/* Hover Glow Effect */}
        <div
          className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10"
          style={{
            background: `radial-gradient(circle at center, ${skill.color}10, transparent 70%)`,
          }}
        />
      </div>
    </motion.div>
  );
}

export function Skills() {
  return (
    <section id="skills" className="relative py-24 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-30">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, rgba(0,212,255,0.15) 1px, transparent 0)`,
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/5 backdrop-blur-sm mb-6">
            <Activity className="h-4 w-4 text-primary" />
            <span className="font-mono text-xs text-primary tracking-wider">
              SECTION SKILLS
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Technical <span className="text-primary">Proficiency</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Technology ecosystem and tools integrated into my daily development workflow.
          </p>
        </motion.div>

        {/* Skills Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 lg:gap-6">
          {skills.map((skill, index) => (
            <RadialGauge key={skill.name} skill={skill} index={index} />
          ))}
        </div>

        {/* Additional Tech Stack */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <p className="font-mono text-xs text-muted-foreground tracking-wider mb-4 uppercase">
            Additional Systems & Frameworks
          </p>
          <div className="flex flex-wrap justify-center gap-2 max-w-3xl mx-auto">
            {additionalSystems.map((tech) => (
              <span
                key={tech}
                className="px-3 py-1.5 rounded-lg border border-border bg-secondary/50 font-mono text-xs text-muted-foreground hover:border-primary/30 hover:text-primary hover:shadow-[0_0_15px_rgba(0,212,255,0.2)] transition-all duration-300 cursor-default"
              >
                {tech}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}