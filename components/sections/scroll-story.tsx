'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { Brain, Sparkles, Zap, TrendingUp } from 'lucide-react'

const storySteps = [
  {
    icon: Brain,
    title: 'The Problem',
    description: 'Legacy systems slow you down. Competitors innovate faster. Your vision gets stuck in execution.',
    color: 'blue'
  },
  {
    icon: Sparkles,
    title: 'AI Intelligence',
    description: 'We inject cutting-edge AI into your workflow. Automation replaces tedium. Intelligence replaces guesswork.',
    color: 'purple'
  },
  {
    icon: Zap,
    title: 'Transformation',
    description: 'Watch your operations evolve in real-time. Complexity dissolves. Your team focuses on what matters.',
    color: 'cyan'
  },
  {
    icon: TrendingUp,
    title: 'The Result',
    description: 'Scale without limits. Compete globally. Lead your market. This is what intelligent systems enable.',
    color: 'blue'
  }
]

export function ScrollStory() {
  const containerRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 40%', 'end 60%']
  })

  return (
    <section ref={containerRef} className="relative py-32 bg-background overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-950/10 to-transparent pointer-events-none" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl relative z-10">
        {/* Section title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-32 text-center"
        >
          <h2 className="text-5xl sm:text-6xl lg:text-7xl font-black text-balance mb-6">
            The Journey From
            <br />
            <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-300 bg-clip-text text-transparent">
              Vision to Reality
            </span>
          </h2>
        </motion.div>

        {/* Timeline with sticky scroll */}
        <div className="space-y-20 relative">
          {/* Animated vertical line */}
          <motion.div
            style={{
              height: useTransform(scrollYProgress, [0, 1], ['0%', '100%'])
            }}
            className="absolute left-0 sm:left-8 top-0 bottom-0 w-1 bg-gradient-to-b from-blue-500 via-purple-500 to-transparent origin-top"
          />

          {storySteps.map((step, index) => {
            const Icon = step.icon
            const colorMap = {
              blue: 'from-blue-500 to-blue-600',
              purple: 'from-purple-500 to-purple-600',
              cyan: 'from-cyan-400 to-blue-500'
            }
            
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -40 : 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="relative pl-20 sm:pl-32"
              >
                {/* Timeline dot */}
                <motion.div
                  whileInView={{ scale: [0, 1.3, 1] }}
                  transition={{ duration: 0.6 }}
                  className={`absolute left-0 sm:left-4 top-0 w-8 h-8 rounded-full bg-gradient-to-br ${colorMap[step.color as keyof typeof colorMap]} border-4 border-background shadow-lg shadow-${step.color}-500/50 flex items-center justify-center`}
                >
                  <Icon className="w-4 h-4 text-white" />
                </motion.div>

                {/* Step number badge */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: index * 0.1 + 0.2 }}
                  className="absolute -top-4 -left-1 sm:left-1 w-10 h-10 rounded-full bg-background border-2 border-blue-500/30 flex items-center justify-center text-xs font-bold text-blue-400"
                >
                  {String(index + 1).padStart(2, '0')}
                </motion.div>

                {/* Content card */}
                <motion.div
                  whileHover={{ y: -5 }}
                  className="p-8 rounded-2xl border border-blue-500/20 bg-gradient-to-br from-blue-500/5 to-purple-500/5 backdrop-blur-sm hover:border-blue-500/40 transition-colors group"
                >
                  <h3 className="text-2xl sm:text-3xl font-bold mb-4 flex items-center gap-3">
                    <span className={`text-2xl group-hover:scale-110 transition-transform`}>
                      {Icon && <Icon className="w-8 h-8 text-blue-400" />}
                    </span>
                    {step.title}
                  </h3>
                  <p className="text-foreground/70 text-lg leading-relaxed">
                    {step.description}
                  </p>
                </motion.div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
