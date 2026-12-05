"use client";

import { Briefcase, GraduationCap, Award, Calendar, MapPin, CheckCircle2 } from "lucide-react";

export default function Experience() {
  return (
    <section
      id="experience"
      className="py-28 relative overflow-hidden bg-gradient-to-br from-brand-100/60 via-white via-55% to-white dark:from-brand-950/50 dark:via-[#0d0914] dark:via-55% dark:to-[#0d0914] border-t border-brand-200/60 dark:border-brand-900/40"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-brand-100/70 dark:bg-brand-950/60 border border-brand-200 dark:border-brand-800/80 text-brand-800 dark:text-brand-300 text-xs font-semibold">
            <span>Career Journey & Credentials</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-extrabold text-gray-900 dark:text-white tracking-tight">
            Experience & Education
          </h2>
          <p className="text-gray-600 dark:text-gray-300 text-base sm:text-lg">
            Hands-on backend engineering, continuous full-stack training, and an academic foundation in distributed systems.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Work Experience & Intensive Training */}
          <div className="lg:col-span-7 space-y-6">
            <h3 className="text-xl font-heading font-bold text-gray-900 dark:text-white flex items-center space-x-2">
              <Briefcase className="w-5 h-5 text-brand-600" />
              <span>Experience & Practical Training</span>
            </h3>

            {/* ISS Software Solutions Card */}
            <div className="glass-card p-6 sm:p-8 rounded-3xl space-y-5 border-l-4 border-l-brand-600">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <h4 className="text-xl font-bold text-gray-900 dark:text-white">
                    Backend Developer Intern (Laravel)
                  </h4>
                  <p className="text-sm font-semibold text-brand-700 dark:text-brand-400">
                    ISS Group (Integrated Software Services)
                  </p>
                </div>
                <div className="flex flex-col sm:items-end text-xs text-gray-500 dark:text-gray-400 space-y-1">
                  <span className="flex items-center space-x-1 font-medium bg-brand-50 dark:bg-brand-950/60 px-2.5 py-1 rounded-md text-brand-800 dark:text-brand-300">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>July 2026</span>
                  </span>
                  <span className="flex items-center space-x-1">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>Aleppo, Syria</span>
                  </span>
                </div>
              </div>

              <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                Engineered secure, production-ready RESTful APIs and backend services for client web platforms using Laravel and MySQL.
              </p>

              <div className="space-y-2.5 pt-1">
                <div className="flex items-start space-x-2.5 text-xs sm:text-sm text-gray-600 dark:text-gray-300">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span>
                    Designed and optimized database schemas and Eloquent queries with proper indexing to reduce response latency.
                  </span>
                </div>
                <div className="flex items-start space-x-2.5 text-xs sm:text-sm text-gray-600 dark:text-gray-300">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span>
                    Implemented role-based access control (RBAC), token authentication, and strict request validation layers.
                  </span>
                </div>
                <div className="flex items-start space-x-2.5 text-xs sm:text-sm text-gray-600 dark:text-gray-300">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span>
                    Collaborated through Git/GitHub workflows, participating in code reviews and Postman API testing suites.
                  </span>
                </div>
              </div>

              <div className="pt-4 border-t border-gray-100 dark:border-gray-800/80 flex flex-wrap gap-2">
                {["Laravel", "PHP", "RESTful APIs", "MySQL", "Postman", "Swagger", "Git / GitHub"].map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded-lg text-xs font-medium bg-brand-50 dark:bg-brand-950/60 text-brand-800 dark:text-brand-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Midad Training Card (Single, non-duplicated placement) */}
            <div className="glass-card p-6 sm:p-8 rounded-3xl space-y-5 border-l-4 border-l-emerald-500">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <h4 className="text-xl font-bold text-gray-900 dark:text-white">
                    Full-Stack Web Development Trainee
                  </h4>
                  <p className="text-sm font-semibold text-emerald-600 dark:text-emerald-400">
                    Midad Organization
                  </p>
                </div>
                <div className="flex flex-col sm:items-end text-xs text-gray-500 dark:text-gray-400 space-y-1">
                  <span className="flex items-center space-x-1 font-medium bg-emerald-50 dark:bg-emerald-950/60 px-2.5 py-1 rounded-md text-emerald-800 dark:text-emerald-300">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>June 2025 – Present</span>
                  </span>
                  <span className="flex items-center space-x-1">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>Aleppo, Syria</span>
                  </span>
                </div>
              </div>

              <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                Ongoing intensive full-stack engineering program focused on building end-to-end web applications with Laravel and React.
              </p>

              <div className="space-y-2.5 pt-1">
                <div className="flex items-start space-x-2.5 text-xs sm:text-sm text-gray-600 dark:text-gray-300">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span>
                    Architecting modular backends, multi-tenant data models, and documented RESTful APIs using Laravel.
                  </span>
                </div>
                <div className="flex items-start space-x-2.5 text-xs sm:text-sm text-gray-600 dark:text-gray-300">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span>
                    Building responsive React interfaces with clean component architecture, state management, and API integration.
                  </span>
                </div>
              </div>

              <div className="pt-4 border-t border-gray-100 dark:border-gray-800/80 flex flex-wrap gap-2">
                {["Laravel", "React JS", "Next.js", "PHP", "MySQL", "Swagger / OpenAPI"].map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded-lg text-xs font-medium bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Education & Certifications */}
          <div className="lg:col-span-5 space-y-6">
            <h3 className="text-xl font-heading font-bold text-gray-900 dark:text-white flex items-center space-x-2">
              <GraduationCap className="w-5 h-5 text-brand-600" />
              <span>Education & Certifications</span>
            </h3>

            {/* University Card */}
            <div className="glass-card p-6 rounded-3xl space-y-3.5">
              <div>
                <span className="inline-block px-3 py-1 rounded-full text-xs font-bold bg-brand-100 text-brand-800 dark:bg-amber-950/60 dark:text-brand-300 mb-2.5">
                    Graduated with <span className="text-gray-800 dark:text-gray-200">Excellence Honors</span> (GPA 3.46 / 4.00)
                </span>
                <h4 className="text-lg font-bold text-gray-900 dark:text-white leading-snug">
                    Bachelor of Science in Information Engineering
                </h4>
                <p className="text-xs font-semibold text-brand-600 dark:text-brand-400 mt-0.5">
                  Specialization: Distributed Systems
                </p>
              </div>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                Al-Shahbaa University • Aleppo, Syria (March 2021 – February 2026)
              </p>
              <p className="text-xs text-gray-600 dark:text-gray-300 leading-relaxed">
                Focused on distributed systems architecture, concurrent programming, database engines, network protocols, and software engineering principles.
              </p>
            </div>

            {/* Certifications Block */}
            <div className="space-y-3 pt-1">
              <h4 className="text-base font-bold text-gray-900 dark:text-white flex items-center space-x-2">
                <Award className="w-4 h-4 text-brand-600" />
                <span>Courses & Certifications</span>
              </h4>

              <div className="space-y-2.5">
                <div className="p-3.5 rounded-2xl bg-white/70 dark:bg-gray-800/60 border border-gray-200/60 dark:border-gray-700/60 flex items-center justify-between gap-3 text-xs">
                  <div>
                    <span className="font-semibold text-gray-800 dark:text-gray-200 block">
                      Training of Trainers (TOT)
                    </span>
                    <span className="text-gray-500 dark:text-gray-400">
                      Warka Wa Kalam • 30 Hours
                    </span>
                  </div>
                  <span className="font-semibold text-brand-600 dark:text-brand-400 shrink-0">2025</span>
                </div>

                <div className="p-3.5 rounded-2xl bg-white/70 dark:bg-gray-800/60 border border-gray-200/60 dark:border-gray-700/60 flex items-center justify-between gap-3 text-xs">
                  <div>
                    <span className="font-semibold text-gray-800 dark:text-gray-200 block">
                      Human Resources Management
                    </span>
                    <span className="text-gray-500 dark:text-gray-400">
                      Warka Wa Kalam • 21 Hours
                    </span>
                  </div>
                  <span className="font-semibold text-brand-600 dark:text-brand-400 shrink-0">2025</span>
                </div>

                <div className="p-3.5 rounded-2xl bg-white/70 dark:bg-gray-800/60 border border-gray-200/60 dark:border-gray-700/60 flex items-center justify-between gap-3 text-xs">
                  <div>
                    <span className="font-semibold text-gray-800 dark:text-gray-200 block">
                      Back-End Web Development
                    </span>
                    <span className="text-gray-500 dark:text-gray-400">
                      Ousos • 30 Hours
                    </span>
                  </div>
                  <span className="font-semibold text-brand-600 dark:text-brand-400 shrink-0">2024</span>
                </div>

                <div className="p-3.5 rounded-2xl bg-white/70 dark:bg-gray-800/60 border border-gray-200/60 dark:border-gray-700/60 flex items-center justify-between gap-3 text-xs">
                  <div>
                    <span className="font-semibold text-gray-800 dark:text-gray-200 block">
                      Front-End Web Development
                    </span>
                    <span className="text-gray-500 dark:text-gray-400">
                      Ousos • 30 Hours
                    </span>
                  </div>
                  <span className="font-semibold text-brand-600 dark:text-brand-400 shrink-0">2024</span>
                </div>

                <div className="p-3.5 rounded-2xl bg-white/70 dark:bg-gray-800/60 border border-gray-200/60 dark:border-gray-700/60 flex items-center justify-between gap-3 text-xs">
                  <div>
                    <span className="font-semibold text-gray-800 dark:text-gray-200 block">
                      Python & C++ Programming
                    </span>
                    <span className="text-gray-500 dark:text-gray-400">
                      New Horizon
                    </span>
                  </div>
                  <span className="font-semibold text-brand-600 dark:text-brand-400 shrink-0">2023</span>
                </div>

                <div className="p-3.5 rounded-2xl bg-white/70 dark:bg-gray-800/60 border border-gray-200/60 dark:border-gray-700/60 flex items-center justify-between gap-3 text-xs">
                  <div>
                    <span className="font-semibold text-gray-800 dark:text-gray-200 block">
                      Microsoft Office Advanced
                    </span>
                    <span className="text-gray-500 dark:text-gray-400">
                      New Horizon
                    </span>
                  </div>
                  <span className="font-semibold text-brand-600 dark:text-brand-400 shrink-0">2021</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}