"use client"

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { Mail, MapPin, Send, Linkedin, Github, ArrowUpRight } from 'lucide-react'

export function Contact() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    message: '',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    try {
      // Still using the real backend engine we built
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formState),
      })

      if (response.ok) {
        setSubmitted(true)
        setFormState({ name: '', email: '', message: '' })
      }
    } catch (error) {
      console.error("Transmission failed", error)
    } finally {
      setIsSubmitting(false)
      setTimeout(() => setSubmitted(false), 3000)
    }
  }

  const contactInfo = [
    {
      icon: Mail,
      label: 'Email',
      value: 'samyakj3006@gmail.com',
      href: 'mailto:samyakj3006@gmail.com',
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      value: 'samyak-jain0103',
      href: 'https://linkedin.com/in/samyak-jain0103',
    },
    {
      icon: Github,
      label: 'GitHub',
      value: 'samyakjain0103',
      href: 'https://github.com/samyakjain0103',
    },
    {
      icon: MapPin,
      label: 'Location',
      value: 'Jaipur, Rajasthan, India',
      href: null,
    },
  ]

  return (
    <section id="contact" className="py-24 px-6 bg-[#0d1117]/50" ref={ref}>
      <div className="max-w-[1280px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="space-y-12"
        >
          {/* Section Header */}
          <div className="space-y-4 text-center">
            <h2 className="text-3xl md:text-4xl font-semibold text-[#f0f6fc]">
              Get In Touch
            </h2>
            <p className="text-[#8b949e] text-lg">
              Let&apos;s work together or just say hi
            </p>
            <div className="w-20 h-1 bg-gradient-to-r from-[#58a6ff] to-[#a371f7] rounded-full mx-auto" />
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="space-y-8"
            >
              <div className="space-y-6">
                {contactInfo.map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.3 + index * 0.1, duration: 0.5 }}
                    className="flex items-center gap-4"
                  >
                    <div className="w-12 h-12 rounded-lg bg-[#161b22] border border-[#30363d] flex items-center justify-center">
                      <item.icon size={20} className="text-[#58a6ff]" />
                    </div>
                    <div>
                      <div className="text-sm text-[#8b949e]">{item.label}</div>
                      {item.href ? (
                        <a
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[#f0f6fc] hover:text-[#58a6ff] transition-colors flex items-center gap-1"
                        >
                          {item.value}
                          <ArrowUpRight size={14} />
                        </a>
                      ) : (
                        <div className="text-[#f0f6fc]">{item.value}</div>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* CTA */}
              <div className="p-6 rounded-lg border border-[#30363d] bg-[#161b22]">
                <h3 className="text-lg font-semibold text-[#f0f6fc] mb-2">
                  Open to Opportunities
                </h3>
                <p className="text-[#8b949e] text-sm leading-relaxed">
                  I&apos;m always interested in discussing new ventures, strategic
                  partnerships, and innovative collaborations. Whether it&apos;s
                  PropTech, student ecosystems, or AI-driven solutions, let&apos;s
                  connect.
                </p>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.4, duration: 0.6 }}
            >
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm text-[#8b949e] mb-2"
                  >
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    value={formState.name}
                    onChange={(e) =>
                      setFormState({ ...formState, name: e.target.value })
                    }
                    placeholder="John Doe"
                    required
                    className="w-full px-4 py-3 rounded-md border border-[#30363d] bg-[#0d1117] text-[#f0f6fc] placeholder-[#6e7681] focus:outline-none focus:border-[#58a6ff] focus:ring-1 focus:ring-[#58a6ff] transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm text-[#8b949e] mb-2"
                  >
                    Your Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    value={formState.email}
                    onChange={(e) =>
                      setFormState({ ...formState, email: e.target.value })
                    }
                    placeholder="your.email@example.com"
                    required
                    className="w-full px-4 py-3 rounded-md border border-[#30363d] bg-[#0d1117] text-[#f0f6fc] placeholder-[#6e7681] focus:outline-none focus:border-[#58a6ff] focus:ring-1 focus:ring-[#58a6ff] transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm text-[#8b949e] mb-2"
                  >
                    Your Message
                  </label>
                  <textarea
                    id="message"
                    value={formState.message}
                    onChange={(e) =>
                      setFormState({ ...formState, message: e.target.value })
                    }
                    placeholder="Your message..."
                    required
                    rows={5}
                    className="w-full px-4 py-3 rounded-md border border-[#30363d] bg-[#0d1117] text-[#f0f6fc] placeholder-[#6e7681] focus:outline-none focus:border-[#58a6ff] focus:ring-1 focus:ring-[#58a6ff] transition-colors resize-none"
                  />
                </div>

                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-[#58a6ff] text-[#0d1117] font-semibold rounded-md hover:bg-[#79b8ff] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <div className="w-5 h-5 border-2 border-[#0d1117] border-t-transparent rounded-full animate-spin" />
                  ) : submitted ? (
                    <>Message Sent!</>
                  ) : (
                    <>
                      <Send size={18} />
                      Send Message
                    </>
                  )}
                </motion.button>

                {submitted && (
                  <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center text-[#3fb950] text-sm"
                  >
                    Thank you! I&apos;ll get back to you soon.
                  </motion.p>
                )}
              </form>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
