"use client"

import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowLeft, Send, Paperclip, MoreVertical } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { ChatMessage } from './chat-message'
import { QuickSuggestions } from './quick-suggestions'
import { TypingIndicator } from './typing-indicator'
import { VoiceInput } from './voice-input'
import { AIStatus } from './ai-status'

interface Message {
  id: string
  content: string
  sender: 'user' | 'bot'
  timestamp: Date
  type?: 'text' | 'suggestion'
}

interface ChatInterfaceProps {
  onBack: () => void
}

export function ChatInterface({ onBack }: ChatInterfaceProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      content: "Hello! I'm HealthBot, your AI healthcare assistant. How can I help you today?",
      sender: 'bot',
      timestamp: new Date(),
    }
  ])
  const [inputValue, setInputValue] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const [isListening, setIsListening] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  const scrollToBottom = () => {
    setTimeout(() => {
      messagesEndRef.current?.scrollIntoView({ 
        behavior: 'smooth',
        block: 'end',
        inline: 'nearest'
      })
    }, 100)
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages, isTyping])

  // Auto-scroll when new messages arrive
  useEffect(() => {
    if (messages.length > 1) {
      scrollToBottom()
    }
  }, [messages.length])

  const handleSendMessage = async (content: string) => {
    if (!content.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      content: content.trim(),
      sender: 'user',
      timestamp: new Date(),
    }

    setMessages((prev: Message[]) => [...prev, userMessage])
    setInputValue('')
    setIsTyping(true)

    // Focus input field after sending
    setTimeout(() => {
      inputRef.current?.focus()
    }, 100)

    // Simulate bot response
    setTimeout(() => {
      const botResponse = generateBotResponse(content)
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: botResponse,
        sender: 'bot',
        timestamp: new Date(),
      }
      setMessages((prev: Message[]) => [...prev, botMessage])
      setIsTyping(false)
    }, 1500)
  }

  const generateBotResponse = (userInput: string): string => {
    // Import the AI assistant dynamically to avoid build issues
    try {
      const { MedicalAIAssistant } = require('@/lib/ai-medical-assistant')
      return MedicalAIAssistant.generateResponse(userInput)
    } catch (error) {
      // Fallback response if there's an issue with the AI assistant
      return `I'm here to help with your health concerns! I can provide information about:\n\n• Common symptoms and conditions\n• When to seek medical care\n• General health and wellness advice\n• Emergency resources and support\n\nCould you please tell me more about what you're experiencing or what health topic you'd like to discuss?\n\n💡 **Remember:** I provide general health information only. Always consult healthcare professionals for personalized medical advice.`
    }
  }

  const handleSuggestionClick = (suggestion: string) => {
    handleSendMessage(suggestion)
  }

  const handleVoiceInput = (transcript: string) => {
    setInputValue(transcript)
  }

  return (
    <div className="fixed inset-0 bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-purple-900 z-50 flex flex-col">
      {/* Header */}
      <motion.div
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="glass border-b border-white/20 p-4 flex-shrink-0"
      >
        <div className="flex items-center justify-between max-w-4xl mx-auto">
          <div className="flex items-center space-x-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={onBack}
              className="hover:bg-white/20"
            >
              <ArrowLeft className="w-5 h-5" />
            </Button>
            
            <div className="flex items-center space-x-3">
              <div className="relative">
                <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                  <span className="text-white text-lg">🤖</span>
                </div>
                <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white dark:border-gray-800"></div>
              </div>
              
              <div>
                <h2 className="font-semibold text-gray-900 dark:text-white">HealthBot</h2>
                <p className="text-sm text-gray-500 dark:text-gray-400">Online • Typically replies instantly</p>
              </div>
            </div>
          </div>
          
          <Button variant="ghost" size="icon">
            <MoreVertical className="w-5 h-5" />
          </Button>
        </div>
      </motion.div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col max-w-4xl mx-auto w-full overflow-hidden">
        {/* Messages Container */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 min-h-0 chat-messages">
          <AIStatus />
          <AnimatePresence>
            {messages.map((message) => (
              <ChatMessage key={message.id} message={message} />
            ))}
          </AnimatePresence>
          
          {isTyping && <TypingIndicator />}
          
          {/* Spacer to ensure last message is visible */}
          <div className="h-4" />
          <div ref={messagesEndRef} />
        </div>

        {/* Quick Suggestions */}
        {messages.length <= 1 && (
          <div className="flex-shrink-0">
            <QuickSuggestions onSuggestionClick={handleSuggestionClick} />
          </div>
        )}

        {/* Input Area - Always visible at bottom */}
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="flex-shrink-0 p-4 glass border-t border-white/20 chat-input-area"
        >
          <div className="flex items-end space-x-2">
            <Button variant="ghost" size="icon" className="mb-2 flex-shrink-0">
              <Paperclip className="w-5 h-5" />
            </Button>
            
            <div className="flex-1 relative">
              <Input
                ref={inputRef}
                value={inputValue}
                onChange={(e: any) => setInputValue(e.target.value)}
                onKeyDown={(e: any) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault()
                    handleSendMessage(inputValue)
                  }
                }}
                placeholder="Type your health question..."
                className="pr-12 bg-white/50 dark:bg-gray-800/50 border-white/30 focus:border-blue-400"
              />
              
              <VoiceInput
                isListening={isListening}
                onToggle={setIsListening}
                onTranscript={handleVoiceInput}
                className="absolute right-2 top-1/2 transform -translate-y-1/2"
              />
            </div>
            
            <Button
              onClick={() => handleSendMessage(inputValue)}
              disabled={!inputValue.trim()}
              variant="gradient"
              size="icon"
              className="mb-2 flex-shrink-0"
            >
              <Send className="w-5 h-5" />
            </Button>
          </div>
          
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-2 text-center">
            This AI assistant provides general health information only. Always consult healthcare professionals for medical advice.
          </p>
        </motion.div>
      </div>
    </div>
  )
}