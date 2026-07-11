// components/About.tsx

"use client";

import { motion } from "framer-motion";
import { personalInfo } from "@/lib/data";
import { Code2, Sparkles, Rocket } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import ParallaxImage from "./ParallaxImage";
import MagneticButton from "./MagneticButton";
import TextReveal from "./TextReveal";

export default function About() {
  const features = [
    {
      icon: <Code2 size={32} />,
      title: "Clean Code",
      description: "Writing maintainable, scalable, and efficient code",
    },
    {
      icon: <Sparkles size={32} />,
      title: "Modern Design",
      description: "Creating beautiful, user-friendly interfaces",
    },
    {
      icon: <Rocket size={32} />,
      title: "Fast Performance",
      description: "Optimizing for speed and best practices",
    },
  ];

  return (
    <section id="about" className="py-20 bg-transparent relative">
      <div className="absolute inset-0 bg-white/40 dark:bg-[#09090b]/80 -z-10" />
      <div className="max-w-6xl mx-auto px-4">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <TextReveal text="About Me" className="text-4xl md:text-5xl font-bold mb-4 justify-center" />
          <div className="w-20 h-1 bg-blue-600 mx-auto rounded-full mt-2" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <TextReveal text="Passionate Developer & Problem Solver" className="text-3xl font-bold mb-4" />
            <p className="text-gray-600 dark:text-zinc-400 text-lg mb-6 leading-relaxed font-light">
              {personalInfo.bio}
            </p>
            <p className="text-gray-600 dark:text-zinc-400 text-lg mb-6 leading-relaxed font-light">
              I specialize in building modern web applications using the latest
              technologies. My focus is on creating seamless user experiences
              while maintaining clean, efficient code.
            </p>
            <Link href="/about">
              <MagneticButton className="inline-block">
                <motion.button
                  className="px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  More About Me
                </motion.button>
              </MagneticButton>
            </Link>
          </motion.div>

          <motion.div
            className="relative w-full max-w-md mx-auto aspect-square bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 rounded-2xl shadow-2xl overflow-hidden p-2"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="relative w-full h-full rounded-2xl shadow-2xl overflow-hidden p-2">
              <div className="absolute inset-0 bg-white/10 backdrop-blur-sm z-10" />
              <div className="relative w-full h-full rounded-xl overflow-hidden z-20">
                <ParallaxImage 
                  src="/profile.jpg"
                  alt="Dhaval Dharaiya"
                />
              </div>
              <div className="absolute top-4 right-4 w-20 h-20 bg-white/20 rounded-full animate-pulse z-0" />
              <div className="absolute bottom-4 left-4 w-16 h-16 bg-white/20 rounded-full animate-pulse animation-delay-2000 z-0" />
            </div>
          </motion.div>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              className="text-center p-6 glass-card rounded-2xl"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
            >
              <div className="inline-block p-4 bg-blue-100 dark:bg-blue-900 rounded-full text-blue-600 dark:text-blue-400 mb-4">
                {feature.icon}
              </div>
              <h4 className="text-xl font-bold mb-2">{feature.title}</h4>
              <p className="text-gray-600 dark:text-zinc-400 font-light">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
