"use client";

import { motion } from "framer-motion";
import { skills } from "@/lib/data";

export default function Marquee() {
  // We duplicate the skills list several times so it loops seamlessly
  const duplicatedSkills = [...skills, ...skills, ...skills, ...skills];

  return (
    <div className="relative flex overflow-hidden bg-blue-600 py-6 transform -rotate-2 -mx-4 shadow-2xl z-20">
      <motion.div
        className="flex whitespace-nowrap gap-12 items-center"
        animate={{
          x: ["0%", "-50%"],
        }}
        transition={{
          duration: 20,
          ease: "linear",
          repeat: Infinity,
        }}
      >
        {duplicatedSkills.map((skill, index) => (
          <div key={`${skill.name}-${index}`} className="flex items-center gap-4">
            <span className="text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-white" style={{ WebkitTextStroke: "1px rgba(255,255,255,0.8)"}}>
              {skill.name.toUpperCase()}
            </span>
            <span className="text-3xl text-white/50">•</span>
          </div>
        ))}
      </motion.div>
    </div>
  );
}
