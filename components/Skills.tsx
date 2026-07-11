// components/Skills.tsx

"use client";

import { motion } from "framer-motion";
import { skills } from "@/lib/data";

export default function Skills() {
  return (
    <section className="py-20 bg-transparent relative">
      <div className="absolute inset-0 bg-gray-50/50 dark:bg-[#09090b]/50 -z-10" />
      <div className="max-w-6xl mx-auto px-4">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Skills & Technologies
          </h2>
          <p className="text-gray-600 dark:text-zinc-400 font-light text-lg">
            Technologies I work with
          </p>
        </motion.div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {skills.map((skill, index) => (
            <SkillBar key={skill.name} skill={skill} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

// Skill Bar Component
function SkillBar({ skill, index }: { skill: any; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -50 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
    >
      <div className="flex items-center justify-between mb-2">
        <span className="flex items-center gap-3 font-semibold text-lg">
          <span className="text-3xl">{skill.icon}</span>
          {skill.name}
        </span>
        <span className="text-gray-600 dark:text-zinc-400 font-light font-bold">
          {skill.level}%
        </span>
      </div>

      {/* Progress Bar Background */}
      <div className="h-4 bg-gray-200/50 dark:bg-zinc-800/50 backdrop-blur-sm rounded-full overflow-hidden shadow-inner border border-gray-200 dark:border-white/5">
        {/* Animated Progress */}
        <motion.div
          className="h-full bg-gradient-to-r from-blue-500 to-purple-500 shadow-[0_0_15px_rgba(168,85,247,0.5)] rounded-full relative overflow-hidden"
          initial={{ width: 0 }}
          whileInView={{ width: `${skill.level}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: index * 0.1, ease: "easeOut" }}
        >
          {/* Shine effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shimmer" />
        </motion.div>
      </div>
    </motion.div>
  );
}
