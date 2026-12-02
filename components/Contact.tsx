"use client";

import { useState } from "react";
import { Mail, Phone, MapPin, Send, Github, Linkedin, MessageSquare, CheckCircle } from "lucide-react";

export default function Contact() {
  const [copied, setCopied] = useState<string | null>(null);

  const copyToClipboard = (text: string, type: string) => {
    navigator.clipboard.writeText(text);
    setCopied(type);
    setTimeout(() => setCopied(null), 2500);
  };

  return (
    <section id="contact" className="py-28 relative overflow-hidden bg-gradient-to-br from-brand-100/50 via-white via-60% to-brand-100/30 dark:from-brand-950/40 dark:via-[#0d0914] dark:via-60% dark:to-brand-950/20 border-t border-brand-200/60 dark:border-brand-900/40">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-brand-100/70 dark:bg-brand-950/60 border border-brand-200 dark:border-brand-800/80 text-brand-800 dark:text-brand-300 text-xs font-semibold">
            <span>Direct Channels</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-extrabold text-gray-900 dark:text-white tracking-tight">
            Let&apos;s Connect & Build Together
          </h2>
          <p className="text-gray-600 dark:text-gray-300 text-base sm:text-lg">
            Whether you have a challenging backend role, a SaaS project, or want to discuss architecture, feel free to reach out.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {/* Email Card */}
          <div className="glass-card p-6 rounded-3xl flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-brand-100 dark:bg-brand-950/60 text-brand-700 dark:text-brand-300 flex items-center justify-center">
                <Mail className="w-6 h-6" />
              </div>
              <h3 className="font-heading font-bold text-lg text-gray-900 dark:text-white">
                Email Address
              </h3>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                Direct inquiries and recruitment contact
              </p>
            </div>
            <div className="space-y-2 pt-2 border-t border-gray-100 dark:border-gray-800">
              <a
                href="mailto:souhaaltahhan@gmail.com"
                className="text-sm font-semibold text-brand-700 dark:text-brand-300 hover:no-underline block truncate"
              >
                souhaaltahhan@gmail.com
              </a>
              <button
                onClick={() => copyToClipboard("souhaaltahhan@gmail.com", "email")}
                className="text-xs font-medium text-gray-500 hover:text-brand-600 flex items-center space-x-1"
              >
                {copied === "email" ? (
                  <>
                    <CheckCircle className="w-3.5 h-3.5 text-emerald-500" />
                    <span className="text-emerald-500">Copied to clipboard!</span>
                  </>
                ) : (
                  <span>Click to copy email</span>
                )}
              </button>
            </div>
          </div>

          {/* WhatsApp / Phone Card */}
          <div className="glass-card p-6 rounded-3xl flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 flex items-center justify-center">
                <Phone className="w-6 h-6" />
              </div>
              <h3 className="font-heading font-bold text-lg text-gray-900 dark:text-white">
                Phone & WhatsApp
              </h3>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                Quick discussions and direct messages
              </p>
            </div>
            <div className="space-y-2 pt-2 border-t border-gray-100 dark:border-gray-800">
              <a href="tel:+963968788269" className="text-sm font-semibold text-emerald-700 dark:text-emerald-400 hover:text-emerald-800 block no-underline mb-2">+963 968 788 269</a><a href="https://wa.me/963968788269" target="_blank" rel="noopener noreferrer" aria-label="Open in WhatsApp" className="inline-flex p-2.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-100 dark:hover:bg-emerald-900/60 border border-emerald-200/70 dark:border-emerald-800/70 transition-colors"><svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true"><path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.375c1.469.797 3.109 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-2 1.422-.531.078-1.203.109-1.938-.125-.453-.141-1.031-.328-1.766-.641-3.094-1.328-5.109-4.453-5.266-4.656-.156-.203-1.266-1.688-1.266-3.219s.797-2.281 1.078-2.594c.281-.312.609-.391.813-.391.203 0 .406 0 .578.016.188.016.438-.078.688.516.25.609.859 2.094.938 2.25.078.156.125.344.031.547-.094.203-.141.328-.281.5-.141.172-.297.375-.422.5-.141.141-.297.297-.125.594.172.297.766 1.266 1.641 2.047 1.125 1 2.078 1.313 2.375 1.453.297.141.469.125.641-.078.172-.203.75-.875.953-1.172.203-.297.406-.25.672-.156.266.094 1.703.813 2 .953.297.141.484.219.563.344.078.125.078.719-.172 1.422z"/></svg></a>
            </div>
          </div>

          {/* Location & Links */}
          <div className="glass-card p-6 rounded-3xl flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-blue-100 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 flex items-center justify-center">
                <MapPin className="w-6 h-6" />
              </div>
              <h3 className="font-heading font-bold text-lg text-gray-900 dark:text-white">
                Location & Socials
              </h3>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                Aleppo, Syria • Remote Ready
              </p>
            </div>
            <div className="flex items-center space-x-3 pt-2 border-t border-gray-100 dark:border-gray-800">
              <a
                href="https://linkedin.com/in/souha-al-tahhan"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-brand-50 dark:bg-brand-950/60 text-brand-700 dark:text-brand-300 hover:bg-brand-100 dark:hover:bg-brand-900 transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="https://github.com/souha-2003"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-brand-50 dark:bg-brand-950/60 text-brand-700 dark:text-brand-300 hover:bg-brand-100 dark:hover:bg-gray-700 transition-colors"
                aria-label="GitHub"
              >
                <Github className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
