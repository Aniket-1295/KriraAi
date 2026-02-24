'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { useRef } from 'react'

export function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end center']
  })
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0])
  const y = useTransform(scrollYProgress, [0, 1], [0, 100])

  return (
    <section ref={ref} className="relative min-h-screen w-full overflow-hidden bg-background">
      {/* Animated gradient background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-950/40 via-background to-purple-950/20" />
        <motion.div
          animate={{
            background: [
              'radial-gradient(400px at 40% 50%, rgba(59, 130, 246, 0.15) 0%, transparent 80%)',
              'radial-gradient(400px at 60% 50%, rgba(168, 85, 247, 0.15) 0%, transparent 80%)',
              'radial-gradient(400px at 40% 50%, rgba(59, 130, 246, 0.15) 0%, transparent 80%)'
            ]
          }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute inset-0"
        />
      </div>

      {/* Grid pattern overlay */}
      <div className="absolute inset-0 opacity-5 pointer-events-none" style={{
        backgroundImage: 'linear-gradient(0deg, transparent 24%, rgba(255, 255, 255, .05) 25%, rgba(255, 255, 255, .05) 26%, transparent 27%, transparent 74%, rgba(255, 255, 255, .05) 75%, rgba(255, 255, 255, .05) 76%, transparent 77%, transparent), linear-gradient(90deg, transparent 24%, rgba(255, 255, 255, .05) 25%, rgba(255, 255, 255, .05) 26%, transparent 27%, transparent 74%, rgba(255, 255, 255, .05) 75%, rgba(255, 255, 255, .05) 76%, transparent 77%, transparent)',
        backgroundSize: '50px 50px'
      }} />

      {/* Floating glow elements */}
      <motion.div
        animate={{ y: [0, -20, 0], x: [0, 10, 0] }}
        transition={{ duration: 6, repeat: Infinity }}
        className="absolute top-20 right-10 w-64 h-64 rounded-full blur-3xl bg-blue-500/10 pointer-events-none"
      />
      <motion.div
        animate={{ y: [0, 20, 0], x: [0, -10, 0] }}
        transition={{ duration: 7, repeat: Infinity, delay: 1 }}
        className="absolute bottom-40 left-10 w-96 h-96 rounded-full blur-3xl bg-purple-500/10 pointer-events-none"
      />

      <motion.div
        style={{ opacity, y }}
        className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 min-h-screen flex flex-col items-center justify-center"
      >
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-8"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-blue-500/30 bg-blue-500/5 backdrop-blur-md">
            <motion.span
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-2 h-2 rounded-full bg-blue-400"
            />
            <span className="text-sm font-medium text-foreground/80">AI-Powered Enterprise Solutions</span>
          </div>
        </motion.div>

        {/* Main Headline - Word by word reveal */}
        <div className="max-w-5xl mb-6">
          <h1 className="text-6xl sm:text-7xl lg:text-8xl font-black text-balance leading-[1.1]">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="block"
            >
              Transform Your
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="block"
            >
              Vision Into
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7 }}
              className="block bg-gradient-to-r from-blue-400 via-purple-400 to-blue-300 bg-clip-text text-transparent"
            >
              Intelligent Reality
            </motion.span>
          </h1>
        </div>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="text-lg sm:text-xl text-foreground/70 max-w-3xl mx-auto mb-12 text-balance text-center leading-relaxed"
        >
          Premium AI and IT development from India for global startups and enterprises. We engineer intelligent systems that scale, transform, and compete.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.1 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 rounded-full bg-gradient-to-r from-blue-500 to-blue-600 text-white font-bold shadow-lg shadow-blue-500/50 hover:shadow-blue-500/70 transition-shadow"
          >
            Get Started Now
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05, backgroundColor: 'rgba(59, 130, 246, 0.1)' }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 rounded-full border border-blue-400/50 text-foreground font-bold hover:border-blue-400 transition-colors"
          >
            View Demo
          </motion.button>
        </motion.div>

        {/* 3D AI Visual - Animated placeholder */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 1.3 }}
          className="relative w-full max-w-2xl aspect-square"
        >
          {/* Glowing background */}
          <motion.div
            animate={{
              boxShadow: [
                '0 0 80px rgba(59, 130, 246, 0.2)',
                '0 0 120px rgba(168, 85, 247, 0.2)',
                '0 0 80px rgba(59, 130, 246, 0.2)'
              ]
            }}
            transition={{ duration: 4, repeat: Infinity }}
            className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-purple-500/10 to-transparent rounded-3xl"
          />
          
          {/* Main canvas area */}
          <div className="relative w-full h-full rounded-3xl border border-blue-500/20 overflow-hidden flex items-center justify-center backdrop-blur-md bg-gradient-to-br from-blue-500/5 to-purple-500/5">
            <div className="text-center space-y-4">
              {/* Animated nodes */}
              <div className="flex justify-center gap-4 mb-8">
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="w-3 h-3 rounded-full bg-blue-400"
                />
                <motion.div
                  animate={{ y: [0, 10, 0] }}
                  transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
                  className="w-3 h-3 rounded-full bg-purple-400"
                />
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 3, repeat: Infinity, delay: 1 }}
                  className="w-3 h-3 rounded-full bg-blue-300"
                />
              </div>
              <p className="text-foreground/60 text-sm">AI Engine Ready</p>
            </div>
          </div>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 12, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20"
      >
        <ChevronDown className="w-6 h-6 text-foreground/40" />
      </motion.div>
    </section>
  )
}
