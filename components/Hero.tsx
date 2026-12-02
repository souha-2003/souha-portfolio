"use client";

import { ArrowRight, Download, Terminal, Database, ShieldCheck, Sparkles, Code2, Layers } from "lucide-react";

export default function Hero() {
  return (
    <section id="about" className="relative pt-32 pb-20 md:pt-44 md:pb-32 overflow-hidden bg-mesh">
      {/* Decorative Glow Elements */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-brand-400/20 dark:bg-brand-600/10 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Bio & Value Proposition */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            {/* Status Pill */}
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-brand-100/80 dark:bg-brand-950/60 border border-brand-200 dark:border-brand-800/80 text-brand-800 dark:text-brand-300 text-xs font-semibold shadow-xs">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span>Backend Engineer & Distributed Systems Specialist</span>
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-extrabold tracking-tight text-gray-900 dark:text-white leading-[1.12]">
              Building <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-700 via-brand-600 to-brand-400">Scalable Backend</span> Systems &amp; APIs.
            </h1>

            {/* Sub-headline */}
            <p className="text-base sm:text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              Hi, I&apos;m <strong className="text-gray-900 dark:text-white font-semibold">Souha Al Tahhan</strong>. 
              Information Engineering graduate with <span className="text-brand-700 dark:text-brand-400 font-medium">Excellence Honors (GPA 3.46/4.00)</span> from Al-Shahbaa University. 
              Specializing in <strong className="text-gray-900 dark:text-white font-semibold">Laravel</strong>, Modular Monoliths, Multi-Tenant SaaS architectures, and event-driven backend systems.
            </p>

            {/* Location & Availability */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 text-xs sm:text-sm text-gray-500 dark:text-gray-400">
              <span>📍 Aleppo, Syria</span>
              <span className="text-emerald-600 dark:text-emerald-400 font-medium">● Available for Opportunities</span>
            </div>

            {/* Quick Tech Highlights */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5 pt-2">
              <span className="px-3 py-1 rounded-lg text-xs font-medium bg-white/80 dark:bg-gray-800/80 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-200 flex items-center space-x-1.5">
                <Terminal className="w-3.5 h-3.5 text-brand-600" />
                <span>Laravel & PHP</span>
              </span>
              <span className="px-3 py-1 rounded-lg text-xs font-medium bg-white/80 dark:bg-gray-800/80 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-200 flex items-center space-x-1.5">
                <Layers className="w-3.5 h-3.5 text-brand-600" />
                <span>Modular Architecture & SaaS</span>
              </span>
              <span className="px-3 py-1 rounded-lg text-xs font-medium bg-white/80 dark:bg-gray-800/80 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-200 flex items-center space-x-1.5">
                <Database className="w-3.5 h-3.5 text-brand-600" />
                <span>MySQL & Eloquent ORM</span>
              </span>
              <span className="px-3 py-1 rounded-lg text-xs font-medium bg-white/80 dark:bg-gray-800/80 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-200 flex items-center space-x-1.5">
                <Code2 className="w-3.5 h-3.5 text-brand-600" />
                <span>Next.js & React</span>
              </span>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center lg:justify-start gap-3 pt-4">
              <a
                href="#projects"
                className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 px-5 py-3 rounded-xl text-sm font-medium text-white bg-gradient-to-r from-brand-700 to-brand-600 hover:from-brand-800 hover:to-brand-700 shadow-md shadow-brand-600/25 hover:shadow-lg hover:shadow-brand-600/35 transition-all duration-200"
              >
                <span>View Engineering Projects</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <div className="flex items-center justify-center gap-3 w-full sm:w-auto">
                <a
                  href="/Souha_Al_Tahhan_CV.pdf"
                  download
                  className="flex-1 sm:flex-initial inline-flex items-center justify-center space-x-2 px-4 py-3 rounded-xl text-sm font-medium text-brand-700 dark:text-brand-300 bg-brand-50 dark:bg-brand-950/60 border border-brand-200 dark:border-brand-800 hover:bg-brand-100 dark:hover:bg-brand-900/60 transition-all duration-200"
                >
                  <Download className="w-4 h-4" />
                  <span>Download CV</span>
                </a>
                <a
                  href="#contact"
                  className="flex-1 sm:flex-initial inline-flex items-center justify-center space-x-2 px-4 py-3 rounded-xl text-sm font-medium text-gray-800 dark:text-gray-200 bg-white/90 dark:bg-gray-800/90 hover:bg-brand-50 dark:hover:bg-gray-700 border border-gray-200 dark:border-gray-700 shadow-sm transition-all duration-200"
                >
                  <span>Contact Souha</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Engineering Snapshot Card */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-md">
              {/* Decorative behind glow */}
              <div className="absolute inset-0 bg-gradient-to-tr from-brand-500/20 to-purple-500/20 rounded-3xl blur-2xl -z-10" />

              <div className="glass-card p-6 sm:p-8 rounded-3xl shadow-xl space-y-6">
                {/* Header profile info */}
                <div className="flex items-center space-x-4">
                  <div className="relative">
                    <img
                      src="/assets/avatar.jpg"
                      alt="Souha Al Tahhan"
                      className="w-16 h-16 rounded-2xl object-cover ring-2 ring-brand-300 dark:ring-brand-700 shadow-md"
                    />
                    <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-emerald-500 ring-2 ring-white dark:ring-gray-900 flex items-center justify-center">
                      <ShieldCheck className="w-3 h-3 text-white" />
                    </div>
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-lg text-gray-900 dark:text-white">
                      Souha Al Tahhan
                    </h3>
                    <p className="text-xs text-brand-600 dark:text-brand-400 font-medium">
                      Backend Software Engineer
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      Aleppo, Syria • Distributed Systems
                    </p>
                  </div>
                </div>

                {/* System Specs Metrics Grid */}
                <div className="grid grid-cols-2 gap-3 pt-2">
                  <div className="p-3.5 rounded-2xl bg-brand-50/70 dark:bg-brand-950/40 border border-brand-100 dark:border-brand-900/50">
                    <span className="text-xs text-gray-500 dark:text-gray-400 block font-medium">Primary Focus</span>
                    <span className="font-bold text-sm text-brand-800 dark:text-brand-300">Backend & APIs</span>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-brand-50/70 dark:bg-brand-950/40 border border-brand-100 dark:border-brand-900/50">
                    <span className="text-xs text-gray-500 dark:text-gray-400 block font-medium">Frameworks</span>
                    <span className="font-bold text-sm text-brand-800 dark:text-brand-300">Laravel</span>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-brand-50/70 dark:bg-brand-950/40 border border-brand-100 dark:border-brand-900/50">
                    <span className="text-xs text-gray-500 dark:text-gray-400 block font-medium">Industry Intern</span>
                    <span className="font-bold text-sm text-brand-800 dark:text-brand-300">ISS Group</span>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-brand-50/70 dark:bg-brand-950/40 border border-brand-100 dark:border-brand-900/50">
                    <span className="text-xs text-gray-500 dark:text-gray-400 block font-medium">API Standards</span>
                    <span className="font-bold text-sm text-brand-800 dark:text-brand-300">OpenAPI & Swagger</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
