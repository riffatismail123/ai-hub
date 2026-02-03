"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Typewriter from "./components/Typewriter";

export default function HomePage() {
  return (
    <main className="min-h-screen text-white relative flex items-center justify-center">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-8 py-32 grid md:grid-cols-2 items-center gap-16">
        {/* Text */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-8 text-center md:text-left z-10"
        >
          <h1 className="text-5xl md:text-6xl font-extrabold leading-tight">
            Global AI & Digital <br />
            <span className="text-transparent bg-clip-text bg-linear-to-r from-cyan-400 via-indigo-500 to-purple-500 drop-shadow-[0_0_25px_rgba(99,102,241,0.8)]">
              <Typewriter
                words={["Innovation", "Automation", "Future Tech", "Intelligent Systems"]}
              />
            </span>
          </h1>

          <p className="text-white/70 text-lg max-w-xl">
            A world-class virtual conference sharing the future of AI-driven digital development.
          </p>

          <div className="flex flex-wrap gap-5 justify-center md:justify-start">
            <a
              href="/register"
              className="px-8 py-3 rounded-xl bg-indigo-600 shadow-[0_0_30px_#6366f1] hover:scale-105 transition"
            >
              Register Now
            </a>
            <a
              href="/agenda"
              className="px-8 py-3 rounded-xl border border-white/20 hover:bg-white/10 transition"
            >
              View Agenda
            </a>
          </div>
        </motion.div>

        {/* Hero Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="relative w-full max-w-md mx-auto md:mx-0"
        >
          <Image
            src="/webinar.jpg" // <-- must be in public folder
            alt="AI Conference"
            width={520}
            height={520}
            priority 
            className="rounded-3xl shadow-[0_0_60px_rgba(139,92,246,0.6)]"
          />
        </motion.div>
      </section>
    </main>
  );
}
