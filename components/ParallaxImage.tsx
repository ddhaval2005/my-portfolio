"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";

interface ParallaxImageProps {
  src: string;
  alt: string;
  className?: string;
  imageClassName?: string;
  priority?: boolean;
}

export default function ParallaxImage({ src, alt, className = "", imageClassName = "object-top", priority = false }: ParallaxImageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Track scroll progress of this specific container
  // "start end" means when the top of the container hits the bottom of the viewport
  // "end start" means when the bottom of the container hits the top of the viewport
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  // Determine translation range based on image alignment to prevent clipping the aligned edge
  const yRange = imageClassName.includes("top") 
    ? ["0%", "15%"] 
    : imageClassName.includes("bottom") 
      ? ["-15%", "0%"] 
      : ["-10%", "10%"];

  const y = useTransform(scrollYProgress, [0, 1], yRange);

  return (
    <div 
      ref={containerRef} 
      className={`relative overflow-hidden w-full h-full ${className}`}
    >
      <motion.div 
        style={{ y }} 
        className="absolute inset-0 w-full h-full"
      >
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          className={`object-cover scale-120 ${imageClassName}`} 
        />
      </motion.div>
    </div>
  );
}
