"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"

export default function CustomCursor() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const updateMousePosition = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }
    window.addEventListener("mousemove", updateMousePosition)
    return () => window.removeEventListener("mousemove", updateMousePosition)
  }, [])

  return (
    <div className="hidden md:block"> {/* Hides on mobile devices */}
      {/* The main fast-moving glowing dot */}
      <motion.div
        className="fixed top-0 left-0 w-3 h-3 bg-[#58a6ff] rounded-full pointer-events-none z-[9999]"
        style={{ x: mousePosition.x - 6, y: mousePosition.y - 6, boxShadow: "0 0 10px #58a6ff" }}
        transition={{ type: "spring", stiffness: 1000, damping: 28, mass: 0.1 }}
      />
      {/* The slower trailing purple ring */}
      <motion.div
        className="fixed top-0 left-0 w-8 h-8 border-2 border-[#a371f7] rounded-full pointer-events-none z-[9998]"
        animate={{ x: mousePosition.x - 16, y: mousePosition.y - 16 }}
        transition={{ type: "spring", stiffness: 250, damping: 20, mass: 0.5 }}
        style={{ boxShadow: "0 0 15px rgba(163,113,247,0.5), inset 0 0 10px rgba(163,113,247,0.3)" }}
      />
    </div>
  )
}
