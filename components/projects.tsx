"use client";

import { motion } from "framer-motion";
import { ExternalLink, Github, Lock, Navigation, Play } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

const projects = [
  {
    title: "Apoyo a la Elección de una Carrera Universitaria en Informática de la UNSL",
    description: "This is my final project for my Bachelor's Degree in Computer Science, a vocational test for students to gain greater clarity and satisfaction in choosing their computer science career offered by the National University of San Luis. It works through a scoring system ranging from 1 to 10 that students select based on their tastes and preferences.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=500&fit=crop",
    tags: ["HTML", "CSS", "Javascript", "Java", "Spring Boot", "MySQL", "Docker"],
    liveUrl: "https://testvocacionalunsl.netlify.app/",
    githubUrls: [
      { label: "Frontend", url: "https://github.com/AgenteBP/TestVocacional-FrontEnd.git" },
      { label: "Backend", url: "https://github.com/AgenteBP/TestVocacional-BackEnd.git" }
    ],
    status: "LIVE",
  },
  {
    title: "Apoyo a la Elección de una Carrera Universitaria en Informática de la UNSL (Old Version)",
    description: "This is a preliminary version of the final project for my Bachelor's Degree in Computer Science, a vocational test for students to gain greater clarity and satisfaction when choosing their career in computer science, offered by the National University of San Luis. It works by using a decision tree, where the student must select between the YES or NO option depending on the question based on their tastes and preferences.",
    image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&h=500&fit=crop",
    tags: ["HTML", "CSS", "Javascript", "Java", "Spring Boot", "MySQL", "Docker"],
    // liveUrl: "#",
    githubUrls: [
      { label: "Frontend", url: "https://github.com/AgenteBP/TestVocacional-FrontEnd-OldVersion.git" },
      { label: "Backend", url: "https://github.com/AgenteBP/TestVocacional-BackEnd-OldVersion.git" }
    ],
    status: "BETA",
  },
  {
    title: "MercadoLibre Clone - Backend",
    description: "This is a small Mercado Libre clone that I made in Spring Boot. It consists of a CRUD with login, simulating purchases and sales.",
    image: "https://images.unsplash.com/photo-1518432031352-d6fc5c10da5a?w=800&h=500&fit=crop",
    tags: ["Javascript", "Java", "Spring Boot", "MySQL"],
    // liveUrl: "#",
    githubUrls: [{ label: "Repository", url: "https://github.com/AgenteBP/mercadolibre_back.git" }],
    status: "LIVE",
  },
  {
    title: "AppWeather",
    description: "This is an exercise I did to test the React framework together with Spring Boot. It consists of a small application to check the weather in a city by consuming another API.",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=500&fit=crop",
    tags: ["React", "Java", "Spring Boot"],
    // liveUrl: "#",
    githubUrls: [
      { label: "Frontend", url: "https://github.com/AgenteBP/AppWeather_FrontEnd.git" },
      { label: "Backend", url: "https://github.com/AgenteBP/ApiWeather-BackEnd.git" }
    ],
    status: "BETA",
  },
  {
    title: "Mantenimiento de transformadores en Edesal SA",
    description: "A full-stack web application developed to manage technical maintenance for power transformers across San Luis. The system automates the tracking of inspections, cleanings, and replacements, featuring a notification engine for upcoming deadlines. It generates detailed compliance reports and performance metrics, with a mobile-first design that enables utility workers to log tasks remotely from the field.",
    image: "/images/edesal_splash_small.png",
    tags: ["HTML", "CSS", "Bootstrap", "Javascript", "Java 8", "SQL Oracle"],
    // liveUrl: "#",
    githubUrls: [],
    isPrivate: true,
    status: "LIVE",
  },
  {
    title: "Sistema de almacen en Edesal SA",
    description: "A full-stack enterprise solution designed to track technical materials and streamline warehouse operations. The system manages real-time stock levels, internal material requests, and inter-warehouse transfers. I implemented a role-based access control (RBAC) architecture to ensure data integrity across different departments and storage facilities, optimizing the logistics workflow for utility maintenance teams.",
    image: "/images/edesal_splash_small.png",
    tags: ["HTML", "CSS", "Bootstrap", "Javascript", "Java 8", "SQL Oracle"],
    // liveUrl: "#",
    githubUrls: [],
    isPrivate: true,
    status: "LIVE",
  },
  {
    title: "Sistema de gestion de proveedores en Edesal SA",
    description: "Collaborated on the full-stack development of a B2B platform for vendor administration and oversight. I led the backend architecture using Spring Boot, implementing a robust security layer with Spring Security and JSON Web Tokens (JWT) for secure session and role management. On the frontend, I contributed to building dynamic and responsive user interfaces with React and Tailwind CSS, backed by efficient data persistence in MySQL.",
    image: "/images/edesal_splash_small.png",
    tags: ["React", "Tailwind CSS", "Java 21", "Spring Boot", "MySQL", "JWT", "Spring Security"],
    // liveUrl: "#",
    githubUrls: [],
    isPrivate: true,
    status: "LIVE",
  },
];

function ProjectCard({
  project,
  index,
}: {
  project: (typeof projects)[0];
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      viewport={{ once: true }}
      className="group relative"
    >
      <div className="relative h-full rounded-2xl border border-border/50 bg-card/50 backdrop-blur-sm overflow-hidden transition-all duration-500 hover:border-primary/50 hover:shadow-[0_0_40px_rgba(0,212,255,0.15)]">
        {/* Metallic Border Effect */}
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/10 via-transparent to-accent/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

        {/* Image Section */}
        <div className="relative h-48 overflow-hidden">
          <img
            src={project.image || "/placeholder.svg"}
            alt={project.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent" />

          {/* Status Badge */}
          <div className="absolute top-4 left-4">
            <div
              className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-mono tracking-wider ${project.status === "LIVE"
                ? "bg-green-500/20 text-green-400 border border-green-500/30"
                : "bg-accent/20 text-accent border border-accent/30"
                }`}
            >
              <span className="relative flex h-1.5 w-1.5">
                <span
                  className={`absolute inline-flex h-full w-full animate-ping rounded-full opacity-75 ${project.status === "LIVE" ? "bg-green-400" : "bg-accent"
                    }`}
                />
                <span
                  className={`relative inline-flex h-1.5 w-1.5 rounded-full ${project.status === "LIVE" ? "bg-green-500" : "bg-accent"
                    }`}
                />
              </span>
              {project.status}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <TooltipProvider>
              {project.githubUrls.map((github, i) => (
                <Tooltip key={i}>
                  <TooltipTrigger asChild>
                    <a
                      href={github.url}
                      className="p-2 rounded-lg border border-border/50 bg-card/80 backdrop-blur-sm text-muted-foreground hover:text-primary hover:border-primary/50 transition-colors"
                    >
                      <Github className="h-4 w-4" />
                    </a>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>{github.label || "Github Repository"}</p>
                  </TooltipContent>
                </Tooltip>
              ))}
            </TooltipProvider>
            {project.liveUrl && !project.isPrivate && (
              <a
                href={project.liveUrl}
                className="p-2 rounded-lg border border-border/50 bg-card/80 backdrop-blur-sm text-muted-foreground hover:text-primary hover:border-primary/50 transition-colors"
              >
                <ExternalLink className="h-4 w-4" />
              </a>
            )}
          </div>
        </div>

        {/* Content Section */}
        <div className="relative p-6">
          <h3 className="font-mono text-lg font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
            {project.title}
          </h3>
          <p className="text-sm text-muted-foreground leading-relaxed mb-4">
            {project.description}
          </p>

          {/* Tech Tags */}
          <div className="flex flex-wrap gap-2 mb-6">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="flex items-center gap-1 px-2 py-1 rounded-md border border-border bg-secondary/50 font-mono text-xs text-muted-foreground"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-primary/50" />
                {tag}
              </span>
            ))}
          </div>

          {/* Launch Button */}
          {project.isPrivate ? (
            <div
              className="group/btn relative flex items-center justify-center gap-2 w-full py-3 rounded-xl border-2 border-muted/30 bg-muted/5 text-muted-foreground font-mono text-sm tracking-wider cursor-default"
            >
              <Lock className="h-4 w-4" />
              PROJECT PRIVATE
            </div>
          ) : (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group/btn relative flex items-center justify-center gap-2 w-full py-3 rounded-xl border-2 border-primary/50 bg-primary/5 text-primary font-mono text-sm tracking-wider transition-all duration-300 hover:bg-primary hover:text-primary-foreground hover:shadow-[0_0_20px_rgba(0,212,255,0.4)]"
            >
              <Play className="h-4 w-4" />
              LAUNCH
              <div className="absolute inset-0 rounded-xl border border-primary opacity-0 group-hover/btn:opacity-100 animate-pulse" />
            </a>
          )}
        </div>

        {/* Bottom Accent Line */}
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      </div>
    </motion.div>
  );
}

export function Projects() {
  return (
    <section id="projects" className="relative py-24 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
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
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-accent/30 bg-accent/5 backdrop-blur-sm mb-6">
            <Navigation className="h-4 w-4 text-accent" />
            <span className="font-mono text-xs text-accent tracking-wider">
              NAVIGATION SYSTEM
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Featured <span className="text-primary">Projects</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Explore a curated selection of high-performance applications and systems.
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>


      </div>
    </section>
  );
}
