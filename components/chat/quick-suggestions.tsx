"use client"

import { motion } from 'framer-motion'
import { Stethoscope, Heart, Thermometer, Pill, Calendar, HelpCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface QuickSuggestionsProps {
  onSuggestionClick: (suggestion: string) => void
}

export function QuickSuggestions({ onSuggestionClick }: QuickSuggestionsProps) {
  const allSuggestions = [
    {
      icon: Stethoscope,
      text: "I have a headache",
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: Heart,
      text: "Check my symptoms",
      color: "from-red-500 to-pink-500"
    },
    {
      icon: Thermometer,
      text: "I have a fever and feel sick",
      color: "from-orange-500 to-red-500"
    },
    {
      icon: Pill,
      text: "Tell me about medications",
      color: "from-green-500 to-emerald-500"
    },
    {
      icon: Calendar,
      text: "How do I find a doctor?",
      color: "from-purple-500 to-indigo-500"
    },
    {
      icon: HelpCircle,
      text: "I'm feeling anxious and stressed",
      color: "from-indigo-500 to-purple-500"
    },
    {
      icon: Stethoscope,
      text: "I have stomach pain",
      color: "from-yellow-500 to-orange-500"
    },
    {
      icon: Heart,
      text: "I can't sleep well",
      color: "from-purple-500 to-blue-500"
    },
    {
      icon: Thermometer,
      text: "I have a persistent cough",
      color: "from-teal-500 to-green-500"
    },
    {
      icon: Pill,
      text: "My back hurts",
      color: "from-pink-500 to-red-500"
    },
    {
      icon: Calendar,
      text: "I have allergies",
      color: "from-green-500 to-teal-500"
    },
    {
      icon: HelpCircle,
      text: "Tell me about nutrition",
      color: "from-orange-500 to-yellow-500"
    }
  ]

  // Show first 6 suggestions, but could be randomized
  const suggestions = allSuggestions.slice(0, 6)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5 }}
      className="p-4"
    >
      <div className="max-w-4xl mx-auto">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 text-center">
          How can I help you today?
        </h3>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {suggestions.map((suggestion, index) => (
            <motion.div
              key={suggestion.text}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * index }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Button
                variant="outline"
                onClick={() => onSuggestionClick(suggestion.text)}
                className="w-full h-auto p-4 flex flex-col items-center space-y-2 bg-white/50 dark:bg-gray-800/50 border-white/30 hover:bg-white/70 dark:hover:bg-gray-800/70 transition-all duration-200"
              >
                <div className={`w-10 h-10 rounded-full bg-gradient-to-r ${suggestion.color} flex items-center justify-center`}>
                  <suggestion.icon className="w-5 h-5 text-white" />
                </div>
                <span className="text-sm font-medium text-center leading-tight">
                  {suggestion.text}
                </span>
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  )
}