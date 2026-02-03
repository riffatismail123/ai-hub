import type { Metadata } from "next";
import "./globals.css";
import Header from "./components/Header";
import GlassBackground from "./components/GlassBackground";

export const metadata: Metadata = {
  title: "AI Webminar | Global Digital Development",
  description:
    "A global AI webinar for digital innovation, automation, and future intelligence.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="relative min-h-screen text-white antialiased overflow-x-hidden">
        {/* Dark gradient background only */}
        <GlassBackground gradientColors={["#1e1b4b", "#3b2e82"]} />

        {/* Global Header */}
        <Header />

        {/* Page Content */}
        <main className="relative z-10">{children}</main>

        {/* Footer */}
        <footer className="relative z-10 py-10 text-center text-sm text-white/50">
          © 2026 AI-Hub · Global Conference· Digital Creation by riffat ismail 
        </footer>
      </body>
    </html>
  );
}
