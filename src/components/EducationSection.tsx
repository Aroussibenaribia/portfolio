"use client";

import React from "react";
import { EDUCATION, ACHIEVEMENTS } from "@/data/portfolioData";
import { IconGraduation, IconTrophy, IconCalendar, IconMapPin, IconExternalLink } from "./Icons";

export default function EducationSection() {
  return (
    <section id="education" className="py-20 lg:py-28 relative bg-[#07090e]/80 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-semibold tracking-wider uppercase">
            <IconGraduation className="w-3.5 h-3.5" />
            Academic Foundations & Honors
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Education & <span className="gradient-text-accent">Certifications</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-400">
            Rigorous engineering studies at ESPRIT and ISET Nabeul backed by international competitions 
            and enterprise networking and cloud training.
          </p>
        </div>

        {/* 2-Column Grid: Degree Education vs Achievements & Trainings */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          
          {/* Left Column: Academic Degrees */}
          <div className="space-y-6">
            <h3 className="text-xl font-bold text-white flex items-center gap-2.5 pb-2 border-b border-white/10">
              <IconGraduation className="w-5 h-5 text-indigo-400" />
              University Degrees
            </h3>

            <div className="space-y-6">
              {EDUCATION.map((edu, idx) => (
                <div
                  key={idx}
                  className="glass-card rounded-2xl p-6 sm:p-7 border border-white/10 space-y-4 hover:border-indigo-500/30 transition-all"
                >
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                    <div>
                      <h4 className="text-lg sm:text-xl font-bold text-white">
                        {edu.degree}
                      </h4>
                      <p className="text-sm font-semibold text-cyan-400 mt-0.5">
                        {edu.institution}
                      </p>
                    </div>
                    {edu.grade && (
                      <span className="self-start px-2.5 py-1 rounded-full text-xs font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30">
                        {edu.grade}
                      </span>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400">
                    <span className="flex items-center gap-1.5 text-slate-300">
                      <IconCalendar className="w-3.5 h-3.5 text-indigo-400" />
                      {edu.period}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <IconMapPin className="w-3.5 h-3.5 text-slate-400" />
                      {edu.location}
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {edu.description}
                  </p>

                  <div className="space-y-2 pt-2 border-t border-white/5">
                    <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                      Core Disciplines & Topics
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {edu.courses.map((course, cIdx) => (
                        <span
                          key={cIdx}
                          className="px-2.5 py-1 rounded-lg bg-white/[0.03] border border-white/5 text-[11px] text-slate-300"
                        >
                          {course}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Achievements & Training */}
          <div className="space-y-6">
            <h3 className="text-xl font-bold text-white flex items-center gap-2.5 pb-2 border-b border-white/10">
              <IconTrophy className="w-5 h-5 text-amber-400" />
              Achievements, Hackathons & Trainings
            </h3>

            <div className="space-y-4">
              {ACHIEVEMENTS.map((item, idx) => (
                <div
                  key={idx}
                  className="glass-card rounded-2xl p-5 sm:p-6 border border-white/10 space-y-2.5 hover:border-amber-500/30 transition-all"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h4 className="text-base sm:text-lg font-bold text-white">
                        {item.title}
                      </h4>
                      <p className="text-xs sm:text-sm font-medium text-slate-400">
                        {item.organization} · {item.location}
                      </p>
                    </div>
                    {item.badge && (
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 shrink-0">
                        {item.badge}
                      </span>
                    )}
                  </div>

                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {item.description}
                  </p>

                  {item.url && (
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-400 hover:text-cyan-300 transition-colors pt-1"
                    >
                      <span>{item.linkLabel || "Verify credential"}</span>
                      <IconExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
