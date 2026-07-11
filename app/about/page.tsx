// app/about/page.tsx

"use client";

import { motion } from "framer-motion";
import { personalInfo, experience, skills } from "@/lib/data";
import { Download, Briefcase, GraduationCap } from "lucide-react";
import ParallaxImage from "@/components/ParallaxImage";
import Image from "next/image";
import TextReveal from "@/components/TextReveal";

export default function AboutPage() {
  return (
    <div className="min-h-screen py-20 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <TextReveal text="About Me" className="text-5xl font-bold mb-4 justify-center" />
          <TextReveal text="Get to know me better" className="text-xl text-gray-600 dark:text-zinc-400 font-light justify-center" delay={0.2} />
        </motion.div>

        {/* Bio Section */}
        <motion.div
          className="glass-card rounded-2xl p-8 md:p-12 mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-4">{personalInfo.name}</h2>
              <p className="text-xl text-blue-600 mb-4">{personalInfo.role}</p>
              <p className="text-gray-600 dark:text-zinc-400 font-light mb-6 leading-relaxed">
                {personalInfo.bio}
              </p>
              <div className="space-y-2 mb-6">
                <p className="flex items-center gap-2">
                  <span className="font-semibold">📧 Email:</span>
                  {personalInfo.email}
                </p>
                <p className="flex items-center gap-2">
                  <span className="font-semibold">📱 Phone:</span>
                  {personalInfo.phone}
                </p>
                <p className="flex items-center gap-2">
                  <span className="font-semibold">📍 Location:</span>
                  {personalInfo.location}
                </p>
              </div>
              <a
                href={personalInfo.resume}
                download
                className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                <Download size={20} />
                Download Resume
              </a>
            </div>
            <div className="relative aspect-square w-full max-w-md mx-auto bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl p-2 overflow-hidden shadow-xl">
              <div className="relative w-full h-full rounded-xl overflow-hidden">
                <ParallaxImage
                  src="/profile.jpg"
                  alt="Dhaval Dharaiya"
                  priority
                />
              </div>
            </div>
          </div>
        </motion.div>

        {/* Experience Timeline */}
        <motion.div
          className="mb-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
        >
          <h2 className="text-3xl font-bold mb-12 flex items-center gap-2">
            <Briefcase className="text-blue-600" />
            My Journey
          </h2>
          
          <div className="relative border-l border-gray-200 dark:border-zinc-800 ml-4 md:ml-8 pl-8 md:pl-12 space-y-12">
            {experience.map((exp, index) => (
              <motion.div
                key={index}
                className="relative"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 + index * 0.1, duration: 0.5 }}
              >
                {/* Timeline Dot */}
                <motion.div 
                  className="absolute -left-[41px] md:-left-[57px] top-1.5 w-5 h-5 rounded-full bg-[#09090b] border-4 border-blue-600 shadow-[0_0_10px_rgba(37,99,235,0.5)] z-10"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + index * 0.1, type: "spring", stiffness: 100 }}
                />
                
                {/* Content Card */}
                <div className="glass-card rounded-2xl p-6 md:p-8 hover:border-blue-500/50 dark:hover:border-blue-400/50 transition-all duration-300">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-4">
                    <div>
                      <span className="text-3xl mr-2 inline-block align-middle">{exp.logo}</span>
                      <h3 className="text-xl md:text-2xl font-bold inline-block align-middle">{exp.role}</h3>
                      <p className="text-blue-600 dark:text-blue-400 font-semibold mt-1">{exp.company}</p>
                    </div>
                    <span className="px-4 py-1.5 bg-blue-50 dark:bg-blue-900/30 border border-blue-200 dark:border-blue-700/50 text-blue-800 dark:text-blue-300 rounded-full text-sm font-medium self-start md:self-center">
                      {exp.duration}
                    </span>
                  </div>
                  <p className="text-gray-600 dark:text-zinc-400 font-light leading-relaxed">
                    {exp.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Skills Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          <h2 className="text-3xl font-bold mb-8 flex items-center gap-2">
            <GraduationCap className="text-blue-600" />
            Skills & Expertise
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {skills.map((skill, index) => (
              <motion.div
                key={skill.name}
                className="glass-card rounded-2xl p-6 text-center"
                whileHover={{ y: -5 }}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
              >
                <div className="text-4xl mb-2">{skill.icon}</div>
                <h3 className="font-bold">{skill.name}</h3>
                <div className="mt-2 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <motion.div
                    className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full shadow-[0_0_10px_rgba(168,85,247,0.5)]"
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 + index * 0.05, duration: 0.8 }}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
