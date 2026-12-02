import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://souha-2003.github.io/portfolio"),
  title: "Souha Al Tahhan | Software Engineer & Backend Specialist",
  description:
    "Portfolio of Souha Al Tahhan – Software Engineer & Backend Specialist (Laravel, Next.js, Distributed Systems, LangChain RAG). Graduated with Excellence Honors from Al-Shahbaa University.",
  keywords: [
    "Souha Al Tahhan",
    "Software Engineer",
    "Laravel Developer",
    "Backend Developer",
    "Next.js",
    "Modular Monolith",
    "SaaS",
    "Distributed Systems"
  ],
  authors: [{ name: "Souha Al Tahhan" }],
  openGraph: {
    title: "Souha Al Tahhan | Software Engineer",
    description: "Backend & Modular Systems Architect | Laravel, Next.js, AI RAG",
    url: "https://souha-2003.github.io/portfolio",
    siteName: "Souha Al Tahhan Portfolio",
    images: [
      {
        url: "/assets/real/careerx_admin_dashboard.png",
        width: 1200,
        height: 630,
        alt: "Souha Al Tahhan Portfolio"
      }
    ],
    locale: "en_US",
    type: "website"
  }
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('theme');if(t==='dark'||(!t&&window.matchMedia('(prefers-color-scheme: dark)').matches)){document.documentElement.classList.add('dark');}}catch(e){}})();`,
          }}
        />
      </head>
      <body className="min-h-screen bg-[#fcfbfe] text-[#1c152a] dark:bg-[#0d0914] dark:text-[#f3f0f9] antialiased selection:bg-brand-200 selection:text-brand-900">
        {children}
      </body>
    </html>
  );
}
