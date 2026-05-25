"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"

export default function Preloader() {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Lock the website from scrolling while the animation plays
    document.body.style.overflow = "hidden"

    const timer = setTimeout(() => {
      setIsLoading(false)
      // Unlock the scrolling once the animation finishes
      document.body.style.overflow = ""
    }, 2500)

    // Cleanup in case the component unmounts early
    return () => {
      clearTimeout(timer)
      document.body.style.overflow = ""
    }
  }, [])

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          /* Upgraded classes: Forces the preloader to cover 100% of the screen and gives it a massive z-index */
          className="fixed top-0 left-0 w-screen h-[100dvh] z-[9999999] flex items-center justify-center bg-[#0d1117]"
        >
          <motion.div
            initial={{ clipPath: "polygon(0 0, 0 0, 0 100%, 0% 100%)" }}
            animate={{ clipPath: "polygon(0 0, 100% 0, 100% 100%, 0% 100%)" }}
            transition={{ duration: 1.5, ease: "linear", delay: 0.2 }}
            className="text-4xl md:text-6xl font-bold text-[#f0f6fc] border-r-4 border-[#58a6ff] pr-2 whitespace-nowrap"
          >
            Samyak Jain
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
