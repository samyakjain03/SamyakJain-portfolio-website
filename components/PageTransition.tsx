"use client"

import { motion, AnimatePresence } from 'framer-motion'
import { useEffect, useState } from 'react'

interface PageTransitionProps {
  children: React.ReactNode
}

export function PageTransition({ children }: PageTransitionProps) {
  const [isLoading, setIsLoading] = useState(true)
  const [loadingText, setLoadingText] = useState('')
  const fullText = "Samyak Jain"

  useEffect(() => {
    // Typewriter effect for loading
    let index = 0
    const interval = setInterval(() => {
      if (index <= fullText.length) {
        setLoadingText(fullText.slice(0, index))
        index++
      }
    }, 80)

    // End loading after animation
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 1200)

    return () => {
      clearTimeout(timer)
      clearInterval(interval)
    }
  }, [])

  return (
    <>
      {/* Initial Load Curtain with Multiple Layers */}
      <AnimatePresence>
        {isLoading && (
          <>
            {/* Background Layer */}
            <motion.div
              initial={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="fixed inset-0 z-[10000] bg-[#0d1117]"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.1, filter: 'blur(20px)' }}
                transition={{ duration: 0.5, ease: [0.19, 1, 0.22, 1] }}
                className="h-full w-full flex items-center justify-center"
              >
                <div className="text-center">
                  {/* Typewriter Name */}
                  <motion.div className="text-5xl md:text-7xl font-bold gradient-text mb-4">
                    {loadingText}
                    <motion.span
                      animate={{ opacity: [1, 0, 1] }}
                      transition={{ duration: 0.8, repeat: Infinity }}
                      className="inline-block w-[3px] h-12 md:h-16 bg-[#58a6ff] ml-1 align-middle"
                    />
                  </motion.div>
                  
                  {/* Loading Bar */}
                  <motion.div className="w-48 h-1 bg-[#21262d] rounded-full mx-auto overflow-hidden">
                    <motion.div
                      initial={{ x: '-100%' }}
                      animate={{ x: '100%' }}
                      transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                      className="w-full h-full bg-gradient-to-r from-transparent via-[#58a6ff] to-transparent"
                    />
                  </motion.div>
                </div>
              </motion.div>
            </motion.div>

            {/* Sliding Panels */}
            <motion.div
              initial={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ duration: 0.6, ease: [0.19, 1, 0.22, 1], delay: 0.1 }}
              className="fixed top-0 left-0 w-1/2 h-full z-[9999] bg-[#161b22]"
            />
            <motion.div
              initial={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.6, ease: [0.19, 1, 0.22, 1], delay: 0.1 }}
              className="fixed top-0 right-0 w-1/2 h-full z-[9999] bg-[#161b22]"
            />
          </>
        )}
      </AnimatePresence>

      {/* Page Content with Fade Up */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ 
          duration: 0.8, 
          delay: 0.8,
          ease: [0.19, 1, 0.22, 1] 
        }}
      >
        {children}
      </motion.div>
    </>
  )
}

// Reusable Section Transition Wrapper
export function SectionTransition({ children, delay = 0 }: { children: React.ReactNode, delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ 
        duration: 0.8, 
        delay,
        ease: [0.19, 1, 0.22, 1] 
      }}
    >
      {children}
    </motion.div>
  )
}

// Text Reveal Animation Component
export function TextReveal({ children, delay = 0 }: { children: string, delay?: number }) {
  return (
    <span className="inline-block overflow-hidden">
      <motion.span
        initial={{ y: '100%', opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ 
          duration: 0.6, 
          delay,
          ease: [0.19, 1, 0.22, 1] 
        }}
        className="inline-block"
      >
        {children}
      </motion.span>
    </span>
  )
}
