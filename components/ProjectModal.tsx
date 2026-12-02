"use client";

import { useEffect } from "react";
import { X, ExternalLink, Github, CheckCircle2, Layers, Cpu, Database, Shield } from "lucide-react";
import { Project } from "@/data/projects";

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
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-8">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Modal Dialog */}
      <div className="relative w-full max-w-4xl max-h-[90vh] flex flex-col rounded-3xl bg-white dark:bg-[#150f22] border border-brand-200/80 dark:border-brand-900/40 shadow-2xl z-10 overflow-hidden">
        {/* Header Close */}
        <div className="shrink-0 flex justify-between items-center px-6 py-4 bg-white/95 dark:bg-[#150f22]/95 backdrop-blur-md border-b border-gray-100 dark:border-gray-800">
          <span className="text-xs font-semibold uppercase tracking-wider text-brand-600 dark:text-brand-400">
            {project.badge}
          </span>
          <button
            onClick={onClose}
            className="p-2 rounded-full text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Modal Body */}
        <div className="flex-1 overflow-y-auto custom-scrollbar p-6 sm:p-8 space-y-8">
          {/* Main Title & Role */}
          <div>
            <h2 className="text-2xl sm:text-3xl font-heading font-bold text-gray-900 dark:text-white">
              {project.title}
            </h2>
            <p className="text-sm font-medium text-brand-700 dark:text-brand-400 mt-1">
              Role: {project.role}
            </p>
          </div>

          {/* Project Screenshot / Blueprint */}
          <div className="relative rounded-2xl overflow-hidden border border-gray-200 dark:border-gray-800 shadow-md bg-slate-50 dark:bg-slate-950 flex items-center justify-center p-2">
            <img
              src={project.image}
              alt={project.title}
              className="w-full max-h-[500px] object-contain object-top rounded-xl"
            />
          </div>

          {/* Metrics */}
          {project.metrics && (
            <div className="grid grid-cols-3 gap-3">
              {project.metrics.map((m, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-2xl bg-brand-50/60 dark:bg-brand-950/40 border border-brand-100 dark:border-brand-900/40 text-center"
                >
                  <span className="text-xs text-gray-500 dark:text-gray-400 block">{m.label}</span>
                  <span className="font-bold text-base sm:text-lg text-brand-900 dark:text-brand-200">
                    {m.value}
                  </span>
                </div>
              ))}
            </div>
          )}

          {/* Detailed Narrative */}
          <div className="space-y-3">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white flex items-center space-x-2">
              <Layers className="w-5 h-5 text-brand-600" />
              <span>Project Overview & Engineering Scope</span>
            </h3>
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-sm sm:text-base">
              {project.fullDesc}
            </p>
          </div>

          {/* Architectural Blueprint Highlights */}
          <div className="space-y-3">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white flex items-center space-x-2">
              <Cpu className="w-5 h-5 text-brand-600" />
              <span>Architecture & Engineering Patterns</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {project.architecture.map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-start space-x-2.5 p-3 rounded-xl bg-gray-50 dark:bg-gray-800/50 border border-gray-200/70 dark:border-gray-800"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span className="text-xs sm:text-sm text-gray-700 dark:text-gray-300">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Key Deliverables & Features */}
          <div className="space-y-3">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white flex items-center space-x-2">
              <Shield className="w-5 h-5 text-brand-600" />
              <span>Key Features & Implementations</span>
            </h3>
            <ul className="space-y-2">
              {project.keyFeatures.map((feat, idx) => (
                <li key={idx} className="flex items-start space-x-2 text-xs sm:text-sm text-gray-600 dark:text-gray-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-500 mt-2 shrink-0" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Detailed Technology Stack Breakdown */}
          <div className="space-y-4 pt-2">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white flex items-center space-x-2">
              <Database className="w-5 h-5 text-brand-600" />
              <span>Verified Tech Stack (Categorized by Domain)</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {Object.entries(project.technologies).map(([category, items]) => {
                if (!items || items.length === 0) return null;
                const categoryTitles: Record<string, string> = {
                  backend: "Backend & Core",
                  frontend: "Frontend & UI",
                  security: "Security & Multi-Tenancy",
                  database: "Database & ORM",
                  ai: "AI & Vector Search",
                  tools: "Tools & Integrations",
                };
                return (
                  <div
                    key={category}
                    className="p-3.5 rounded-2xl bg-gray-50/80 dark:bg-gray-900/40 border border-gray-100 dark:border-gray-800"
                  >
                    <span className="text-[11px] font-bold uppercase tracking-wider text-brand-700 dark:text-brand-400 block mb-2">
                      {categoryTitles[category] || category}
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {items.map((t, idx) => (
                        <span
                          key={idx}
                          className="px-2.5 py-1 rounded-lg text-xs font-medium bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-800 dark:text-gray-200 shadow-sm"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Footer Actions */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-gray-200 dark:border-gray-800">
            <div className="flex items-center space-x-3">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-2 px-4 py-2 rounded-xl text-sm font-medium bg-gray-900 dark:bg-white text-white dark:text-gray-900 hover:bg-gray-800 dark:hover:bg-gray-100 transition-colors shadow-sm"
                >
                  <Github className="w-4 h-4" />
                  <span>View Repository</span>
                </a>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-2 px-4 py-2 rounded-xl text-sm font-medium bg-brand-700 text-white hover:bg-brand-800 transition-colors shadow-sm"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>Live Demo</span>
                </a>
              )}
            </div>
            <button
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white"
            >
              Close Window
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
