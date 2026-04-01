"use client";

import { motion } from "framer-motion";
import { Gauge } from "lucide-react";

export function Footer() {
  return (
    <footer className="relative py-12 border-t border-border/50">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-t from-card/50 to-transparent" />

      <div className="relative z-10 mx-auto max-w-7xl px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <motion.a
            href="#home"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="flex items-center gap-2 group"
          >
            <div className="relative">
              <div className="absolute inset-0 rounded-full bg-primary/20 blur-md group-hover:bg-primary/40 transition-all duration-300" />
              <div className="relative flex h-8 w-8 items-center justify-center rounded-full border border-primary/50 bg-card">
                <Gauge className="h-4 w-4 text-primary" />
              </div>
            </div>
            <span className="font-mono text-sm font-bold tracking-wider text-foreground">
              DEV<span className="text-primary">DRIVE</span>
            </span>
          </motion.a>

          {/* Copyright */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
            className="flex items-center gap-4"
          >
            <div className="h-px w-12 bg-gradient-to-r from-transparent to-border hidden md:block" />
            <p className="font-mono text-xs text-muted-foreground tracking-wider">
              © {new Date().getFullYear()} DEVDRIVE. ALL SYSTEMS OPERATIONAL.
            </p>
            <div className="h-px w-12 bg-gradient-to-l from-transparent to-border hidden md:block" />
          </motion.div>

          {/* Status */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
            className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-green-500/30 bg-green-500/10"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
            </span>
            <span className="font-mono text-xs text-green-400">SYSTEM ONLINE</span>
          </motion.div>
        </div>
      </div>
    </footer>
  );
}
