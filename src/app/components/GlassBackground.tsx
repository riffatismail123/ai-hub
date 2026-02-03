"use client";

import { motion } from "framer-motion";

type GlassBackgroundProps = {
  gradientColors?: [string, string]; // start and end colors
};

export default function GlassBackground({
  gradientColors = ["#1e1b4b", "#3b2e82"],
}: GlassBackgroundProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="fixed inset-0 -z-10"
      style={{
        background: `linear-gradient(135deg, ${gradientColors[0]}, ${gradientColors[1]})`,
      }}
    />
  );
}
