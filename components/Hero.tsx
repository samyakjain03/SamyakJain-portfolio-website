"use client";

import { motion } from "framer-motion";
// Removed the {} to use Default Imports for these components
import AuroraBackground from "./AuroraBackground"; 
import MagneticButton from "./MagneticButton";
import Link from "next/link";

// Changed back to a Named Export so app/page.tsx doesn't break
export function Hero() {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.3 },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
  };

  return (
    <AuroraBackground>
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 flex flex-col items-center justify-center text-center px-4"
      >
        <motion.div variants={item} className="mb-4">
          <span className="px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-sm font-medium text-blue-300 backdrop-blur-md">
            Architecting the Future of Web & PropTech
          </span>
        </motion.div>

        <motion.h1 
          variants={item}
          className="text-5xl md:text-7xl font-extrabold tracking-tight text-white mb-6 drop-shadow-lg"
        >
          Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">Samyak Jain</span>
        </motion.h1>

        <motion.p 
          variants={item}
          className="max-w-2xl text-lg md:text-xl text-gray-300 mb-10 leading-relaxed"
        >
          A 20-year-old IT undergrad crafting immersive digital experiences and scalable SaaS architectures. From scaling startup ecosystems to building next-generation student housing platforms, I code to create impact.
        </motion.p>

        <motion.div variants={item} className="flex gap-4">
          <Link href="#projects">
            <MagneticButton className="px-8 py-3 rounded-full bg-white text-black font-semibold hover:bg-gray-200 transition-colors">
              Explore My Work
            </MagneticButton>
          </Link>
          <Link href="#contact">
            <MagneticButton className="px-8 py-3 rounded-full border border-white/30 text-white font-semibold hover:bg-white/10 transition-colors backdrop-blur-sm">
              Let's Talk
            </MagneticButton>
          </Link>
        </motion.div>
      </motion.div>
    </AuroraBackground>
  );
}
