// components/timeline.tsx
"use client"

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const milestones = [
  {
    year: "2022",
    title: "Started Software Engineering",
    description: "Began Software Engineering journey at Debre Berhan University",
    icon: "🎓"
  },
  {
    year: "2023", 
    title: "Frontend Development",
    description: "Learned HTML, CSS, JavaScript, and React fundamentals",
    icon: "💻"
  },
  {
    year: "2024",
    title: "Full-Stack Mastery", 
    description: "Built Ethio-Freelance and mastered Next.js + Tailwind CSS",
    icon: "🚀"
  },
  {
    year: "2025",
    title: "AI & Advanced Projects",
    description: "Building AI-assisted and motion-driven projects",
    icon: "🤖"
  }
]

const TimelineItem = ({ milestone, index }: { milestone: typeof milestones[0]; index: number }) => {
  const [ref, inView] = useInView({
    threshold: 0.3,
    triggerOnce: true
  })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.2 }}
      className={`flex ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'} items-center mb-12`}
    >
      {/* Content */}
      <div className={`flex-1 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8'}`}>
        <motion.div
          whileHover={{ scale: 1.02 }}
          className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700"
        >
          <span className="text-2xl mb-2 block">{milestone.icon}</span>
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
            {milestone.title}
          </h3>
          <p className="text-gray-600 dark:text-gray-300 mb-2">
            {milestone.description}
          </p>
          <span className="text-electric-blue font-semibold">
            {milestone.year}
          </span>
        </motion.div>
      </div>

      {/* Center Line & Dot */}
      <div className="relative">
        <div className="w-8 h-8 bg-electric-blue rounded-full flex items-center justify-center z-10 relative">
          <div className="w-4 h-4 bg-white rounded-full" />
        </div>
        {index !== milestones.length - 1 && (
          <div className="absolute top-8 left-1/2 transform -translate-x-1/2 w-0.5 h-16 bg-electric-blue" />
        )}
      </div>

      {/* Year */}
      <div className={`flex-1 ${index % 2 === 0 ? 'pl-8' : 'pr-8 text-right'}`}>
        <motion.span
          initial={{ scale: 0 }}
          animate={inView ? { scale: 1 } : {}}
          transition={{ delay: index * 0.2 + 0.3 }}
          className="text-2xl font-bold text-gradient"
        >
          {milestone.year}
        </motion.span>
      </div>
    </motion.div>
  )
}

export default function Timeline() {
  const [ref, inView] = useInView({
    threshold: 0.3,
    triggerOnce: true
  })

  return (
    <section id="timeline" className="py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-gradient mb-4">
            Learning Journey
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            My path in software engineering and web development
          </p>
        </motion.div>

        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 w-0.5 h-full bg-gradient-to-b from-electric-blue to-electric-cyan" />
          
          {/* Timeline Items */}
          <div className="relative">
            {milestones.map((milestone, index) => (
              <TimelineItem key={milestone.year} milestone={milestone} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}