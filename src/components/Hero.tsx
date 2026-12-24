"use client";

import React, { useState } from "react";
import Image from "next/image";
import { PERSONAL_INFO } from "@/data/portfolioData";
import { IconGithub, IconLinkedin, IconTerminal, IconDownload, IconCheckCircle } from "./Icons";

interface HeroProps {
  onOpenCV: () => void;
  onSelectProject: (projectId: string) => void;
}

export default function Hero({ onOpenCV, onSelectProject }: HeroProps) {
  const [terminalTab, setTerminalTab] = useState<"audit" | "microservices">("audit");

  return (
    <section id="hero" className="relative min-h-screen pt-28 pb-16 lg:pt-36 lg:pb-24 flex items-center overflow-hidden">
      {/* Background Lighting Meshes */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-indigo-600/15 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/3 left-1/4 w-[350px] h-[250px] bg-cyan-500/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[400px] h-[300px] bg-violet-600/10 rounded-full blur-[130px] pointer-events-none" />

      {/* Grid Overlay */}
      <div className="absolute inset-0 bg-grid-pattern opacity-40 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Bio & Core Pitch */}
          <div className="lg:col-span-7 flex flex-col items-start space-y-6">
            
            {/* Status Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-950/60 border border-indigo-500/30 text-indigo-300 text-xs sm:text-sm font-medium shadow-sm backdrop-blur-md">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span>Available from <strong className="text-white">15 December</strong> · 6-Month Internship</span>
            </div>

            {/* Main Headline with Portrait */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-5">
              <div className="relative shrink-0 group">
                <div className="absolute -inset-1 rounded-2xl bg-gradient-to-tr from-indigo-500 via-violet-500 to-cyan-400 blur opacity-45 group-hover:opacity-75 transition duration-500" />
                <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-2xl p-[2px] bg-gradient-to-tr from-indigo-500 via-indigo-400 to-cyan-400 shadow-xl">
                  <div className="relative w-full h-full rounded-[14px] overflow-hidden bg-slate-100">
                    <Image
                      src={PERSONAL_INFO.avatar}
                      alt={PERSONAL_INFO.name}
                      fill
                      priority
                      sizes="(max-width: 640px) 96px, 112px"
                      className="object-cover object-top"
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-1.5">
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.08]">
                  Hi, I&apos;m <span className="gradient-text-accent">{PERSONAL_INFO.name}</span>
                </h1>
                <p className="text-lg sm:text-xl lg:text-2xl font-semibold text-slate-300">
                  Software Architecture Student & Full-Stack Developer
                </p>
              </div>
            </div>

            {/* Description Paragraph */}
            <p className="text-slate-400 text-base sm:text-lg leading-relaxed max-w-2xl">
              Final-year engineering student at <strong className="text-slate-200">ESPRIT</strong> with hands-on 
              delivery experience across <strong className="text-indigo-300">six internships</strong>. 
              Specializing in resilient <strong className="text-slate-200">Spring Boot Microservices</strong>, 
              <strong className="text-slate-200"> Angular</strong>, <strong className="text-slate-200">Flutter mobile apps</strong>, 
              and <strong className="text-emerald-400">CI/CD Pre-Production Security & Audit Gates</strong> (built at Vermeg).
            </p>

            {/* Quick Metrics Badges */}
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/[0.08] text-xs text-slate-300">
                <span className="text-indigo-400 font-bold">6</span> Internships
              </div>
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/[0.08] text-xs text-slate-300">
                <span className="text-cyan-400 font-bold">8+</span> Delivered Projects
              </div>
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/[0.08] text-xs text-slate-300">
                <span className="text-emerald-400 font-bold">ESPRIT</span> Graduating 2027
              </div>
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/[0.08] text-xs text-slate-300">
                <span className="text-amber-400 font-bold">Très Bien</span> ISET Distinction
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#projects"
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-indigo-600 via-indigo-500 to-cyan-500 hover:from-indigo-500 hover:to-cyan-400 text-white font-semibold text-sm shadow-lg shadow-indigo-600/30 transition-all hover:scale-[1.02] flex items-center gap-2 group"
              >
                <span>View Engineered Projects</span>
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </a>

              <button
                onClick={onOpenCV}
                className="px-5 py-3 rounded-xl bg-white/5 hover:bg-white/10 text-slate-200 border border-white/10 hover:border-indigo-400/50 font-semibold text-sm transition-all hover:scale-[1.02] flex items-center gap-2"
              >
                <IconDownload className="w-4 h-4 text-indigo-400" />
                <span>View & Print CV</span>
              </button>

              <div className="flex items-center gap-2 pl-1">
                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white border border-white/10 transition-colors"
                  aria-label="GitHub"
                  title="View GitHub Profile"
                >
                  <IconGithub className="w-4 h-4" />
                </a>
                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white border border-white/10 transition-colors"
                  aria-label="LinkedIn"
                  title="View LinkedIn Profile"
                >
                  <IconLinkedin className="w-4 h-4" />
                </a>
              </div>
            </div>

          </div>

          {/* Right Column: Live Interactive Tech Terminal */}
          <div className="lg:col-span-5">
            <div className="relative group">
              {/* Outer decorative ambient glow */}
              <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-cyan-500 rounded-2xl blur-lg opacity-30 group-hover:opacity-50 transition duration-500" />

              <div className="relative rounded-2xl bg-[#090d16] border border-white/15 overflow-hidden shadow-2xl">
                
                {/* Terminal Header */}
                <div className="flex items-center justify-between px-4 py-3 bg-[#0c1220] border-b border-white/10">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-red-500/80 inline-block" />
                    <span className="w-3 h-3 rounded-full bg-yellow-500/80 inline-block" />
                    <span className="w-3 h-3 rounded-full bg-green-500/80 inline-block" />
                    <span className="text-xs text-slate-400 font-mono ml-2 flex items-center gap-1.5">
                      <IconTerminal className="w-3.5 h-3.5 text-indigo-400" />
                      aroussi-dev-console
                    </span>
                  </div>

                  {/* Terminal Tabs */}
                  <div className="flex items-center gap-1 bg-black/40 p-1 rounded-lg border border-white/5 text-[11px] font-mono">
                    <button
                      onClick={() => setTerminalTab("audit")}
                      className={`px-2.5 py-1 rounded transition-colors ${
                        terminalTab === "audit"
                          ? "bg-indigo-600/80 text-white font-medium"
                          : "text-slate-400 hover:text-slate-200"
                      }`}
                    >
                      Audit Engine
                    </button>
                    <button
                      onClick={() => setTerminalTab("microservices")}
                      className={`px-2.5 py-1 rounded transition-colors ${
                        terminalTab === "microservices"
                          ? "bg-indigo-600/80 text-white font-medium"
                          : "text-slate-400 hover:text-slate-200"
                      }`}
                    >
                      Microservices
                    </button>
                  </div>
                </div>

                {/* Terminal Content */}
                <div className="p-4 sm:p-5 font-mono text-xs sm:text-[13px] leading-relaxed text-slate-300 min-h-[340px] flex flex-col justify-between">
                  {terminalTab === "audit" ? (
                    <div className="space-y-3">
                      <div className="text-slate-500 flex items-center justify-between">
                        <span># Vermeg Pre-Production Readiness Gate</span>
                        <span className="text-[10px] px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-400 font-sans">
                          GATE PASSED
                        </span>
                      </div>

                      <div className="text-cyan-400">
                        $ ./audit-agent probe --target=spring-boot-prod
                      </div>

                      <div className="text-slate-400 space-y-1 pl-2 border-l border-white/10">
                        <div className="flex items-center gap-1.5 text-slate-300">
                          <IconCheckCircle className="w-3.5 h-3.5 text-emerald-400" />
                          <span>Connecting read-only collector agent via REST...</span>
                        </div>
                        <div className="text-slate-400">→ Spring Security tokens verified [200 OK]</div>
                        <div className="text-slate-400">→ Executing 14 modular rule classes...</div>
                      </div>

                      {/* Rule Checks Breakdown */}
                      <div className="bg-black/40 rounded-lg p-2.5 space-y-1.5 border border-white/5 text-[11px]">
                        <div className="flex justify-between items-center text-slate-300">
                          <span>[Rule 01] TLS 1.3 Cipher Suites</span>
                          <span className="text-emerald-400 font-bold">COMPLIANT</span>
                        </div>
                        <div className="flex justify-between items-center text-slate-300">
                          <span>[Rule 02] DB Connection Pool Limits</span>
                          <span className="text-emerald-400 font-bold">COMPLIANT</span>
                        </div>
                        <div className="flex justify-between items-center text-slate-300">
                          <span>[Rule 03] JVM Heap & GC Configuration</span>
                          <span className="text-emerald-400 font-bold">OPTIMIZED</span>
                        </div>
                        <div className="flex justify-between items-center text-slate-300">
                          <span>[Rule 04] Actuator Endpoints Exposure</span>
                          <span className="text-emerald-400 font-bold">SECURED</span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-1 text-[11px]">
                        <span className="text-emerald-400 font-semibold">
                          ✔ 14/14 Rules Validated · 0 Critical Anomalies
                        </span>
                        <button
                          onClick={() => onSelectProject("deployment-readiness-checker")}
                          className="text-indigo-400 hover:text-indigo-300 underline underline-offset-2"
                        >
                          Details →
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      <div className="text-slate-500 flex items-center justify-between">
                        <span># ESPRIT Formini Platform Topology</span>
                        <span className="text-[10px] px-1.5 py-0.5 rounded bg-indigo-500/20 text-indigo-300 font-sans">
                          RUNNING (6/6)
                        </span>
                      </div>

                      <div className="text-cyan-400">
                        $ docker compose ps --status=healthy
                      </div>

                      <div className="bg-black/40 rounded-lg p-2.5 space-y-2 border border-white/5 text-[11px]">
                        <div className="flex justify-between items-center text-slate-300">
                          <span className="text-indigo-300">eureka-discovery-server:8761</span>
                          <span className="text-emerald-400">UP</span>
                        </div>
                        <div className="flex justify-between items-center text-slate-300">
                          <span className="text-indigo-300">api-gateway-service:8080</span>
                          <span className="text-emerald-400">ROUTING</span>
                        </div>
                        <div className="flex justify-between items-center text-slate-300">
                          <span className="text-indigo-300">auth-spring-security:8081</span>
                          <span className="text-emerald-400">JWT ACTIVE</span>
                        </div>
                        <div className="flex justify-between items-center text-slate-300">
                          <span className="text-indigo-300">course-ai-evaluation:8082</span>
                          <span className="text-emerald-400">HEALTHY</span>
                        </div>
                        <div className="flex justify-between items-center text-slate-300">
                          <span className="text-indigo-300">angular-frontend-client:4200</span>
                          <span className="text-emerald-400">COMPILED</span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-1 text-[11px]">
                        <span className="text-cyan-400 font-semibold">
                          Telemetry: Jenkins CI/CD + Grafana Live
                        </span>
                        <button
                          onClick={() => onSelectProject("esprit-formini-microservices")}
                          className="text-indigo-400 hover:text-indigo-300 underline underline-offset-2"
                        >
                          Details →
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Terminal Footer status */}
                  <div className="pt-3 border-t border-white/10 flex items-center justify-between text-[11px] text-slate-500">
                    <span className="flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                      Host: Vermeg & ESPRIT Dockerized Stacks
                    </span>
                    <span>Ready for CI/CD Gates</span>
                  </div>
                </div>

              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
