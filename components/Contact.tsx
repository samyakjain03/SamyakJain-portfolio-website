"use client"

import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { Mail, MapPin, Send, Linkedin, Github, ArrowUpRight, AlertCircle } from 'lucide-react'
import MagneticButton from './MagneticButton' // Injects our physics wrapper

export function Contact() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [formState, setFormState] = useState({ name: '', email: '', message: '' })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState(false) // Added error tracking

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setError(false)
    setSubmitted(false)

    try {
      // Connects to the Serverless Engine we just built
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formState),
      })

      if (response.ok) {
        setSubmitted(true)
        setFormState({ name: '', email: '', message: '' })
      } else {
        setError(true)
      }
    } catch (err) {
      setError(true)
    } finally {
      setIsSubmitting(false)
      // Resets the UI feedback after 4 seconds
      setTimeout(() => {
        setSubmitted(false)
        setError(false)
      }, 4000)
    }
  }

  const contactInfo = [
    { icon: Mail, label: 'Email', value: 'samyakj3006@gmail.com', href: 'mailto:samyakj3006@gmail.com' },
    { icon: Linkedin, label: 'LinkedIn', value: 'samyak-jain0103', href: 'https://linkedin.com/in/samyak-jain0103' },
    { icon: Github, label: 'GitHub', value: 'samyakjain0103', href: 'https://github.com/samyakjain0103' },
    { icon: MapPin, label: 'Location', value: 'Jaipur, Rajasthan, India', href: null },
  ]

  return (
    <section id="contact" className="relative py-32 px-6 overflow-hidden" ref={ref}>
      <div className="max-w-[1280px] mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="space-y-16"
        >
          {/* Section Header */}
          <div className="space-y-4 text-center">
            <h2 className="text-4xl md:text-5xl font-extrabold text-[#f0f6fc] tracking-tighter hover-glitch">
              Get In Touch
            </h2>
            <p className="text-[#8b949e] text-lg font-mono text-sm uppercase tracking-widest">
              // Initiate_Secure_Transmission
            </p>
            <div className="w-24 h-1 bg-gradient-to-r from-[#58a6ff] to-[#a371f7] rounded-full mx-auto shadow-[0_0_15px_rgba(88,166,255,0.5)]" />
          </div>

          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
            
            {/* Left Column: Contact Info & CTA */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="space-y-10"
            >
              <div className="space-y-8">
                {contactInfo.map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.3 + index * 0.1, duration: 0.5 }}
                    className="flex items-center gap-6 group"
                  >
                    <div className="w-14 h-14 rounded-xl bg-[#161b22]/80 backdrop-blur-md border border-[#30363d] flex items-center justify-center group-hover:border-[#58a6ff] group-hover:shadow-[0_0_15px_rgba(88,166,255,0.2)] transition-all duration-300">
                      <item.icon size={24} className="text-[#58a6ff]" />
                    </div>
                    <div>
                      <div className="text-xs font-mono text-[#8b949e] uppercase tracking-wider mb-1">{item.label}</div>
                      {item.href ? (
                        <a
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[#f0f6fc] text-lg hover:text-[#58a6ff] transition-colors flex items-center gap-2"
                        >
                          {item.value}
                          <ArrowUpRight size={16} className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                        </a>
                      ) : (
                        <div className="text-[#f0f6fc] text-lg">{item.value}</div>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Upgraded CTA Box */}
              <div className="p-8 rounded-2xl border border-[#30363d] bg-[#0d1117]/60 backdrop-blur-xl cyber-card-glow relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#a371f7]/10 rounded-full blur-[40px] -z-10 group-hover:bg-[#a371f7]/20 transition-all duration-700"></div>
                <h3 className="text-xl font-bold text-[#f0f6fc] mb-3 group-hover:text-[#a371f7] transition-colors">
                  Open to Opportunities
                </h3>
                <p className="text-[#8b949e] leading-relaxed">
                  I'm always interested in discussing new ventures, strategic partnerships, and innovative collaborations. Whether it's PropTech, student ecosystems, or AI-driven solutions, let's connect.
                </p>
              </div>
            </motion.div>

            {/* Right Column: Active Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.4, duration: 0.6 }}
            >
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-xs font-mono text-[#8b949e] uppercase tracking-wider mb-2">
                    IDENTIFIER [NAME]
                  </label>
                  <input
                    type="text"
                    id="name"
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    required
                    className="w-full px-5 py-4 rounded-xl border border-[#30363d] bg-[#0d1117]/60 backdrop-blur-md text-[#f0f6fc] placeholder-[#6e7681] focus:outline-none focus:border-[#58a6ff] hover:border-[#58a6ff]/50 transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-xs font-mono text-[#8b949e] uppercase tracking-wider mb-2">
                    REPLY_ADDRESS [EMAIL]
                  </label>
                  <input
                    type="email"
                    id="email"
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    required
                    className="w-full px-5 py-4 rounded-xl border border-[#30363d] bg-[#0d1117]/60 backdrop-blur-md text-[#f0f6fc] placeholder-[#6e7681] focus:outline-none focus:border-[#a371f7] hover:border-[#a371f7]/50 transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-xs font-mono text-[#8b949e] uppercase tracking-wider mb-2">
                    DATA_PAYLOAD [MESSAGE]
                  </label>
                  <textarea
                    id="message"
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    required
                    rows={5}
                    className="w-full px-5 py-4 rounded-xl border border-[#30363d] bg-[#0d1117]/60 backdrop-blur-md text-[#f0f6fc] placeholder-[#6e7681] focus:outline-none focus:border-[#3fb950] hover:border-[#3fb950]/50 transition-colors resize-none"
                  />
                </div>

                <div className="pt-2">
                  <MagneticButton>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full flex items-center justify-center gap-3 px-8 py-4 bg-[#f0f6fc] text-[#0d1117] font-bold tracking-widest uppercase rounded-xl hover:bg-[#58a6ff] hover:shadow-[0_0_20px_rgba(88,166,255,0.4)] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? (
                        <div className="w-5 h-5 border-2 border-[#0d1117] border-t-transparent rounded-full animate-spin" />
                      ) : (
                        <>
                          <Send size={18} />
                          {isSubmitting ? 'Encrypting...' : 'Transmit Payload'}
                        </>
                      )}
                    </button>
                  </MagneticButton>
                </div>

                {/* Status Messages */}
                {submitted && (
                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-center gap-2 text-[#3fb950] bg-[#3fb950]/10 border border-[#3fb950]/20 p-3 rounded-lg mt-4">
                    <Send size={16} />
                    <span className="text-sm font-mono uppercase tracking-wider">Transmission Successful</span>
                  </motion.div>
                )}
                
                {error && (
                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-center gap-2 text-[#f85149] bg-[#f85149]/10 border border-[#f85149]/20 p-3 rounded-lg mt-4">
                    <AlertCircle size={16} />
                    <span className="text-sm font-mono uppercase tracking-wider">Transmission Failed. Try Again.</span>
                  </motion.div>
                )}
              </form>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
