"use client";

import React from "react";
import Image from "next/image";
import { PERSONAL_INFO } from "@/data/portfolioData";
import { IconGithub, IconLinkedin, IconMail, IconPhone } from "./Icons";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-white/10 bg-[#05070c] py-12 text-xs sm:text-sm text-slate-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-white/5">
          
          {/* Brand Info */}
          <div className="md:col-span-5 space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="relative w-9 h-9 rounded-lg bg-gradient-to-tr from-indigo-600 to-cyan-400 p-[1.5px] shrink-0">
                <div className="relative w-full h-full rounded-[6.5px] overflow-hidden bg-[#090d16]">
                  <Image
                    src={PERSONAL_INFO.avatar}
                    alt={PERSONAL_INFO.name}
                    fill
                    sizes="36px"
                    className="object-cover object-top"
                  />
                </div>
              </div>
              <span className="font-bold text-white text-base">
                {PERSONAL_INFO.name}
              </span>
            </div>
            <p className="text-slate-400 max-w-sm text-xs sm:text-sm leading-relaxed">
              Software engineering student at ESPRIT graduating in 2027. 
              Full-Stack, Spring Boot microservices, Flutter, and CI/CD security quality gates.
            </p>
            <div className="flex items-center gap-2 pt-1 text-xs text-emerald-400">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>Available Dec 15 for 6-Month Graduation Internship</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-2">
            <h4 className="font-bold text-white uppercase text-xs tracking-wider">
              Navigation
            </h4>
            <ul className="space-y-1.5 text-xs text-slate-400">
              <li><a href="#hero" className="hover:text-white transition-colors">Overview</a></li>
              <li><a href="#experience" className="hover:text-white transition-colors">Experience (6 Internships)</a></li>
              <li><a href="#projects" className="hover:text-white transition-colors">Projects & Architecture</a></li>
              <li><a href="#skills" className="hover:text-white transition-colors">Skills & Tech Stack</a></li>
              <li><a href="#education" className="hover:text-white transition-colors">Education & Honors</a></li>
              <li><a href="#contact" className="hover:text-white transition-colors">Contact & Inquiries</a></li>
            </ul>
          </div>

          {/* Connect */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="font-bold text-white uppercase text-xs tracking-wider">
              Direct Contact
            </h4>
            <div className="space-y-1.5 text-xs text-slate-300">
              <p className="flex items-center gap-2">
                <IconMail className="w-3.5 h-3.5 text-indigo-400" />
                <a href={`mailto:${PERSONAL_INFO.email}`} className="hover:text-indigo-300">
                  {PERSONAL_INFO.email}
                </a>
              </p>
              <p className="flex items-center gap-2">
                <IconPhone className="w-3.5 h-3.5 text-indigo-400" />
                <a href={`tel:${PERSONAL_INFO.phone}`} className="hover:text-indigo-300">
                  {PERSONAL_INFO.phone}
                </a>
              </p>
            </div>

            <div className="flex items-center gap-2.5 pt-2">
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white border border-white/10 transition-colors"
                title="GitHub Profile"
              >
                <IconGithub className="w-4 h-4" />
              </a>
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white border border-white/10 transition-colors"
                title="LinkedIn Profile"
              >
                <IconLinkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} {PERSONAL_INFO.name}. Built with Next.js, TypeScript & Tailwind CSS.</p>
          <button
            onClick={scrollToTop}
            className="text-slate-400 hover:text-white flex items-center gap-1.5 font-medium transition-colors"
          >
            <span>Back to top</span>
            <span>↑</span>
          </button>
        </div>

      </div>
    </footer>
  );
}
