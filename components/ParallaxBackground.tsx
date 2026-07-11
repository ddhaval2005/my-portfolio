"use client";

import { motion, useScroll, useTransform } from "framer-motion";

export default function ParallaxBackground() {
  const { scrollY } = useScroll();
  
  // Parallax transforms for different orbs
  const y1 = useTransform(scrollY, [0, 1000], [0, -150]);
  const y2 = useTransform(scrollY, [0, 1000], [0, -300]);
  const y3 = useTransform(scrollY, [0, 1000], [0, -100]);

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none -z-20 hidden md:block">
      {/* Top right glowing orb */}
      <motion.div
        style={{ y: y1 }}
        className="absolute top-20 right-20 w-96 h-96 bg-blue-500/10 dark:bg-blue-600/10 rounded-full blur-3xl"
      />
      
      {/* Middle left glowing orb */}
      <motion.div
        style={{ y: y2 }}
        className="absolute top-[40rem] left-10 w-[30rem] h-[30rem] bg-purple-500/10 dark:bg-purple-600/10 rounded-full blur-3xl"
      />
      
      {/* Bottom right glowing orb */}
      <motion.div
        style={{ y: y3 }}
        className="absolute top-[80rem] right-40 w-80 h-80 bg-indigo-500/10 dark:bg-indigo-600/10 rounded-full blur-3xl"
      />
    </div>
  );
}
