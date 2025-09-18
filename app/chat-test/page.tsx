"use client"

import { useState } from 'react'
import { ChatInterface } from '@/components/chat/chat-interface'

export default function ChatTestPage() {
  const [showChat, setShowChat] = useState(true)

  if (showChat) {
    return <ChatInterface onBack={() => setShowChat(false)} />
  }

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-2xl font-bold mb-4">Chat Test</h1>
        <button 
          onClick={() => setShowChat(true)}
          className="bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600"
        >
          Open Chat Interface
        </button>
      </div>
    </div>
  )
}