// File: app/layout.tsx
// Version: 2026.2.001 | Path: C:\Code\loanforge-docs\app\layout.tsx
// Root layout — LoanForge Documentation Platform
// Powered by skipLogic™ · Edson Technologies

import "./global.css";
import type { ReactNode } from "react";
import type { Metadata } from "next";
import { RootProvider } from "fumadocs-ui/provider";
import { Outfit, Source_Sans_3, JetBrains_Mono } from "next/font/google";
import { AIChatWidget } from "@/components/AIChatWidget";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  variable: "--font-source-sans",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  title: {
    template: "%s — LoanForge Docs",
    default: "LoanForge Documentation",
  },
  description:
    "Complete documentation and training for the LoanForge lending platform. Powered by skipLogic™.",
  keywords: [
    "LoanForge",
    "skipLogic",
    "lending platform",
    "loan origination",
    "DSCR",
    "documentation",
  ],
  authors: [{ name: "Edson Technologies" }],
  openGraph: {
    title: "LoanForge Documentation",
    description:
      "Complete documentation and training for the LoanForge lending platform.",
    url: "https://docs.loanforge.io",
    siteName: "LoanForge Docs",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${sourceSans.variable} ${jetbrainsMono.variable} dark`}
      suppressHydrationWarning
    >
      <body className="lf-noise">
        <RootProvider
          theme={{
            defaultTheme: "dark",
            forcedTheme: "dark",
          }}
        >
          {children}
          <AIChatWidget />
        </RootProvider>
      </body>
    </html>
  );
}
