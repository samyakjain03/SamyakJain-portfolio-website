"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"

export default function TerminalLogger() {
  const [log, setLog] = useState("> SYSTEM_READY...")

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY
      if (scrollY < 300) setLog("> INITIATING_BIOMETRICS: USER_SAMYAK_JAIN")
      else if (scrollY >= 300 && scrollY < 1200) setLog("> FETCHING_MODULE: ROOMZY_PROPTECH_DATA...")
      else if (scrollY >= 1200 && scrollY < 2000) setLog("> EXECUTING: MISSION_MANOBAL_IMPACT_REPORT")
      else setLog("> CONNECTION_ESTABLISHED: AWAITING_CONTACT_PING")
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <motion.div 
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 3 }} // Waits for your preloader to finish
      className="fixed bottom-6 right-6 w-72 bg-[#0a0a0a]/80 backdrop-blur-md border border-[#30363d] rounded-md p-3 z-[999] shadow-[0_0_15px_rgba(88,166,255,0.1)] hidden md:block"
    >
      <div className="flex items-center space-x-2 mb-2">
        <div className="w-2 h-2 rounded-full bg-[#f85149]"></div>
        <div className="w-2 h-2 rounded-full bg-[#d29922]"></div>
        <div className="w-2 h-2 rounded-full bg-[#3fb950]"></div>
        <span className="text-[10px] text-[#6e7681] font-mono ml-2">sys_admin@terminal</span>
      </div>
      <p className="text-[#58a6ff] font-mono text-xs typing-effect">
        {log}
        <span className="animate-pulse ml-1 text-[#f0f6fc]">_</span>
      </p>
    </motion.div>
  )
}
