// components/skills.tsx
"use client"

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const skills = {
  frontend: {
    title: "🖥️ Frontend",
    items: ["HTML", "CSS", "Bootstrap", "Tailwind CSS", "JavaScript (ES6+)", "React", "Next.js", "Framer Motion"]
  },
  backend: {
    title: "⚙️ Backend", 
    items: ["C++", "Java", "Python", "Node.js", "Express.js"]
  },
  database: {
    title: "🗄️ Database",
    items: ["SQL", "MySQL", "PostgreSQL", "MongoDB (Atlas)"]
  }
}

const SkillCard = ({ category, items, index }: { category: string; items: string[]; index: number }) => {
  const [ref, inView] = useInView({
    threshold: 0.3,
    triggerOnce: true
  })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.2 }}
      whileHover={{ scale: 1.05 }}
      className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg hover:shadow-xl transition-all border border-gray-200 dark:border-gray-700"
    >
      <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
        {category}
      </h3>
      <div className="flex flex-wrap gap-2">
        {items.map((skill, skillIndex) => (
          <motion.span
            key={skill}
            initial={{ opacity: 0, scale: 0 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: index * 0.2 + skillIndex * 0.1 }}
            whileHover={{ scale: 1.1 }}
            className="px-3 py-1 bg-gradient-to-r from-electric-blue to-electric-cyan text-white rounded-full text-sm font-medium"
          >
            {skill}
          </motion.span>
        ))}
      </div>
    </motion.div>
  )
}

export default function Skills() {
  const [ref, inView] = useInView({
    threshold: 0.3,
    triggerOnce: true
  })

  return (
    <section id="skills" className="py-20 bg-gray-50 dark:bg-gray-800/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-gradient mb-4">
            Skills & Technologies
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Here are the technologies and tools I work with to bring ideas to life
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {Object.entries(skills).map(([key, skill], index) => (
            <SkillCard
              key={key}
              category={skill.title}
              items={skill.items}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  )
}