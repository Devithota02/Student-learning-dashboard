"use client";

import { motion } from "framer-motion";

export default function ActivityTile() {
  const activityData = Array.from({ length: 35 });

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        type: "spring",
        stiffness: 300,
        damping: 20,
        delay: 0.2,
      }}
      whileHover={{ scale: 1.01 }}
      className="relative overflow-hidden bg-zinc-900 rounded-3xl p-6 border border-zinc-800"
    >
      {/* Glow Effect */}
      <div className="absolute top-0 right-0 h-32 w-32 bg-green-500/10 blur-3xl rounded-full" />

      <div className="relative z-10">
        <h2 className="font-semibold text-lg mb-4">
          Activity
        </h2>

        <p className="text-zinc-400 text-sm mb-6">
          Learning activity over the last 35 days
        </p>

        <div className="grid grid-cols-7 gap-2">
          {activityData.map((_, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{
                delay: index * 0.02,
                duration: 0.3,
              }}
              className={`w-5 h-5 rounded-md ${
                index % 4 === 0
                  ? "bg-green-500"
                  : "bg-green-500/50"
              }`}
            />
          ))}
        </div>
      </div>
    </motion.section>
  );
}