'use client'

import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'

const metrics = [
  { value: 50, label: 'Projects Delivered', suffix: '+', icon: '📦', color: 'from-blue-500 to-blue-600' },
  { value: 200, label: 'Enterprise Clients', suffix: '+', icon: '🏢', color: 'from-purple-500 to-purple-600' },
  { value: 15, label: 'Years Experience', suffix: '+', icon: '⏱️', color: 'from-cyan-400 to-blue-500' },
  { value: 9999, label: 'Platform Uptime', suffix: '%', icon: '⚙️', color: 'from-blue-400 to-purple-500', isPercent: true },
]

function AnimatedCounter({ value, suffix, isPercent }: { value: number; suffix: string; isPercent?: boolean }) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    let start = 0
    const end = value
    const increment = end / 60

    const interval = setInterval(() => {
      start += increment
      if (start >= end) {
        setCount(end)
        clearInterval(interval)
      } else {
        setCount(Math.floor(start))
      }
    }, 30)

    return () => clearInterval(interval)
  }, [value])

  return (
    <span>
      {isPercent ? count.toFixed(2) : count}
      {suffix}
    </span>
  )
}

export function Performance() {
  return (
    <section className="relative py-32 bg-background overflow-hidden">
      {/* Animated gradient background */}
      <div className="absolute inset-0">
        <motion.div
          animate={{
            background: [
              'radial-gradient(400px at 50% 50%, rgba(59, 130, 246, 0.08) 0%, transparent 80%)',
              'radial-gradient(400px at 80% 20%, rgba(168, 85, 247, 0.08) 0%, transparent 80%)',
              'radial-gradient(400px at 20% 80%, rgba(59, 130, 246, 0.08) 0%, transparent 80%)',
              'radial-gradient(400px at 50% 50%, rgba(59, 130, 246, 0.08) 0%, transparent 80%)'
            ]
          }}
          transition={{ duration: 10, repeat: Infinity }}
          className="absolute inset-0"
        />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl mx-auto text-center mb-24"
        >
          <h2 className="text-5xl sm:text-6xl lg:text-7xl font-black text-balance mb-6">
            Proven
            <br />
            <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Excellence
            </span>
          </h2>
          <p className="text-lg text-foreground/60 leading-relaxed">
            Quantified results and measurable impact across industries and markets
          </p>
        </motion.div>

        {/* Metrics Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {metrics.map((metric, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              className="group relative"
            >
              {/* Glow background */}
              <motion.div
                className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${metric.color} opacity-0 blur-xl -z-10`}
                whileHover={{ opacity: 0.2 }}
              />

              {/* Card */}
              <div className={`relative h-full p-8 rounded-2xl border border-blue-500/20 bg-gradient-to-br from-blue-500/5 to-purple-500/5 hover:border-blue-500/40 transition-all duration-300 text-center`}>
                
                {/* Icon */}
                <motion.div
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="text-5xl mb-6"
                >
                  {metric.icon}
                </motion.div>

                {/* Animated Number */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.5 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.8, delay: index * 0.1 + 0.2 }}
                  className="mb-3"
                >
                  <div className={`text-5xl sm:text-4xl font-black bg-gradient-to-r ${metric.color} bg-clip-text text-transparent`}>
                    <AnimatedCounter value={metric.value} suffix={metric.suffix} isPercent={metric.isPercent} />
                  </div>
                </motion.div>

                {/* Label */}
                <p className="text-foreground/70 font-medium">
                  {metric.label}
                </p>

                {/* Shine effect */}
                <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-500" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom decorative line */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="mt-24 h-1 max-w-sm mx-auto bg-gradient-to-r from-transparent via-blue-500 to-transparent origin-center"
        />
      </div>
    </section>
  )
}
