'use client'

import { motion } from 'framer-motion'
import { Check, Award, Shield } from 'lucide-react'

const clients = [
  { name: 'Global Tech Co', emoji: '🏆' },
  { name: 'Enterprise Inc', emoji: '🚀' },
  { name: 'StartUp Labs', emoji: '⚡' },
  { name: 'Innovation Co', emoji: '🧠' },
  { name: 'TechVenture', emoji: '💡' }
]
const certifications = ['ISO 27001', 'SOC 2 Type II', 'GDPR Compliant', 'AWS Partner']

export function Trust() {
  return (
    <section className="relative py-32 bg-background overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-950/5 to-transparent pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Clients Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-24 text-center"
        >
          <p className="text-sm text-foreground/50 mb-8 uppercase tracking-wider">Trusted by industry leaders</p>
          <div className="flex flex-wrap justify-center items-center gap-4 sm:gap-8">
            {clients.map((client, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="flex items-center gap-2 px-6 py-3 rounded-full border border-blue-500/20 bg-gradient-to-r from-blue-500/5 to-purple-500/5 hover:border-blue-500/40 transition-colors cursor-pointer group"
              >
                <span className="text-xl group-hover:scale-125 transition-transform">{client.emoji}</span>
                <span className="text-sm font-semibold text-foreground/80 group-hover:text-foreground transition-colors">{client.name}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Certifications & Awards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-center"
        >
          <p className="text-sm text-foreground/50 mb-12 uppercase tracking-wider">Security & Compliance</p>
          <div className="flex flex-wrap justify-center items-center gap-4 sm:gap-6">
            {certifications.map((cert, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                whileHover={{ y: -5 }}
                className="flex flex-col items-center gap-3 p-4 sm:p-6 rounded-xl border border-blue-500/20 bg-gradient-to-br from-blue-500/5 to-purple-500/5 hover:border-blue-500/40 transition-all group"
              >
                <motion.div
                  className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center"
                  whileHover={{ scale: 1.1, rotate: 360 }}
                  transition={{ duration: 0.5 }}
                >
                  <Check className="w-5 h-5 text-white" />
                </motion.div>
                <span className="text-sm font-semibold text-foreground/80 group-hover:text-foreground transition-colors text-center">{cert}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-24 pt-12 border-t border-blue-500/10"
        >
          <div className="grid sm:grid-cols-3 gap-8 text-center">
            {[
              { icon: Award, label: '50+ Projects', value: 'Successfully Delivered' },
              { icon: Shield, label: '99.99%', value: 'Platform Uptime' },
              { icon: Award, label: '200+ Clients', value: 'Global Enterprise' }
            ].map((stat, i) => {
              const Icon = stat.icon
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                  className="space-y-3"
                >
                  <motion.div
                    whileHover={{ scale: 1.2 }}
                    className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center mx-auto"
                  >
                    <Icon className="w-6 h-6 text-white" />
                  </motion.div>
                  <p className="text-xl font-bold text-foreground">{stat.label}</p>
                  <p className="text-sm text-foreground/60">{stat.value}</p>
                </motion.div>
              )
            })}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
