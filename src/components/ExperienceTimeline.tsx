"use client";

import React, { useState } from "react";
import { EXPERIENCES } from "@/data/portfolioData";
import { IconBriefcase, IconCheckCircle, IconCalendar, IconMapPin } from "./Icons";

export default function ExperienceTimeline() {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0);

  const toggleExpand = (idx: number) => {
    setExpandedIndex(expandedIndex === idx ? null : idx);
  };

  return (
    <section id="experience" className="py-20 lg:py-28 relative bg-[#06080e]/70 border-t border-white/5">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-semibold tracking-wider uppercase">
            <IconBriefcase className="w-3.5 h-3.5" />
            Hands-On Industry Proven Track Record
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Professional <span className="gradient-text-accent">Experience</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-400">
            A comprehensive journey across six engineering internships delivering production web, 
            mobile, and automated CI/CD security gating applications.
          </p>
        </div>

        {/* Timeline Container */}
        <div className="relative pl-6 sm:pl-8 border-l-2 border-indigo-500/20 space-y-8 sm:space-y-10 ml-2 sm:ml-4">
          {EXPERIENCES.map((exp, idx) => {
            const isExpanded = expandedIndex === idx;

            return (
              <div key={idx} className="relative group">
                {/* Timeline Dot Indicator */}
                <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-4 h-4 rounded-full bg-[#07090e] border-2 border-indigo-500 flex items-center justify-center group-hover:scale-125 group-hover:border-cyan-400 transition-all duration-300">
                  <div className="w-1.5 h-1.5 rounded-full bg-indigo-400 group-hover:bg-cyan-400" />
                </div>

                {/* Experience Card */}
                <div
                  className={`glass-card rounded-2xl p-6 sm:p-7 border transition-all duration-300 cursor-pointer ${
                    isExpanded
                      ? "border-indigo-500/50 shadow-xl shadow-indigo-950/30 bg-[#0c1220]/90"
                      : "border-white/10 hover:border-white/20 bg-white/[0.02]"
                  }`}
                  onClick={() => toggleExpand(idx)}
                >
                  {/* Top Bar with Role & Meta */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-2">
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="text-lg sm:text-xl font-bold text-white group-hover:text-indigo-300 transition-colors">
                          {exp.role}
                        </h3>
                        {exp.badge && (
                          <span className="text-[10px] sm:text-xs font-semibold px-2.5 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                            {exp.badge}
                          </span>
                        )}
                      </div>
                      <div className="text-sm font-semibold text-cyan-400 mt-0.5">
                        {exp.company}
                      </div>
                    </div>

                    <div className="flex flex-col sm:items-end text-xs text-slate-400 shrink-0">
                      <span className="flex items-center gap-1.5 text-slate-300 font-medium">
                        <IconCalendar className="w-3.5 h-3.5 text-indigo-400" />
                        {exp.period}
                      </span>
                      <span className="flex items-center gap-1.5 mt-0.5 text-slate-400">
                        <IconMapPin className="w-3.5 h-3.5 text-slate-400" />
                        {exp.location}
                      </span>
                    </div>
                  </div>

                  {/* Summary */}
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mt-2">
                    {exp.summary}
                  </p>

                  {/* Expandable Bullet Points */}
                  {isExpanded && (
                    <div className="mt-4 pt-4 border-t border-white/10 space-y-2.5 animate-fadeIn">
                      {exp.points.map((point, pIdx) => (
                        <div key={pIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300">
                          <IconCheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                          <span className="leading-relaxed">{point}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Tech Stack Chips & Expand Toggle */}
                  <div className="mt-5 pt-3 border-t border-white/5 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap gap-1.5">
                      {exp.tech.map((t) => (
                        <span
                          key={t}
                          className="px-2.5 py-1 rounded-lg bg-white/[0.04] border border-white/5 text-[11px] font-medium text-slate-300"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleExpand(idx);
                      }}
                      className="text-xs font-semibold text-indigo-400 hover:text-indigo-300 flex items-center gap-1"
                    >
                      <span>{isExpanded ? "Show Less" : "Detailed Deliverables"}</span>
                      <span>{isExpanded ? "↑" : "↓"}</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
