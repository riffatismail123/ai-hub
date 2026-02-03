"use client";

import { motion } from "framer-motion";
import Header from "../components/Header";
import Typewriter from "../components/Typewriter";
import GlassBackground from "../components/GlassBackground";

const agendaItems = [
  {
    time: "09:00 – 09:30",
    title: "The Rise of Agentic AI",
    desc: "Understanding autonomous AI agents, goal-driven behavior, and why agentic systems are redefining modern software.",
    tag: "Trend",
  },
  {
    time: "09:30 – 10:15",
    title: "Agentic AI Architecture",
    desc: "Planning, memory, tools, reflection loops, evaluators, and orchestration layers in real-world agent systems.",
    tag: "Core Tech",
  },
  {
    time: "10:15 – 11:00",
    title: "Live Coding: Building an AI Agent",
    desc: "Task decomposition, tool calling, memory handling, and feedback loops using modern LLM stacks.",
    tag: "Live Coding",
  },
  {
    time: "11:00 – 11:30",
    title: "Pros of Agentic AI",
    desc: "Autonomy, scalability, reduced human effort, adaptive workflows, and continuous reasoning systems.",
    tag: "Benefits",
  },
  {
    time: "11:30 – 12:00",
    title: "Cons & Risks",
    desc: "Hallucinations, runaway agents, security risks, cost explosion, misalignment, and ethical challenges.",
    tag: "Risks",
  },
  {
    time: "12:00 – 12:30",
    title: "Human-in-the-Loop & Guardrails",
    desc: "Approvals, constraints, monitoring, evals, rollback strategies, and safe deployment patterns.",
    tag: "Safety",
  },
  {
    time: "12:30 – 13:00",
    title: "Future of Agentic AI",
    desc: "From copilots to autonomous organizations — trends shaping 2026 and beyond.",
    tag: "Future",
  },
];

export default function AgendaPage() {
  return (
    <main className="min-h-screen text-white">
      <GlassBackground />
      

      {/* Hero */}
      <section className="max-w-7xl mx-auto px-8 py-32 text-center">
        <motion.h1
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="text-6xl font-extrabold"
        >
          <Typewriter words={["Agentic AI"]} />
          <br />
          <span className="text-transparent bg-clip-text bg-linear-to-r from-cyan-400 via-indigo-500 to-purple-500">
          <Typewriter words={[" Conference Agenda "]} />
          </span>
        </motion.h1>

        <motion.p
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
          className="mt-8 text-white/70 max-w-2xl mx-auto"
        >
          Deep technical insights, live coding, and critical evaluation of autonomous AI systems.
        </motion.p>
      </section>

      {/* Timeline */}
      <section className="max-w-5xl mx-auto px-8 pb-32">
        <div className="relative border-l border-white/20 pl-10 space-y-14">
          {agendaItems.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.08 }}
              viewport={{ once: true }}
              className="relative"
            >
              {/* Neon Dot */}
              <span className="absolute -left-3.5 top-3 w-4 h-4 rounded-full bg-indigo-500 shadow-[0_0_20px_#6366f1]" />

              <div className="bg-white/5 backdrop-blur-xl border border-white/50 rounded-3xl p-8 shadow-[0_0_35px_rgba(139,92,246,0.3)]">
                <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
                  <span className="text-sm text-cyan-400 font-mono">
                    {item.time}
                  </span>
                  <span className="text-xs px-3 py-1 rounded-full bg-indigo-500/20 border border-indigo-400/30">
                    {item.tag}
                  </span>
                </div>

                <h3 className="text-2xl font-semibold mb-3">
                  {item.title}
                </h3>
                <p className="text-white/70 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </main>
  );
}
