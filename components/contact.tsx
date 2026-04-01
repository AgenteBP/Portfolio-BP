"use client";

import React from "react"

import { useState } from "react";
import { motion } from "framer-motion";
import { Check, Copy, Github, Linkedin, Mail, Radio } from "lucide-react";

const socialLinks = [
  { icon: Github, label: "GitHub", href: "https://github.com/AgenteBP", color: "#ffffff" },
  { icon: Linkedin, label: "LinkedIn", href: "https://www.linkedin.com/in/braian-paez-9891b6306/", color: "#0077b5" },
];

export function Contact() {

  const [copied, setCopied] = useState(false);

  const email = "braianpaez1023@gmail.com";

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy email: ", err);
    }
  };



  return (
    <section id="contact" className="relative py-24 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `
              linear-gradient(rgba(0,212,255,0.05) 1px, transparent 1px),
              linear-gradient(90deg, rgba(0,212,255,0.05) 1px, transparent 1px)
            `,
            backgroundSize: "30px 30px",
          }}
        />
        <div className="absolute top-1/3 left-1/4 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/3 right-1/4 w-64 h-64 bg-accent/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto max-w-4xl px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/5 backdrop-blur-sm mb-6">
            <Radio className="h-4 w-4 text-primary" />
            <span className="font-mono text-xs text-primary tracking-wider">
              COMMUNICATION LINK
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Establish <span className="text-primary">Connection</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto leading-relaxed">
            Ready to collaborate on your next project?
          </p>
        </motion.div>

        {/* Contact Form */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <div className="relative rounded-2xl border border-border/50 bg-card/50 backdrop-blur-sm p-8 lg:p-10">
            {/* Terminal Header */}
            <div className="flex items-center gap-3 mb-8 pb-4 border-b border-border">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-500/80" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                <div className="w-3 h-3 rounded-full bg-green-500/80" />
              </div>
              <div className="flex-1 text-center">
                <span className="font-mono text-xs text-muted-foreground tracking-wider">
                  SECURE TRANSMISSION TERMINAL
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
                </span>
                <span className="font-mono text-xs text-green-400">READY</span>
              </div>
            </div>

            {/* Contact Content Container */}
            <div className="flex flex-col items-center justify-center space-y-12">
              <div className="text-center space-y-4">
                <p className="font-mono text-xs text-muted-foreground tracking-widest uppercase">
                  ACTIVE COMMUNICATION CHANNELS
                </p>
                <h3 className="text-2xl font-bold text-foreground">
                  Initialize <span className="text-primary">Direct Uplink</span>
                </h3>
              </div>

              {/* Main Email Action */}
              <div className="w-full max-w-md mx-auto">
                <button
                  onClick={handleCopyEmail}
                  className="group relative w-full flex items-center justify-between px-6 py-5 rounded-2xl border border-primary/20 bg-primary/5 backdrop-blur-md transition-all duration-500 hover:border-primary/50 hover:bg-primary/10 hover:shadow-[0_0_30px_rgba(0,212,255,0.15)] overflow-hidden"
                >
                  <div className="flex items-center gap-4">
                    <div className="p-3 rounded-xl bg-primary/20 text-primary group-hover:scale-110 transition-transform duration-500">
                      <Mail className="h-5 w-5" />
                    </div>
                    <div className="text-left">
                      <p className="font-mono text-[10px] text-muted-foreground tracking-tighter mb-0.5">ESTABLISH_EMAIL_PROTOCOL</p>
                      <span className="font-mono text-sm sm:text-base text-foreground font-medium">{email}</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-center h-10 w-10 rounded-xl border border-border group-hover:border-primary/30 group-hover:bg-primary/5 transition-all duration-500">
                    {copied ? (
                      <Check className="h-5 w-5 text-green-500" />
                    ) : (
                      <Copy className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
                    )}
                  </div>

                  {/* Tooltip Overlay */}
                  <div className={`absolute inset-0 flex items-center justify-center bg-primary/90 pointer-events-none transition-all duration-500 ${copied ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
                    <span className="font-mono text-xs font-bold text-primary-foreground tracking-widest">TRANSMISSION COPIED</span>
                  </div>

                  {/* Glow Effect */}
                  <div className="absolute -inset-px rounded-2xl bg-gradient-to-r from-primary/0 via-primary/10 to-primary/0 opacity-0 group-hover:opacity-100 transition-opacity duration-1000 animate-pulse pointer-events-none" />
                </button>
              </div>

              {/* Alternative Channels */}
              <div className="flex flex-col items-center gap-6 w-full max-w-md">
                <div className="flex items-center gap-4 w-full">
                  <div className="h-px flex-1 bg-gradient-to-r from-transparent via-border to-transparent" />
                  <span className="font-mono text-[10px] text-muted-foreground tracking-widest uppercase">OR VIA NETWORK</span>
                  <div className="h-px flex-1 bg-gradient-to-r from-transparent via-border to-transparent" />
                </div>

                <div className="flex justify-center gap-6">
                  {socialLinks.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group relative flex flex-col items-center gap-2 p-4 rounded-2xl border border-border bg-card/30 backdrop-blur-sm transition-all duration-500 hover:border-primary/50 hover:bg-primary/5 hover:-translate-y-1 hover:shadow-[0_10px_30px_-10px_rgba(0,212,255,0.3)]"
                      aria-label={social.label}
                    >
                      <div className="p-2 rounded-lg bg-secondary/50 text-muted-foreground group-hover:text-primary transition-colors duration-500">
                        <social.icon className="h-6 w-6" />
                      </div>
                      <span className="font-mono text-[10px] text-muted-foreground group-hover:text-foreground transition-colors">{social.label}</span>

                      {/* Accent Dot */}
                      <div className="absolute top-2 right-2 w-1.5 h-1.5 rounded-full bg-primary/20 group-hover:bg-primary animate-pulse transition-colors" />
                    </a>
                  ))}
                </div>
              </div>
            </div> {/* End of Contact Content Container */}
            {/* Corner Decorations */}
            <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-primary/30 rounded-tl-2xl" />
            <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-primary/30 rounded-tr-2xl" />
            <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-primary/30 rounded-bl-2xl" />
            <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-primary/30 rounded-br-2xl" />
          </div> {/* End of Terminal Div */}
        </motion.div>
      </div>
    </section>
  );
}
