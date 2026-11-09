"use client";

import React from "react";
import { STATS, PERSONAL_INFO } from "@/data/portfolioData";
import { IconShield, IconServer, IconLayout, IconTrophy } from "./Icons";

export default function StatsSection() {
  const statIcons = [
    <IconServer key="0" className="w-6 h-6 text-indigo-400" />,
    <IconLayout key="1" className="w-6 h-6 text-cyan-400" />,
    <IconShield key="2" className="w-6 h-6 text-emerald-400" />,
    <IconTrophy key="3" className="w-6 h-6 text-amber-400" />
  ];

  return (
    <section className="relative py-12 border-y border-white/5 bg-[#080b13]/60 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
          {STATS.map((stat, idx) => (
            <div
              key={stat.label}
              className="glass-card rounded-2xl p-5 sm:p-6 border border-white/5 relative overflow-hidden group hover:border-indigo-500/30 transition-all"
            >
              <div className="absolute top-0 right-0 p-4 opacity-30 group-hover:opacity-70 group-hover:scale-110 transition-all duration-300">
                {statIcons[idx]}
              </div>
              <div className="flex flex-col space-y-1">
                <span className="text-3xl sm:text-4xl font-black tracking-tight text-white group-hover:text-indigo-300 transition-colors">
                  {stat.value}
                </span>
                <span className="text-sm font-semibold text-slate-200">
                  {stat.label}
                </span>
                <span className="text-xs text-slate-400 leading-snug pt-1">
                  {stat.detail}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Executive Summary Card */}
        <div className="mt-8 rounded-2xl p-6 sm:p-8 bg-gradient-to-r from-indigo-950/40 via-[#0d1322] to-slate-900/40 border border-indigo-500/20 relative overflow-hidden">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-3xl">
              <div className="flex items-center gap-2 text-indigo-400 font-semibold text-xs tracking-wider uppercase">
                <span className="w-2 h-2 rounded-full bg-indigo-400" />
                Target Role & Availability
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                Seeking a 6-Month Graduation Internship in Full-Stack, DevOps & Secure Software Delivery
              </h3>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                Available starting <span className="text-white font-semibold">15 December</span>. 
                Equipped with proven real-world velocity from 6 commercial internships, 
                deep expertise in Spring Boot microservices, Angular, Flutter, Docker orchestration, 
                and automated CI/CD security validation gates.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row md:flex-col gap-3 w-full md:w-auto shrink-0">
              <a
                href="#contact"
                className="px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm text-center shadow-lg shadow-indigo-600/30 transition-all"
              >
                Discuss Internship Opportunity
              </a>
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 border border-white/10 text-center font-semibold text-sm transition-all"
              >
                View LinkedIn Recommendations
              </a>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
