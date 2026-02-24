'use client'

import { motion } from 'framer-motion'
import { ArrowRight, Sparkles } from 'lucide-react'

export function CTA() {
  return (
    <section className="relative w-full py-32 bg-background overflow-hidden">
      {/* Cinematic gradient backdrop */}
      <div className="absolute inset-0">
        <motion.div
          animate={{
            background: [
              'radial-gradient(800px at 50% 50%, rgba(59, 130, 246, 0.15) 0%, transparent 80%)',
              'radial-gradient(800px at 30% 30%, rgba(168, 85, 247, 0.15) 0%, transparent 80%)',
              'radial-gradient(800px at 70% 70%, rgba(59, 130, 246, 0.15) 0%, transparent 80%)',
              'radial-gradient(800px at 50% 50%, rgba(59, 130, 246, 0.15) 0%, transparent 80%)'
            ]
          }}
          transition={{ duration: 10, repeat: Infinity }}
          className="absolute inset-0"
        />
      </div>

      {/* Floating elements */}
      <motion.div
        animate={{ y: [0, -30, 0], opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 6, repeat: Infinity }}
        className="absolute top-20 left-20 w-64 h-64 rounded-full blur-3xl bg-blue-500/10 pointer-events-none"
      />
      <motion.div
        animate={{ y: [0, 30, 0], opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 7, repeat: Infinity, delay: 2 }}
        className="absolute bottom-20 right-20 w-96 h-96 rounded-full blur-3xl bg-purple-500/10 pointer-events-none"
      />

      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-5xl mx-auto text-center"
        >
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="mb-8 inline-block"
          >
            <div className="flex items-center gap-2 px-4 py-2 rounded-full border border-blue-500/30 bg-blue-500/5 backdrop-blur-md">
              <Sparkles className="w-4 h-4 text-blue-400" />
              <span className="text-sm font-medium text-foreground/80">Transform Your Future Today</span>
            </div>
          </motion.div>

          {/* Headline */}
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-6xl sm:text-7xl lg:text-8xl font-black text-balance mb-8 leading-tight"
          >
            Ready to Build
            <br />
            <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-blue-300 bg-clip-text text-transparent">
              The Future?
            </span>
          </motion.h2>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-xl text-foreground/70 mb-12 max-w-3xl mx-auto leading-relaxed"
          >
            Join thousands of enterprises transforming with AI. Schedule a personalized demo and see how we can accelerate your growth.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16"
          >
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: '0 20px 40px rgba(59, 130, 246, 0.4)' }}
              whileTap={{ scale: 0.95 }}
              className="group px-8 py-4 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 text-white font-bold shadow-lg shadow-blue-500/50 flex items-center gap-3 hover:shadow-blue-500/70 transition-shadow"
            >
              Schedule Consultation
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05, backgroundColor: 'rgba(59, 130, 246, 0.1)' }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 rounded-full border-2 border-blue-400/50 text-foreground font-bold hover:border-blue-400 transition-colors"
            >
              Contact Sales
            </motion.button>
          </motion.div>

          {/* Newsletter signup */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="max-w-md mx-auto"
          >
            <div className="p-1 rounded-full bg-gradient-to-r from-blue-500/20 to-purple-500/20 backdrop-blur-sm">
              <div className="flex gap-2 p-1 rounded-full bg-background/80">
                <input
                  type="email"
                  placeholder="your@email.com"
                  className="flex-1 px-6 py-3 rounded-full bg-transparent text-foreground placeholder-foreground/40 focus:outline-none"
                />
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-6 py-3 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 text-white font-bold shadow-lg hover:shadow-blue-500/50 transition-shadow"
                >
                  Subscribe
                </motion.button>
              </div>
            </div>
            <p className="text-xs text-foreground/50 mt-4">
              Join 5,000+ innovators building the future. No spam, unsubscribe anytime.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
