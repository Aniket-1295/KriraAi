'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { Play } from 'lucide-react'

export function Demo() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start center', 'end center']
  })

  const scale = useTransform(scrollYProgress, [0, 1], [0.95, 1])
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.5, 1, 0.5])

  return (
    <section ref={ref} className="relative py-32 bg-background overflow-hidden">
      {/* Animated gradient backdrop */}
      <div className="absolute inset-0">
        <motion.div
          animate={{
            background: [
              'radial-gradient(600px at 20% 50%, rgba(59, 130, 246, 0.1) 0%, transparent 80%)',
              'radial-gradient(600px at 80% 50%, rgba(168, 85, 247, 0.1) 0%, transparent 80%)',
              'radial-gradient(600px at 20% 50%, rgba(59, 130, 246, 0.1) 0%, transparent 80%)'
            ]
          }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute inset-0"
        />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-24"
        >
          <h2 className="text-5xl sm:text-6xl lg:text-7xl font-black text-balance mb-6">
            See the Power
            <br />
            <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              In Real-Time
            </span>
          </h2>
          <p className="text-lg text-foreground/60 leading-relaxed">
            Experience our AI-powered platform transforming enterprise workflows with live demonstrations
          </p>
        </motion.div>

        {/* Demo visualization */}
        <motion.div
          style={{ scale, opacity }}
          className="max-w-6xl mx-auto"
        >
          <div className="relative aspect-video rounded-3xl overflow-hidden border border-blue-500/20 shadow-2xl shadow-blue-500/10">
            {/* Animated gradient border */}
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-blue-500/10 via-transparent to-purple-500/10" />

            {/* Dashboard mockup */}
            <div className="relative w-full h-full p-8 sm:p-12 flex flex-col">
              {/* Header */}
              <div className="flex items-center justify-between mb-8">
                <div className="flex gap-3">
                  <motion.div
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="w-3 h-3 rounded-full bg-green-400"
                  />
                  <span className="text-sm text-foreground/60">AI Engine Active</span>
                </div>
              </div>

              {/* Animated metrics */}
              <div className="grid grid-cols-3 gap-4 mb-12">
                {[
                  { label: 'Processing', value: '98.5%', delay: 0 },
                  { label: 'Uptime', value: '99.99%', delay: 0.1 },
                  { label: 'Latency', value: '12ms', delay: 0.2 }
                ].map((metric, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: metric.delay }}
                    className="p-6 rounded-xl border border-blue-500/20 bg-gradient-to-br from-blue-500/5 to-purple-500/5 backdrop-blur-sm"
                  >
                    <p className="text-xs text-foreground/50 mb-2 uppercase tracking-wider">{metric.label}</p>
                    <motion.p
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      transition={{ duration: 1 }}
                      className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent"
                    >
                      {metric.value}
                    </motion.p>
                  </motion.div>
                ))}
              </div>

              {/* Animated visualization */}
              <div className="flex-1 bg-gradient-to-b from-blue-500/5 to-purple-500/5 rounded-xl p-6 flex items-end justify-between gap-2">
                {[...Array(24)].map((_, i) => (
                  <motion.div
                    key={i}
                    initial={{ height: '20%' }}
                    animate={{ height: `${Math.random() * 100}%` }}
                    transition={{
                      duration: 0.8,
                      delay: i * 0.03,
                      repeat: Infinity,
                      repeatType: 'reverse'
                    }}
                    className="flex-1 bg-gradient-to-t from-blue-500 to-purple-400 rounded-t opacity-80 hover:opacity-100 transition-opacity"
                  />
                ))}
              </div>
            </div>

            {/* Play button overlay */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="absolute inset-0 m-auto w-20 h-20 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center shadow-lg opacity-0 hover:opacity-100 transition-opacity group"
            >
              <Play className="w-8 h-8 text-white fill-white group-hover:scale-110 transition-transform" />
            </motion.button>
          </div>

          {/* CTA button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-center mt-12"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 text-white font-bold shadow-lg shadow-blue-500/50 hover:shadow-blue-500/70 transition-shadow"
            >
              Schedule Live Demo
            </motion.button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
