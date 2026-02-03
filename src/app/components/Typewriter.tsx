"use client";


import { useEffect, useState } from "react";


export default function Typewriter({ words }: { words: string[] }) {
const [index, setIndex] = useState(0);
const [text, setText] = useState("");


useEffect(() => {
const word = words[index];
let i = 0;
const interval = setInterval(() => {
setText(word.slice(0, i));
i++;
if (i > word.length) clearInterval(interval);
}, 80);


const timeout = setTimeout(() => {
setIndex((prev) => (prev + 1) % words.length);
}, 2500);


return () => {
clearInterval(interval);
clearTimeout(timeout);
};
}, [index, words]);


return <span className="text-cyan-400">{text}</span>;
}

