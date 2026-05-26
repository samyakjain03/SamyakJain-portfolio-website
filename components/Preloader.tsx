"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"

export default function Preloader() {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    document.body.style.overflow = "hidden"
    const timer = setTimeout(() => {
      setIsLoading(false)
      document.body.style.overflow = ""
    }, 2800) // Slightly longer to let the cool effects finish
    return () => {
      clearTimeout(timer)
      document.body.style.overflow = ""
    }
  }, [])

  const text = "Samyak Jain"

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.1, filter: "blur(10px)" }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100vw",
            height: "100vh",
            zIndex: 2147483647,
            backgroundColor: "#0d1117",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            overflow: "hidden"
          }}
        >
          {/* Futuristic Glowing Ambient Orb behind text */}
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1.2, opacity: 0.3 }}
            transition={{ duration: 2, repeat: Infinity, repeatType: "reverse" }}
            style={{
              position: "absolute",
              width: "400px",
              height: "400px",
              background: "radial-gradient(circle, rgba(163,113,247,0.5) 0%, rgba(88,166,255,0.2) 50%, rgba(13,17,23,0) 80%)",
              filter: "blur(50px)",
              zIndex: -1
            }}
          />

          {/* Staggered Cinematic Letter Reveal */}
          <div className="flex space-x-1">
            {text.split("").map((char, index) => (
              <motion.span
                key={index}
                initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1, // Staggers each letter
                  ease: "easeOut"
                }}
                className="text-5xl md:text-7xl font-extrabold tracking-tighter"
                style={{
                  background: "linear-gradient(135deg, #58a6ff 0%, #a371f7 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  display: "inline-block"
                }}
              >
                {char === " " ? "\u00A0" : char}
              </motion.span>
            ))}
          </div>

          {/* Futuristic Loading Energy Line */}
          <motion.div
            initial={{ width: 0, opacity: 0 }}
            animate={{ width: "250px", opacity: 1 }}
            transition={{ duration: 1.5, delay: 0.8, ease: "circOut" }}
            style={{
              height: "2px",
              background: "linear-gradient(90deg, transparent, #58a6ff, #a371f7, transparent)",
              marginTop: "40px",
              boxShadow: "0 0 10px #58a6ff, 0 0 20px #a371f7"
            }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  )
}
