"use client";

import { Code2, Server, Database, ShieldCheck, Wrench, Blocks } from "lucide-react";

export default function Skills() {
  const skillCategories = [
    {
      title: "Programming Languages",
      icon: Code2,
      skills: ["PHP", "Python", "TypeScript", "JavaScript", "SQL", "C++"],
      description: "Solid object-oriented foundation with clean typing and query discipline."
    },
    {
      title: "Backend & Web Frameworks",
      icon: Server,
      skills: ["Laravel", "Next.js", "React", "Inertia.js", "Tailwind CSS"],
      description: "Primary focus on Laravel backend development with full-stack integration capabilities."
    },
    {
      title: "Architecture & Patterns",
      icon: Blocks,
      skills: ["Modular Monolith", "Multi-Tenant SaaS", "RESTful API Design", "Service Layer Pattern", "Event-Driven & Observers", "MVC & OOP"],
      description: "Structuring maintainable codebases with clear separation of concerns."
    },
    {
      title: "Databases & Storage",
      icon: Database,
      skills: ["MySQL", "Database Normalization", "Indexing & Query Tuning", "Eloquent ORM", "FAISS (Vector DB)"],
      description: "Relational schema design, query optimization, and semantic vector indexing."
    },
    {
      title: "Security & Integrations",
      icon: ShieldCheck,
      skills: ["Spatie RBAC", "JWT & Sanctum Auth", "Two-Factor Auth (2FA)", "Firebase (FCM)", "LangChain & RAG", "LLM APIs (Groq / HuggingFace)"],
      description: "Role-based access control, push notifications, and AI service integrations."
    },
    {
      title: "Tools & Workflow",
      icon: Wrench,
      skills: ["Git & GitHub", "Postman", "Swagger / OpenAPI", "Composer", "Vite & npm", "Agile / Scrum"],
      description: "Version control, API documentation, and collaborative development workflows."
    }
  ];

  return (
    <section
      id="skills"
      className="py-28 relative overflow-hidden bg-gradient-to-tr from-white via-white via-65% to-brand-100/35 dark:from-[#0d0914] dark:via-[#0d0914] dark:via-65% dark:to-brand-950/35 border-t border-brand-100/60 dark:border-brand-900/30"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-brand-100/70 dark:bg-brand-950/60 border border-brand-200 dark:border-brand-800/80 text-brand-800 dark:text-brand-300 text-xs font-semibold">
            <span>Core Competencies</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-extrabold text-gray-900 dark:text-white tracking-tight">
            Technical Skills & Stack
          </h2>
          <p className="text-gray-600 dark:text-gray-300 text-base sm:text-lg">
            Technologies, architectural patterns, and tools I use to build reliable backend systems and web applications.
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((cat, idx) => {
            const Icon = cat.icon;
            return (
              <div
                key={idx}
                className="glass-card p-6 sm:p-7 rounded-3xl flex flex-col justify-between space-y-4 hover:border-brand-300 dark:hover:border-brand-700 transition-all duration-300"
              >
                <div className="space-y-3">
                  <div className="w-12 h-12 rounded-2xl bg-brand-100/80 dark:bg-brand-950/60 border border-brand-200/80 dark:border-brand-800/60 flex items-center justify-center text-brand-700 dark:text-brand-300">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-heading font-bold text-gray-900 dark:text-white">
                    {cat.title}
                  </h3>
                  <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
                    {cat.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 pt-3 border-t border-gray-100 dark:border-gray-800/80">
                  {cat.skills.map((skill, sIdx) => (
                    <span
                      key={sIdx}
                      className="px-2.5 py-1 rounded-lg text-xs font-medium bg-brand-50/70 dark:bg-brand-950/40 text-brand-900 dark:text-brand-200 border border-brand-100 dark:border-brand-900/40"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}