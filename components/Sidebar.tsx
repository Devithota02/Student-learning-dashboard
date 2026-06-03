"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Home,
  BookOpen,
  Activity,
  Settings,
} from "lucide-react";

const items = [
  { name: "Home", icon: Home },
  { name: "Courses", icon: BookOpen },
  { name: "Activity", icon: Activity },
  { name: "Settings", icon: Settings },
];

export default function Sidebar() {
  const [active, setActive] = useState("Home");

  return (
    <nav className="w-72 bg-zinc-900 border-r border-zinc-800 p-6 hidden md:block">
      <h2 className="text-xl font-bold mb-8">
        Dashboard
      </h2>

      <ul className="space-y-2">
        {items.map((item) => {
          const Icon = item.icon;

          return (
            <li key={item.name}>
              <button
                onClick={() => setActive(item.name)}
                className="relative flex items-center gap-3 w-full px-3 py-3 rounded-xl"
              >
                {active === item.name && (
                  <motion.div
                    layoutId="sidebar-highlight"
                    className="absolute inset-0 rounded-xl bg-zinc-800"
                    transition={{
                      type: "spring",
                      stiffness: 300,
                      damping: 20,
                    }}
                  />
                )}

                <Icon
                  size={20}
                  className="relative z-10"
                />

                <span className="relative z-10">
                  {item.name}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}