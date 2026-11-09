"use client";

import React, { useEffect } from "react";
import { Project } from "@/data/portfolioData";
import { IconClose, IconGithub, IconExternalLink, IconCheckCircle, IconTerminal, IconShield } from "./Icons";

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (project) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/80 backdrop-blur-md transition-opacity"
      />

      {/* Modal Dialog */}
      <div className="relative w-full max-w-4xl max-h-[90vh] bg-[#090d16] border border-white/15 rounded-3xl shadow-2xl overflow-y-auto z-10 flex flex-col">
        
        {/* Header Bar */}
        <div className="sticky top-0 bg-[#090d16]/95 backdrop-blur-lg px-6 py-4 border-b border-white/10 flex items-center justify-between z-20">
          <div className="flex items-center gap-3">
            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
              {project.category}
            </span>
            <span className="text-xs text-slate-400">
              {project.company} · {project.period}
            </span>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
            aria-label="Close modal"
          >
            <IconClose className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 sm:p-8 space-y-8">
          
          {/* Main Title & Links */}
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
            <div className="space-y-1">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                {project.title}
              </h2>
              <p className="text-sm sm:text-base text-slate-300 font-medium">
                {project.subtitle}
              </p>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/15 text-white text-xs sm:text-sm font-semibold flex items-center gap-2 border border-white/10 hover:border-indigo-400/50 transition-all"
                >
                  <IconGithub className="w-4 h-4" />
                  <span>GitHub Repository</span>
                  <IconExternalLink className="w-3.5 h-3.5 text-slate-400" />
                </a>
              )}
            </div>
          </div>

          {/* Key Metrics / Stats Bar */}
          {project.stats && Object.keys(project.stats).length > 0 && (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 p-4 rounded-2xl bg-white/[0.03] border border-white/5">
              {Object.entries(project.stats).map(([k, v]) => (
                <div key={k} className="flex flex-col">
                  <span className="text-xs text-slate-400">{k}</span>
                  <span className="text-sm sm:text-base font-bold text-indigo-300">{v}</span>
                </div>
              ))}
            </div>
          )}

          {/* Detailed Overview */}
          <div className="space-y-3">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <IconTerminal className="w-4 h-4 text-indigo-400" />
              Project Overview
            </h3>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              {project.description}
            </p>
          </div>

          {/* Architectural Blueprint */}
          {project.architectureDetails && project.architectureDetails.length > 0 && (
            <div className="space-y-3">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <IconShield className="w-4 h-4 text-emerald-400" />
                Architecture & Implementation Blueprint
              </h3>
              <div className="space-y-2.5">
                {project.architectureDetails.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-xl bg-[#0c1220] border border-white/5 flex items-start gap-3"
                  >
                    <IconCheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Engineering Challenges Solved */}
          {project.challenges && (
            <div className="p-4 sm:p-5 rounded-2xl bg-indigo-950/20 border border-indigo-500/20 space-y-2">
              <span className="text-xs font-bold text-indigo-300 uppercase tracking-wider">
                Engineering Challenge & Solution
              </span>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {project.challenges}
              </p>
            </div>
          )}

          {/* Technologies Used */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider">
              Technologies & Ecosystem
            </h3>
            <div className="flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="px-3 py-1.5 rounded-xl bg-white/[0.04] border border-white/10 text-xs sm:text-sm font-medium text-slate-200"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

        </div>

        {/* Modal Footer */}
        <div className="p-6 bg-[#0c1220] border-t border-white/10 flex items-center justify-between mt-auto">
          <span className="text-xs text-slate-400">
            Aroussi Ben Aribia Portfolio · Verified Project
          </span>
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-white/10 hover:bg-white/15 text-white text-xs font-semibold"
          >
            Close Preview
          </button>
        </div>

      </div>
    </div>
  );
}
