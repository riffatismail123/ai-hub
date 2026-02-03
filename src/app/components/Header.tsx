"use client";


import Link from "next/link";


export default function Header() {
return (
<header className="sticky top-0 z-50 backdrop-blur-xl bg-white/40 border-b border-white/50">
<div className="max-w-7xl mx-auto px-8 py-5 flex justify-between items-center">
<div className="flex items-center gap-3">
<div className="w-9 h-9 bg-indigo-400 rounded-xl shadow-[0_0_20px_#6366f1]" />
<span className="font-semibold tracking-wide">AI Hub</span>
</div>
<nav className="flex gap-4">
{["/", "/speakers", "/agenda", "/register"].map((path, i) => (
<Link
key={i}
href={path}
className="px-4 py-2 rounded-xl text-sm bg-white/40 border border-white/50 hover:bg-indigo-400/20 hover:shadow-[0_0_20px_#6366f1] transition"
>
{path === "/" ? "Home" : path.replace("/", "")}
</Link>
))}
</nav>
</div>
</header>
);
}