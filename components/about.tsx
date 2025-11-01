// components/about.tsx
"use client"

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

export default function About() {
  const [ref, inView] = useInView({
    threshold: 0.3,
    triggerOnce: true
  })

  return (
    <section id="about" className="py-20 relative bg-white/90 dark:bg-gray-900/50 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
        >
          {/* Text Content */}
          <div>
            <motion.h2
              initial={{ opacity: 0, x: -50 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.2 }}
              className="text-4xl font-bold text-gradient mb-8"
            >
              About Me
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.4 }}
              className="space-y-4 text-lg text-gray-800 dark:text-gray-300"
            >
              <p>
                I'm <span className="text-electric-blue font-semibold">Altaseb Chernet</span>, a Software Engineering student at <span className="font-semibold">Debre Berhan University</span> who loves crafting innovative and dynamic web solutions.
              </p>
              
              <p>
                I specialize in creating user-focused applications with <span className="text-electric-blue">Next.js</span>, <span className="text-electric-blue">React</span>, and <span className="text-electric-blue">Tailwind CSS</span>, and enhance them with <span className="text-electric-blue">Framer Motion</span> animations.
              </p>
              
              <p>
                On the backend, I work with <span className="text-electric-blue">Node.js</span>, <span className="text-electric-blue">Express.js</span>, and <span className="text-electric-blue">MongoDB Atlas</span>, and I'm skilled in <span className="text-electric-blue">C++</span>, <span className="text-electric-blue">Java</span>, and <span className="text-electric-blue">Python</span> for algorithmic and system-level projects.
              </p>
              
              <p>
                I'm also the creator of <span className="text-electric-blue font-semibold">Ethio-Freelance</span> — a full-stack freelancing platform connecting clients and freelancers in real-time.
              </p>

              <p>
                Explore all my open-source projects on my GitHub:{' '}
                <a 
                  href="https://github.com/Altaseb-Chernet" 
                  className="text-electric-blue hover:underline font-semibold"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  github.com/Altaseb-Chernet
                </a>
              </p>
            </motion.div>
          </div>

          {/* Image/Avatar */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="relative"
          >
            <div className="w-80 h-80 mx-auto relative">
              {/* Avatar Container */}
              <div className="w-full h-full bg-gradient-to-br from-electric-blue to-electric-cyan rounded-2xl p-1">
                <div className="w-full h-full bg-gray-900 rounded-2xl flex items-center justify-center">
                  {/* Placeholder for avatar image */}
                  <img
                    src="/public/altaseb.jpg"
                    alt="Altaseb Chernet Avatar"
                    className="w-32 h-32 rounded-full object-cover"
                  />
                </div>
              </div>
              
              {/* Floating Elements */}
              <motion.div
                animate={{ 
                  y: [0, -20, 0],
                  rotate: [0, 5, 0]
                }}
                transition={{ 
                  duration: 4, 
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="absolute -top-4 -right-4 bg-electric-purple text-white p-3 rounded-lg shadow-lg"
              >
                💻
              </motion.div>
              
              <motion.div
                animate={{ 
                  y: [0, 15, 0],
                  rotate: [0, -5, 0]
                }}
                transition={{ 
                  duration: 3, 
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 1
                }}
                className="absolute -bottom-4 -left-4 bg-electric-cyan text-gray-900 p-3 rounded-lg shadow-lg"
              >
                🚀
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}