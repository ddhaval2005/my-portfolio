"use client";

import { motion } from "framer-motion";

interface TextRevealProps {
  text: string;
  className?: string;
  delay?: number;
}

export default function TextReveal({ text, className = "", delay = 0 }: TextRevealProps) {
  // Split text into words for staggered reveal
  const words = text.split(" ");

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: delay,
      },
    },
  };

  const item = {
    hidden: { y: "150%", opacity: 0 },
    show: {
      y: "0%",
      opacity: 1,
      transition: { ease: [0.76, 0, 0.24, 1] as const, duration: 0.8 },
    },
  };

  return (
    <motion.div
      variants={container}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-50px" }}
      className={`flex flex-wrap ${className}`}
    >
      {words.map((word, i) => (
        <div key={i} className="overflow-hidden mr-[0.25em] pb-[0.2em] mb-[-0.2em]">
          <motion.div variants={item} className="inline-block">
            {word}
          </motion.div>
        </div>
      ))}
    </motion.div>
  );
}
