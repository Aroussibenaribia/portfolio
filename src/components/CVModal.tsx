"use client";

import React, { useEffect } from "react";
import Image from "next/image";
import { PERSONAL_INFO, EXPERIENCES } from "@/data/portfolioData";
import { IconClose, IconDownload } from "./Icons";

interface CVModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CVModal({ isOpen, onClose }: CVModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 md:p-8">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/85 backdrop-blur-md transition-opacity"
      />

      {/* Modal Dialog */}
      <div className="relative w-full max-w-4xl max-h-[92vh] bg-[#0c1220] border border-white/20 rounded-2xl shadow-2xl flex flex-col overflow-hidden z-10">
        
        {/* Sticky Actions Bar */}
        <div className="px-6 py-3 bg-[#080d1a] border-b border-white/10 flex items-center justify-between z-20">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-emerald-400" />
            <span className="text-xs font-semibold text-white">Curriculum Vitae Preview</span>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handlePrint}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold shadow-sm transition-all"
            >
              <IconDownload className="w-3.5 h-3.5" />
              <span>Print / Save as PDF</span>
            </button>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
              aria-label="Close CV"
            >
              <IconClose className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable CV Document Content */}
        <div className="overflow-y-auto p-6 sm:p-10 bg-white text-slate-900 font-sans space-y-6 printable-cv">
          
          {/* Header */}
          <div className="border-b border-slate-300 pb-5 flex items-center justify-between gap-4">
            <div className="min-w-0">
              <h1 className="text-2xl sm:text-3xl font-extrabold uppercase tracking-wide text-slate-900">
                {PERSONAL_INFO.name}
              </h1>
              <p className="text-sm font-semibold text-indigo-700 mt-1">
                Software Engineering Student · Full-Stack Developer
              </p>
              <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-600 mt-2 font-medium">
                <span>{PERSONAL_INFO.phone}</span>
                <span>•</span>
                <a href={`mailto:${PERSONAL_INFO.email}`} className="text-indigo-600 underline">
                  {PERSONAL_INFO.email}
                </a>
                <span>•</span>
                <span>{PERSONAL_INFO.location}</span>
              </div>
              <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-600 mt-1">
                <span>GitHub: <a href={PERSONAL_INFO.github} className="text-indigo-600 underline">{PERSONAL_INFO.github}</a></span>
                <span>•</span>
                <span>LinkedIn: <a href={PERSONAL_INFO.linkedin} className="text-indigo-600 underline">{PERSONAL_INFO.linkedin}</a></span>
              </div>
            </div>

            <div className="relative w-20 h-24 rounded-lg overflow-hidden border border-slate-300 shrink-0 hidden sm:block">
              <Image
                src={PERSONAL_INFO.avatar}
                alt={PERSONAL_INFO.name}
                fill
                sizes="80px"
                className="object-cover object-top"
              />
            </div>
          </div>

          {/* Summary */}
          <div className="space-y-1.5">
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b border-slate-200 pb-1">
              Summary
            </h2>
            <p className="text-xs leading-relaxed text-slate-700 text-justify">
              Software engineering student at ESPRIT, graduating in 2027, with hands-on development experience across six internships. Full-stack developer working with Spring Boot, Angular, Flutter and Symfony, with end-to-end web and mobile applications delivered. Experience with Docker, CI/CD and security and configuration audits, including an automated pre-production audit tool built at Vermeg. Seeking an internship in full-stack engineering, DevOps and secure software delivery. Available from 15 December for a six-month internship.
            </p>
          </div>

          {/* Education */}
          <div className="space-y-3">
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b border-slate-200 pb-1">
              Education
            </h2>
            <div className="space-y-2 text-xs">
              <div>
                <div className="flex justify-between font-bold text-slate-900">
                  <span>Software Architecture Engineering (final year) — ESPRIT, Tunis</span>
                  <span>Sept. 2024 – present | Expected graduation: 2027</span>
                </div>
              </div>
              <div>
                <div className="flex justify-between font-bold text-slate-900">
                  <span>Higher Technician Diploma, Information Systems Development — ISET Nabeul</span>
                  <span>Sept. 2022 – June 2024</span>
                </div>
                <div className="text-slate-600 italic">
                  Graduated with distinction (Très Bien)
                </div>
              </div>
            </div>
          </div>

          {/* Professional Experience */}
          <div className="space-y-4">
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b border-slate-200 pb-1">
              Professional Experience
            </h2>

            {EXPERIENCES.map((exp, idx) => (
              <div key={idx} className="space-y-1 text-xs">
                <div className="flex justify-between font-bold text-slate-900">
                  <span>{exp.role}</span>
                  <span>{exp.period}</span>
                </div>
                <div className="font-semibold text-indigo-700">
                  {exp.company}
                </div>
                <ul className="list-disc list-inside space-y-0.5 text-slate-700 pl-1">
                  {exp.points.map((pt, pIdx) => (
                    <li key={pIdx} className="leading-snug">{pt}</li>
                  ))}
                </ul>
                <div className="text-[11px] text-slate-500 pt-0.5">
                  <span className="font-semibold text-slate-700">Tech:</span> {exp.tech.join(", ")}
                </div>
              </div>
            ))}
          </div>

          {/* Selected Projects */}
          <div className="space-y-3">
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b border-slate-200 pb-1">
              Selected Projects
            </h2>

            <div className="space-y-2 text-xs">
              <div className="flex justify-between font-bold text-slate-900">
                <span>University E-Learning Platform — Microservices Project</span>
                <span>Jan. – June 2026</span>
              </div>
              <ul className="list-disc list-inside space-y-0.5 text-slate-700 pl-1">
                <li>Built an Angular front end and Spring Boot microservices backend with Eureka service discovery and an API gateway.</li>
                <li>Containerized services with Docker/Dockerfile and orchestrated them with Docker Compose; implemented a Jenkins CI/CD pipeline and monitored the deployed stack with Grafana.</li>
                <li>Deployed the full stack through the CI/CD pipeline.</li>
              </ul>
              <div className="text-[11px] text-slate-500">
                <span className="font-semibold text-slate-700">Tech:</span> Angular, Spring Boot, Eureka, API Gateway, Docker, Docker Compose, Jenkins, Grafana, Git
              </div>
            </div>
          </div>

          {/* Skills Breakdown */}
          <div className="space-y-2 text-xs">
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b border-slate-200 pb-1">
              Technical Skills
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1 text-slate-700">
              <div><strong className="text-slate-900">Languages:</strong> Java, TypeScript, JavaScript, Dart, PHP, HTML, CSS, Python</div>
              <div><strong className="text-slate-900">Frameworks:</strong> Spring Boot, Spring Security, Angular, Flutter, Symfony, React/Next.js</div>
              <div><strong className="text-slate-900">Backend / API:</strong> REST API development, Microservices Architecture</div>
              <div><strong className="text-slate-900">Databases & platforms:</strong> PostgreSQL, MySQL, Firebase, Odoo</div>
              <div><strong className="text-slate-900">Delivery tools:</strong> Git, Docker, Docker Compose, Jenkins, CI/CD</div>
              <div><strong className="text-slate-900">Security:</strong> Spring Security, configuration and security audits</div>
              <div><strong className="text-slate-900">Networking & cloud (training):</strong> TCP/IP, routing and switching, VLAN, subnetting, Huawei Cloud</div>
            </div>
          </div>

          {/* Training & Certifications */}
          <div className="space-y-1 text-xs">
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b border-slate-200 pb-1">
              Training & Certifications
            </h2>
            <ul className="list-disc list-inside space-y-0.5 text-slate-700">
              <li><strong>Hedera certifications (20 Nov. 2026):</strong> HCDA (Certified Developer Associate), HBF (Business Foundation), HCF (Certified Foundation).</li>
              <li>
                <strong>AWS Academy Graduate – Cloud Foundations</strong> (badge, 20 h — 5 Nov. 2026) ·{" "}
                <a
                  href="https://www.credly.com/go/A1bQuodZ"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-indigo-600 underline"
                >
                  credly.com/go/A1bQuodZ
                </a>
              </li>
              <li><strong>Cisco CCNA training:</strong> networking fundamentals, IP addressing and subnetting, routing and switching, VLAN.</li>
              <li><strong>Huawei Cloud training:</strong> cloud computing fundamentals.</li>
            </ul>
          </div>

          {/* Languages & Achievements */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs pt-1">
            <div>
              <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b border-slate-200 pb-1 mb-1">
                Languages
              </h2>
              <p className="text-slate-700">
                Arabic – native | French – B2 (ESPRIT assessment) | English – B2 (ESPRIT assessment)
              </p>
            </div>
            <div>
              <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b border-slate-200 pb-1 mb-1">
                Achievements & Competitions
              </h2>
              <p className="text-slate-700">
                <strong>Participant, Erasmus+ YSCI International Hackathon</strong> (IT Business School x Euro-Med EVE Tunisie, Feb. 6–7, 2026): Competed against European teams on using AI against hate speech & anti-disinformation.
              </p>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
