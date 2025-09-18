"use client"

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Hero } from '@/components/sections/hero'
import { Features } from '@/components/sections/features'
import { About } from '@/components/sections/about'
import { Testimonials } from '@/components/sections/testimonials'
import { Contact } from '@/components/sections/contact'
import { Navigation } from '@/components/navigation'
import { ChatInterface } from '@/components/chat/chat-interface'

export default function Home() {
  const [showChat, setShowChat] = useState(false)

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-purple-900">
      <Navigation />
      
      {!showChat ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <Hero onStartChat={() => setShowChat(true)} />
          <Features />
          <About />
          <Testimonials />
          <Contact />
        </motion.div>
      ) : (
        <ChatInterface onBack={() => setShowChat(false)} />
      )}
    </div>
  )
}