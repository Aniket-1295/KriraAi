'use client'

import { motion, useMousePosition } from 'framer-motion'
import { useRef, useState } from 'react'
import { Brain, Cloud, Lock, BarChart3, Zap, GitBranch } from 'lucide-react'

const services = [
  {
    Icon: Brain,
    title: 'AI & Machine Learning',
    description: 'Custom ML models, NLP, computer vision, and predictive analytics that drive competitive advantage.',
    gradient: 'from-blue-500 to-blue-600'
  },
  {
    Icon: Cloud,
    title: 'Cloud Infrastructure',
    description: 'Scalable solutions on AWS, Azure, and GCP with enterprise security and global compliance.',
    gradient: 'from-purple-500 to-purple-600'
  },
  {
    Icon: Lock,
    title: 'Enterprise Security',
    description: 'Zero-trust architecture, end-to-end encryption, and compliance with international standards.',
    gradient: 'from-cyan-400 to-blue-500'
  },
  {
    Icon: BarChart3,
    title: 'Data Analytics',
    description: 'Real-time dashboards, business intelligence, and actionable insights from your data.',
    gradient: 'from-blue-400 to-purple-500'
  },
  {
    Icon: Zap,
    title: 'System Integration',
    description: 'Seamless integration of legacy systems with modern cloud-native architectures.',
    gradient: 'from-purple-400 to-pink-500'
  },
  {
    Icon: GitBranch,
    title: 'DevOps & Automation',
    description: 'CI/CD pipelines, containerization, and infrastructure as code for rapid deployment.',
    gradient: 'from-cyan-500 to-blue-500'
  },
]

export function Services() {
  return (
    <section className="relative py-32 bg-background overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-950/5 to-transparent pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl mx-auto text-center mb-24"
        >
          <h2 className="text-5xl sm:text-6xl lg:text-7xl font-black text-balance mb-6">
            Intelligent Solutions
            <br />
            <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              For Every Challenge
            </span>
          </h2>
          <p className="text-lg text-foreground/60 leading-relaxed">
            Six core services engineered to transform how enterprises leverage AI and cloud infrastructure
          </p>
        </motion.div>

        {/* Services Grid with 3D hover */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <ServiceCard key={index} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}

function ServiceCard({ service, index }: { service: typeof services[0], index: number }) {
  const ref = useRef(null)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [isHovering, setIsHovering] = useState(false)
  
  const Icon = service.Icon

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return
    
    const rect = ref.current.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5
    
    setMousePosition({ x: x * 10, y: y * 10 })
  }

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => { setIsHovering(false); setMousePosition({ x: 0, y: 0 }) }}
      whileHover={{ y: -12 }}
      style={{
        rotateX: isHovering ? mousePosition.y : 0,
        rotateY: isHovering ? mousePosition.x : 0,
      }}
      className="group relative h-full"
    >
      {/* Glow effect on hover */}
      <motion.div
        animate={{
          opacity: isHovering ? 1 : 0,
          scale: isHovering ? 1 : 0.8,
        }}
        className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${service.gradient} opacity-0 blur-2xl -z-10`}
      />

      {/* Card */}
      <div className="relative h-full p-8 rounded-2xl border border-blue-500/20 bg-gradient-to-br from-blue-500/5 via-background to-purple-500/5 backdrop-blur-sm hover:border-blue-500/40 transition-all duration-300 overflow-hidden">
        
        {/* Gradient overlay on hover */}
        <motion.div
          animate={{
            opacity: isHovering ? 0.05 : 0,
          }}
          className={`absolute inset-0 bg-gradient-to-br ${service.gradient} pointer-events-none`}
        />

        {/* Content */}
        <div className="relative z-10 flex flex-col h-full">
          {/* Icon container */}
          <motion.div
            animate={{
              scale: isHovering ? 1.2 : 1,
              rotate: isHovering ? 12 : 0,
            }}
            className={`w-16 h-16 rounded-xl bg-gradient-to-br ${service.gradient} flex items-center justify-center mb-6 shadow-lg`}
          >
            <Icon className="w-8 h-8 text-white" />
          </motion.div>

          {/* Title */}
          <h3 className="text-2xl font-bold mb-4 text-foreground">
            {service.title}
          </h3>

          {/* Description */}
          <p className="text-foreground/70 leading-relaxed flex-1 mb-6">
            {service.description}
          </p>

          {/* Accent line */}
          <motion.div
            animate={{
              width: isHovering ? '100%' : '0%',
            }}
            transition={{ duration: 0.3 }}
            className={`h-1 bg-gradient-to-r ${service.gradient} rounded-full`}
          />
        </div>
      </div>
    </motion.div>
  )
}
