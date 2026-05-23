"use client"

import { useEffect, useState } from 'react'

interface Star {
  id: number
  x: number
  y: number
  size: number
  delay: number
  duration: number
}

export function StarBackground() {
  const [stars, setStars] = useState<Star[]>([])

  useEffect(() => {
    const generateStars = () => {
      const newStars: Star[] = []
      for (let i = 0; i < 100; i++) {
        newStars.push({
          id: i,
          x: Math.random() * 100,
          y: Math.random() * 100,
          size: Math.random() * 2 + 1,
          delay: Math.random() * 5,
          duration: Math.random() * 3 + 2,
        })
      }
      setStars(newStars)
    }
    generateStars()
  }, [])

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {stars.map((star) => (
        <div
          key={star.id}
          className="absolute rounded-full bg-[#58a6ff] animate-twinkle"
          style={{
            left: `${star.x}%`,
            top: `${star.y}%`,
            width: `${star.size}px`,
            height: `${star.size}px`,
            animationDelay: `${star.delay}s`,
            animationDuration: `${star.duration}s`,
          }}
        />
      ))}
      {/* Gradient Orbs - Google Labs style */}
      <div 
        className="absolute w-[600px] h-[600px] rounded-full animate-orb opacity-30"
        style={{
          background: 'radial-gradient(circle, rgba(88, 166, 255, 0.3) 0%, transparent 70%)',
          top: '10%',
          left: '-10%',
          filter: 'blur(60px)',
        }}
      />
      <div 
        className="absolute w-[500px] h-[500px] rounded-full animate-orb opacity-20"
        style={{
          background: 'radial-gradient(circle, rgba(163, 113, 247, 0.4) 0%, transparent 70%)',
          top: '50%',
          right: '-5%',
          filter: 'blur(80px)',
          animationDelay: '-5s',
        }}
      />
      <div 
        className="absolute w-[400px] h-[400px] rounded-full animate-orb opacity-20"
        style={{
          background: 'radial-gradient(circle, rgba(63, 185, 80, 0.3) 0%, transparent 70%)',
          bottom: '10%',
          left: '30%',
          filter: 'blur(70px)',
          animationDelay: '-10s',
        }}
      />
    </div>
  )
}
