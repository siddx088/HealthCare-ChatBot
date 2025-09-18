"use client"

import { motion } from 'framer-motion'
import { MessageCircle, Sparkles, Shield, Clock } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface HeroProps {
  onStartChat: () => void
}

export function Hero({ onStartChat }: HeroProps) {
  return (
    <section id="home" className="pt-20 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div className="space-y-4">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="inline-flex items-center px-4 py-2 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-sm font-medium"
              >
                <Sparkles className="w-4 h-4 mr-2" />
                AI-Powered Healthcare Assistant
              </motion.div>
              
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-5xl lg:text-6xl font-bold leading-tight"
              >
                Your Health,{' '}
                <span className="gradient-text">Our Priority</span>
              </motion.h1>
              
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="text-xl text-gray-600 dark:text-gray-300 leading-relaxed"
              >
                Get instant medical guidance, symptom analysis, and healthcare support 
                from our advanced AI assistant. Available 24/7 to help you make informed 
                health decisions.
              </motion.p>
            </div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Button
                onClick={onStartChat}
                variant="gradient"
                size="lg"
                className="group"
              >
                <MessageCircle className="w-5 h-5 mr-2 group-hover:animate-pulse" />
                Start Consultation
              </Button>
              
              <Button
                variant="outline"
                size="lg"
                className="border-2 hover:bg-gray-50 dark:hover:bg-gray-800"
              >
                Learn More
              </Button>
            </motion.div>

            {/* Trust Indicators */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex items-center space-x-8 pt-8"
            >
              <div className="flex items-center space-x-2 text-gray-600 dark:text-gray-400">
                <Shield className="w-5 h-5 text-green-500" />
                <span className="text-sm">HIPAA Compliant</span>
              </div>
              <div className="flex items-center space-x-2 text-gray-600 dark:text-gray-400">
                <Clock className="w-5 h-5 text-blue-500" />
                <span className="text-sm">24/7 Available</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Content - Illustration */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative z-10">
              {/* Main Illustration Container */}
              <div className="relative w-full h-96 lg:h-[500px]">
                {/* Floating Elements */}
                <motion.div
                  animate={{ y: [-10, 10, -10] }}
                  transition={{ duration: 4, repeat: Infinity }}
                  className="absolute top-10 right-10 w-16 h-16 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full glass flex items-center justify-center"
                >
                  <MessageCircle className="w-8 h-8 text-white" />
                </motion.div>

                <motion.div
                  animate={{ y: [10, -10, 10] }}
                  transition={{ duration: 3, repeat: Infinity, delay: 1 }}
                  className="absolute top-32 left-8 w-12 h-12 bg-gradient-to-r from-green-400 to-blue-500 rounded-lg glass flex items-center justify-center"
                >
                  <Shield className="w-6 h-6 text-white" />
                </motion.div>

                <motion.div
                  animate={{ y: [-5, 15, -5] }}
                  transition={{ duration: 5, repeat: Infinity, delay: 2 }}
                  className="absolute bottom-20 right-20 w-14 h-14 bg-gradient-to-r from-purple-400 to-pink-500 rounded-full glass flex items-center justify-center"
                >
                  <Sparkles className="w-7 h-7 text-white" />
                </motion.div>

                {/* Central Medical Illustration */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="relative">
                    {/* Main Circle */}
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                      className="w-64 h-64 rounded-full bg-gradient-to-r from-blue-100 to-purple-100 dark:from-blue-900/30 dark:to-purple-900/30 flex items-center justify-center"
                    >
                      <div className="w-48 h-48 rounded-full bg-white dark:bg-gray-800 shadow-2xl flex items-center justify-center">
                        <div className="text-6xl">🏥</div>
                      </div>
                    </motion.div>

                    {/* Orbiting Elements */}
                    <motion.div
                      animate={{ rotate: -360 }}
                      transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                      className="absolute inset-0"
                    >
                      <div className="relative w-full h-full">
                        <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 w-8 h-8 bg-red-400 rounded-full flex items-center justify-center text-white text-sm">
                          ❤️
                        </div>
                        <div className="absolute top-1/2 -right-4 transform -translate-y-1/2 w-8 h-8 bg-green-400 rounded-full flex items-center justify-center text-white text-sm">
                          🩺
                        </div>
                        <div className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 w-8 h-8 bg-blue-400 rounded-full flex items-center justify-center text-white text-sm">
                          💊
                        </div>
                        <div className="absolute top-1/2 -left-4 transform -translate-y-1/2 w-8 h-8 bg-purple-400 rounded-full flex items-center justify-center text-white text-sm">
                          🧬
                        </div>
                      </div>
                    </motion.div>
                  </div>
                </div>
              </div>
            </div>

            {/* Background Gradient */}
            <div className="absolute inset-0 bg-gradient-radial from-blue-200/20 via-transparent to-purple-200/20 dark:from-blue-800/20 dark:to-purple-800/20 rounded-full blur-3xl" />
          </motion.div>
        </div>
      </div>
    </section>
  )
}