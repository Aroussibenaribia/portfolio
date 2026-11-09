"use client";

import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import StatsSection from "@/components/StatsSection";
import ProjectsSection from "@/components/ProjectsSection";
import ExperienceTimeline from "@/components/ExperienceTimeline";
import SkillsSection from "@/components/SkillsSection";
import EducationSection from "@/components/EducationSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import ProjectModal from "@/components/ProjectModal";
import CVModal from "@/components/CVModal";
import { PROJECTS } from "@/data/portfolioData";

export default function Home() {
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [isCVOpen, setIsCVOpen] = useState<boolean>(false);

  const selectedProject = selectedProjectId
    ? PROJECTS.find((p) => p.id === selectedProjectId) || null
    : null;

  return (
    <div className="relative min-h-screen bg-[#07090e] text-slate-100 flex flex-col justify-between">
      {/* Top Floating Glassmorphism Navbar */}
      <Navbar onOpenCV={() => setIsCVOpen(true)} />

      {/* Main Content Body */}
      <main className="flex-1">
        {/* Hero Section */}
        <Hero
          onOpenCV={() => setIsCVOpen(true)}
          onSelectProject={(id) => setSelectedProjectId(id)}
        />

        {/* Stats & Key Impact Section */}
        <StatsSection />

        {/* Professional Experience (6 Internships) */}
        <ExperienceTimeline />

        {/* Engineering Projects Gallery & Case Studies */}
        <ProjectsSection onSelectProject={(id) => setSelectedProjectId(id)} />

        {/* Technical Competencies & Stack */}
        <SkillsSection />

        {/* Education, Academics & Certifications */}
        <EducationSection />

        {/* Contact & Inquiry Section */}
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Interactive Project Architecture Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProjectId(null)}
      />

      {/* High-Fidelity Printable CV Modal */}
      <CVModal isOpen={isCVOpen} onClose={() => setIsCVOpen(false)} />
    </div>
  );
}
