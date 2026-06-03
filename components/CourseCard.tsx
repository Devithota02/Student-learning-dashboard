"use client";

import { motion } from "framer-motion";
import { Code, LayoutDashboard, FileCode, Gauge } from "lucide-react";

interface CourseCardProps {
  title: string;
  progress: number;
  icon_name: string;
}

export default function CourseCard({
  title,
  progress,
  icon_name,
}: CourseCardProps) {
  const icons = {
    Code,
    LayoutDashboard,
    FileCode,
    Gauge,
  };

  const Icon =
    icons[icon_name as keyof typeof icons] || Code;

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.02 }}
      transition={{
        type: "spring",
        stiffness: 300,
        damping: 20,
      }}
      className="relative overflow-hidden bg-zinc-900 border border-zinc-800 rounded-3xl p-5 min-h-[150px] transition-all duration-300 hover:border-green-500"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-green-500/5 via-transparent to-cyan-500/5 rounded-3xl" />

      <div className="relative z-10">
        <div className="flex items-center gap-3 mb-4">
          <Icon size={24} />
          <h3 className="font-semibold">{title}</h3>
        </div>

        <div className="w-full h-3 bg-zinc-800 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-green-500"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 1.2 }}
          />
        </div>

        <p className="mt-2 text-sm text-zinc-400">
          {progress}% Complete
        </p>
      </div>
    </motion.article>
  );
}