"use client";

import Header from "../components/Header";
import GlassBackground from "../components/GlassBackground";
import Typewriter from "../components/Typewriter";
export default function RegisterPage() {
  return (
    <main className="min-h-screen text-white">
      <GlassBackground />
      

      <section className="max-w-3xl mx-auto px-8 py-32 text-center">
        <h1 className="text-5xl font-bold mb-6">
            <Typewriter words={[" Register for AI Hub "]} />

        </h1>
        <p className="text-white/70 mb-10">
          Fill out the form below to secure your spot at the Agentic AI Conference.
        </p>

        {/* Placeholder form */}
        <form className="flex flex-col gap-4">
          <input
            type="text"
            placeholder="Full Name"
            className="px-4 py-3 rounded-xl bg-white/5 border border-white/20 placeholder-white/50 text-white"
          />
          <input
            type="email"
            placeholder="Email Address"
            className="px-4 py-3 rounded-xl bg-white/5 border border-white/20 placeholder-white/50 text-white"
          />
          <button
            type="submit"
            className="px-6 py-3 mt-4 rounded-xl bg-indigo-600 hover:scale-105 transition shadow-[0_0_20px_#6366f1]"
          >
            Register Now
          </button>
        </form>
      </section>
    </main>
  );
}
