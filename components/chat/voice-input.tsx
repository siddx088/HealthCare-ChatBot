"use client"

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Mic, MicOff } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

interface VoiceInputProps {
  isListening: boolean
  onToggle: (listening: boolean) => void
  onTranscript: (transcript: string) => void
  className?: string
}

export function VoiceInput({ isListening, onToggle, onTranscript, className }: VoiceInputProps) {
  const [isSupported, setIsSupported] = useState(false)

  useEffect(() => {
    // Check if speech recognition is supported
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
    setIsSupported(!!SpeechRecognition)
  }, [])

  useEffect(() => {
    if (!isSupported || !isListening) return

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
    const recognition = new SpeechRecognition()

    recognition.continuous = false
    recognition.interimResults = false
    recognition.lang = 'en-US'

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript
      onTranscript(transcript)
      onToggle(false)
    }

    recognition.onerror = (event) => {
      console.error('Speech recognition error:', event.error)
      onToggle(false)
    }

    recognition.onend = () => {
      onToggle(false)
    }

    recognition.start()

    return () => {
      recognition.stop()
    }
  }, [isListening, isSupported, onToggle, onTranscript])

  if (!isSupported) {
    return null
  }

  return (
    <Button
      type="button"
      variant="ghost"
      size="icon"
      onClick={() => onToggle(!isListening)}
      className={cn(
        "w-8 h-8 hover:bg-gray-100 dark:hover:bg-gray-700",
        isListening && "text-red-500 animate-pulse",
        className
      )}
    >
      <motion.div
        animate={isListening ? { scale: [1, 1.2, 1] } : {}}
        transition={{ duration: 0.5, repeat: isListening ? Infinity : 0 }}
      >
        {isListening ? (
          <MicOff className="w-4 h-4" />
        ) : (
          <Mic className="w-4 h-4" />
        )}
      </motion.div>
    </Button>
  )
}

// Extend Window interface for TypeScript
declare global {
  interface Window {
    SpeechRecognition: any
    webkitSpeechRecognition: any
  }
}