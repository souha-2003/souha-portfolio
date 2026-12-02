"use client";

import { useState } from "react";
import { ArrowUpRight, Github } from "lucide-react";
import { projectsData, Project } from "@/data/projects";
import ProjectModal from "./ProjectModal";

export default function Projects() {
  const [activeModalProject, setActiveModalProject] = useState<Project | null>(null);
  const [showAll, setShowAll] = useState(false);
  const displayedProjects = showAll ? projectsData : projectsData.slice(0, 6);

  return (
    <section
      id="projects"
      className="py-28 relative overflow-hidden bg-gradient-to-br from-white via-white via-60% to-brand-100/40 dark:from-[#0d0914] dark:via-[#0d0914] dark:via-60% dark:to-brand-950/40 border-t border-brand-100/60 dark:border-brand-900/30"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-14">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-brand-100/70 dark:bg-brand-950/60 border border-brand-200 dark:border-brand-800/80 text-brand-800 dark:text-brand-300 text-xs font-semibold">
            <span>Selected Work</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-extrabold text-gray-900 dark:text-white tracking-tight">
            Featured Projects & Systems
          </h2>
          <p className="text-gray-600 dark:text-gray-300 text-base sm:text-lg leading-relaxed">
            A selection of backend architectures, multi-tenant platforms, and full-stack applications I have designed and built.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {displayedProjects.map((project) => (
            <div
              key={project.id}
              className="glass-card rounded-3xl overflow-hidden flex flex-col group cursor-pointer border border-brand-100/80 dark:border-brand-900/40 hover:shadow-2xl transition-all duration-300"
              onClick={() => setActiveModalProject(project)}
            >
              {/* Clean Top Window Bar */}
              <div className="bg-gray-100/90 dark:bg-gray-900/90 border-b border-gray-200/80 dark:border-gray-800 px-4 py-2.5 flex items-center space-x-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-400 inline-block shadow-xs" />
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400 inline-block shadow-xs" />
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 inline-block shadow-xs" />
              </div>

              {/* Screenshot Area */}
              <div className="relative h-56 sm:h-60 w-full overflow-hidden bg-slate-50 dark:bg-slate-950 flex items-center justify-center p-1.5">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-contain object-top rounded-xl group-hover:scale-[1.02] transition-transform duration-300 shadow-xs"
                />
              </div>

              {/* Card Body */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4 bg-white/80 dark:bg-gray-900/60">
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-brand-600 dark:text-brand-400 truncate">
                      {project.categoryLabel}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-brand-50 dark:bg-brand-950/80 text-brand-800 dark:text-brand-300 border border-brand-200/80 dark:border-brand-800/80 shrink-0">
                      {project.badge}
                    </span>
                  </div>

                  <h3 className="text-xl font-heading font-bold text-gray-900 dark:text-white group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors flex items-center justify-between leading-snug">
                    <span>{project.title}</span>
                    <ArrowUpRight className="w-4 h-4 opacity-0 group-hover:opacity-100 -translate-x-1 group-hover:translate-x-0 transition-all text-brand-600 shrink-0 ml-1" />
                  </h3>

                  <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300 line-clamp-3 leading-relaxed">
                    {project.shortDesc}
                  </p>
                </div>

                {/* Tech Pills + GitHub & Details Buttons */}
                <div className="pt-3 border-t border-gray-100 dark:border-gray-800/80 space-y-4">
                  {/* Tech Stack */}
                  <div className="flex flex-wrap items-center gap-1.5">
                    {Object.values(project.technologies)
                      .flat()
                      .slice(0, 4)
                      .map((tech, idx) => (
                        <span
                          key={idx}
                          className="px-2.5 py-1 rounded-lg text-[11px] font-medium bg-brand-50/70 dark:bg-brand-950/40 text-brand-900 dark:text-brand-300 border border-brand-100/60 dark:border-brand-900/40"
                        >
                          {tech}
                        </span>
                      ))}
                    {Object.values(project.technologies).flat().length > 4 && (
                      <span className="px-2 py-0.5 rounded-lg text-[10px] font-semibold bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400">
                        +{Object.values(project.technologies).flat().length - 4} more
                      </span>
                    )}
                  </div>

                  {/* Action Buttons Row */}
                  <div
                    className="flex items-center justify-between gap-2 pt-1"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <div className="flex items-center gap-2">{project.githubUrl && (<a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-gray-900 text-white hover:bg-gray-700 dark:bg-gray-800 dark:hover:bg-gray-700 transition-colors"><Github className="w-3.5 h-3.5" /><span>GitHub</span></a>)}</div>

                    <button
                      type="button"
                      onClick={() => setActiveModalProject(project)}
                      className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-brand-50 text-brand-800 hover:bg-brand-100 dark:bg-brand-950/60 dark:text-brand-300 dark:hover:bg-brand-900/60 border border-brand-200/70 dark:border-brand-800/70 transition-colors"
                    >
                      <span>Details</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

        {/* Show More / Less Button */}
        {projectsData.length > 6 && (
          <div className="mt-12 text-center">
            <button
              type="button"
              onClick={() => setShowAll(!showAll)}
              className="inline-flex items-center space-x-2 px-6 py-3 rounded-2xl text-sm font-semibold text-brand-700 dark:text-brand-300 bg-brand-50 dark:bg-brand-950/60 border border-brand-200 dark:border-brand-800 hover:bg-brand-100 dark:hover:bg-brand-900/60 transition-all duration-200 shadow-xs"
            >
              <span>{showAll ? "Show Less Projects" : `Show More Projects (${projectsData.length - 6})`}</span>
            </button>
          </div>
        )}

      {/* Interactive Detail Modal */}
      <ProjectModal
        project={activeModalProject}
        onClose={() => setActiveModalProject(null)}
      />
    </section>
  );
}