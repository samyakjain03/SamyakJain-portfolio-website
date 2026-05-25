"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"

export default function Preloader() {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // This timer keeps the screen visible for 2.5 seconds
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 2500)
    return () => clearTimeout(timer)
  }, [])

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="fixed inset-0 z-[99999] flex items-center justify-center bg-[#0d1117]"
        >
          <motion.div
            initial={{ clipPath: "polygon(0 0, 0 0, 0 100%, 0% 100%)" }}
            animate={{ clipPath: "polygon(0 0, 100% 0, 100% 100%, 0% 100%)" }}
            transition={{ duration: 1.5, ease: "linear", delay: 0.2 }}
            className="text-4xl md:text-6xl font-bold text-[#f0f6fc] border-r-4 border-[#58a6ff] pr-2"
          >
            Samyak Jain
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
