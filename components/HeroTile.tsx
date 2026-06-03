"use client";

import { motion } from "framer-motion";

export default function HeroTile() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        type: "spring",
        stiffness: 300,
        damping: 20,
      }}
      whileHover={{ scale: 1.01 }}
      className="relative overflow-hidden bg-zinc-900 rounded-3xl p-6 border border-zinc-800"
    >
      {/* Gradient Glow */}
      <div className="absolute -top-20 -right-20 h-48 w-48 rounded-full bg-purple-500/10 blur-3xl" />
      <div className="absolute -bottom-20 -left-20 h-48 w-48 rounded-full bg-cyan-500/10 blur-3xl" />

      <div className="relative z-10">
        <h1 className="text-4xl md:text-5xl font-bold">
          Welcome back, Devi 👋
        </h1>

        <p className="text-zinc-400 mt-3">
          Keep your learning streak alive and continue mastering new skills.
        </p>

        <div className="mt-8 inline-flex items-center gap-2 rounded-full border border-orange-500/20 bg-orange-500/10 px-4 py-2">
          <span className="text-xl">🔥</span>
          <span className="font-medium">
            15 Day Learning Streak
          </span>
        </div>
      </div>
    </motion.section>
  );
}