"use client";

import React, { useState } from "react";
import { SKILL_CATEGORIES } from "@/data/portfolioData";
import { IconServer, IconLayout, IconCloud, IconDatabase, IconShield, IconCode, IconTerminal } from "./Icons";

export default function SkillsSection() {
  const [activeCategoryIndex, setActiveCategoryIndex] = useState(0);

  const getCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case "server":
        return <IconServer className="w-5 h-5" />;
      case "layout":
        return <IconLayout className="w-5 h-5" />;
      case "cloud":
        return <IconCloud className="w-5 h-5" />;
      case "database":
        return <IconDatabase className="w-5 h-5" />;
      case "shield":
        return <IconShield className="w-5 h-5" />;
      default:
        return <IconCode className="w-5 h-5" />;
    }
  };

  const currentCategory = SKILL_CATEGORIES[activeCategoryIndex];

  return (
    <section id="skills" className="py-20 lg:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-semibold tracking-wider uppercase">
            <IconCode className="w-3.5 h-3.5" />
            Engineering Competencies
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Technical <span className="gradient-text-accent">Skills & Stack</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-400">
            A battle-tested full-stack toolkit spanning distributed microservices, reactive frontends, 
            mobile applications, and automated CI/CD security delivery.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex items-center justify-start lg:justify-center gap-2 overflow-x-auto pb-4 scrollbar-none mb-10">
          {SKILL_CATEGORIES.map((cat, idx) => (
            <button
              key={cat.title}
              onClick={() => setActiveCategoryIndex(idx)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-all duration-200 ${
                activeCategoryIndex === idx
                  ? "bg-indigo-600 text-white shadow-lg shadow-indigo-600/30 scale-105"
                  : "bg-white/[0.03] text-slate-400 hover:text-white hover:bg-white/[0.07] border border-white/5"
              }`}
            >
              {getCategoryIcon(cat.iconName)}
              <span>{cat.title}</span>
            </button>
          ))}
        </div>

        {/* Main Content: Category Details & Skills Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Domain Overview Card */}
          <div className="lg:col-span-5 glass-card rounded-3xl p-6 sm:p-8 border border-white/10 space-y-6">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-2xl bg-indigo-600/20 text-indigo-400 border border-indigo-500/30">
                {getCategoryIcon(currentCategory.iconName)}
              </div>
              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-white">
                  {currentCategory.title}
                </h3>
                <span className="text-xs text-indigo-400 font-medium">
                  {currentCategory.skills.length} Core Technologies
                </span>
              </div>
            </div>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              {currentCategory.description}
            </p>

            {/* Quick Domain Highlights */}
            <div className="space-y-3 pt-2 border-t border-white/10">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                Key Production Milestones
              </span>
              <ul className="space-y-2 text-xs sm:text-sm text-slate-300">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                  <span>Production-tested in commercial and academic environments</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
                  <span>Integrated with automated testing and CI/CD pipelines</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  <span>Strict focus on code quality, scalability, and security gates</span>
                </li>
              </ul>
            </div>

            {/* Terminal snippet */}
            <div className="rounded-2xl bg-[#090d16] p-4 border border-white/10 font-mono text-[11px] text-slate-400 space-y-1">
              <div className="flex items-center justify-between text-slate-500 pb-1 border-b border-white/5">
                <span className="flex items-center gap-1">
                  <IconTerminal className="w-3 h-3 text-indigo-400" />
                  stack-verification.sh
                </span>
                <span className="text-emerald-400">PASSED</span>
              </div>
              <p className="text-indigo-300 pt-1">
                $ mvn verify -Dtest=ReadinessCheckTest
              </p>
              <p className="text-slate-400">
                Tests run: 28, Failures: 0, Errors: 0, Skipped: 0
              </p>
              <p className="text-emerald-400 font-bold">
                [INFO] BUILD SUCCESS
              </p>
            </div>
          </div>

          {/* Right Column: Skills Progress Bars & Badges */}
          <div className="lg:col-span-7 glass-card rounded-3xl p-6 sm:p-8 border border-white/10 space-y-5">
            <h4 className="text-base sm:text-lg font-bold text-white flex items-center justify-between">
              <span>Proficiency & Practical Experience</span>
              <span className="text-xs font-normal text-slate-400">Hands-on delivery</span>
            </h4>

            <div className="space-y-4">
              {currentCategory.skills.map((skill) => (
                <div key={skill.name} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs sm:text-sm">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-white">{skill.name}</span>
                      {skill.note && (
                        <span className="text-[11px] text-slate-400 bg-white/[0.04] px-2 py-0.5 rounded border border-white/5">
                          {skill.note}
                        </span>
                      )}
                    </div>
                    <span className="font-mono text-xs font-bold text-indigo-300">
                      {skill.level}%
                    </span>
                  </div>

                  {/* Progress Bar Track */}
                  <div className="w-full h-2 rounded-full bg-white/5 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-indigo-500 via-indigo-400 to-cyan-400 transition-all duration-700 ease-out"
                      style={{ width: `${skill.level}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Language & Communication Footer */}
            <div className="pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
              <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider">
                Spoken Languages
              </span>
              <div className="flex items-center gap-3">
                <span className="text-xs px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-slate-200">
                  <strong className="text-white">Arabic</strong> (Native)
                </span>
                <span className="text-xs px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-slate-200">
                  <strong className="text-white">French</strong> (B2 ESPRIT)
                </span>
                <span className="text-xs px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-slate-200">
                  <strong className="text-white">English</strong> (B2 ESPRIT)
                </span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
