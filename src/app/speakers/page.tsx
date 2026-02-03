"use client";

import Typewriter from "../components/Typewriter";
import Image from "next/image";
import { motion } from "framer-motion";
import Header from "../components/Header";
import GlassBackground from "../components/GlassBackground";


const speakers = [
{
name: "Dr. Nova Axal",
title: "AI Systems Architect",
img: "/sp1.jpg",
desc: "Designing autonomous intelligence and scalable AI ecosystems.",
},
{
name: "Alexa Jian",
title: "Future Tech Researcher",
img: "/sp2.jpg",
desc: "Exploring next-gen digital intelligence and automation.",
},
{
name: "James Robel",
title: "AI Product Visionary",
img: "/sp3.jpg",
desc: "Building human-centered AI products at global scale.",
},
];


export default function SpeakersPage() {
return (
<main className="min-h-screen text-white">
<GlassBackground />



<section className="max-w-7xl mx-auto px-8 py-28">
<h2 className="text-5xl font-bold text-center mb-20">
  <Typewriter words={["AI Hub Speakers"]} />
</h2>



<div className="grid md:grid-cols-3 gap-14">
{speakers.map((s, i) => (
<motion.div
key={i}
whileHover={{ y: -12, scale: 1.03 }}
className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-[0_0_30px_rgba(139,92,246,0.3)]"
>
<Image
src={s.img}
alt={s.name}
width={260}
height={260}
className="rounded-2xl mb-6"
/>
<h3 className="text-2xl font-semibold">{s.name}</h3>
<p className="text-cyan-400 text-sm mt-1">{s.title}</p>
<p className="text-white/70 mt-4">{s.desc}</p>
</motion.div>
))}
</div>
</section>
</main>
);
}