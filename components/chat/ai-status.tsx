"use client"

import { motion } from 'framer-motion'
import { Brain, CheckCircle } from 'lucide-react'

export function AIStatus() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex items-center space-x-2 text-sm text-gray-500 dark:text-gray-400 mb-4"
    >
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
      >
        <Brain className="w-4 h-4 text-blue-500" />
      </motion.div>
      <span>AI Medical Assistant Active</span>
      <CheckCircle className="w-4 h-4 text-green-500" />
    </motion.div>
  )
}