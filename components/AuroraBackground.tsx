"use client"

import { motion } from "framer-motion"

export default function AuroraBackground() {
  return (
    <div className="fixed inset-0 z-[-1] overflow-hidden bg-[#0d1117] pointer-events-none">
      {/* Neon Blue Orb */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          x: ["0%", "5%", "0%"],
          y: ["0%", "10%", "0%"],
        }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-[#58a6ff]/15 blur-[120px]"
      />
      
      {/* Cyber Purple Orb */}
      <motion.div
        animate={{
          scale: [1, 1.5, 1],
          x: ["0%", "-10%", "0%"],
          y: ["0%", "-5%", "0%"],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-[-10%] right-[-10%] w-[60vw] h-[60vw] rounded-full bg-[#a371f7]/15 blur-[120px]"
      />
    </div>
  )
}
