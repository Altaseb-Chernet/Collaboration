// components/footer.tsx
"use client"

import { motion } from 'framer-motion'

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <p className="text-lg">
            © 2025 Altaseb Chernet — Built with ❤️ using{' '}
            <span className="text-electric-cyan">Next.js</span>,{' '}
            <span className="text-electric-cyan">Tailwind CSS</span> &{' '}
            <span className="text-electric-cyan">Framer Motion</span>
          </p>
          
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            transition={{ delay: 0.3, type: "spring" }}
            className="mt-4 flex justify-center space-x-4"
          >
            {['🚀', '💻', '🎨', '⚡'].map((emoji, index) => (
              <motion.span
                key={emoji}
                animate={{ y: [0, -10, 0] }}
                transition={{ 
                  duration: 2, 
                  repeat: Infinity,
                  delay: index * 0.5 
                }}
                className="text-2xl"
              >
                {emoji}
              </motion.span>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </footer>
  )
}