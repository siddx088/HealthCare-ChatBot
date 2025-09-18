"use client"

import { useState } from 'react'
import { ChatInterface } from '@/components/chat/chat-interface'
import { Button } from '@/components/ui/button'

export default function HealthTestPage() {
  const [showChat, setShowChat] = useState(false)
  const [testQueries] = useState([
    "I have a severe headache",
    "I'm feeling anxious and stressed",
    "I have a fever of 102°F",
    "I can't stop coughing",
    "My stomach hurts really bad",
    "I need to find a doctor",
    "Tell me about nutrition",
    "I'm having chest pain",
    "I can't sleep at night",
    "I have allergies"
  ])

  if (showChat) {
    return <ChatInterface onBack={() => setShowChat(false)} />
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 p-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            HealthBot AI Test Center
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Test the comprehensive medical AI assistant with various health scenarios
          </p>
          
          <Button
            onClick={() => setShowChat(true)}
            className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-8 py-4 text-lg rounded-lg hover:from-blue-600 hover:to-purple-700 transform hover:scale-105 transition-all duration-200"
          >
            🤖 Start HealthBot Consultation
          </Button>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          <h2 className="text-2xl font-semibold mb-6 text-gray-800">
            🧪 Test Scenarios
          </h2>
          <p className="text-gray-600 mb-6">
            Try asking HealthBot about these health scenarios to test the comprehensive AI responses:
          </p>
          
          <div className="grid md:grid-cols-2 gap-4">
            {testQueries.map((query, index) => (
              <div
                key={index}
                className="p-4 bg-gray-50 rounded-lg border border-gray-200 hover:bg-gray-100 transition-colors"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center text-sm font-semibold">
                    {index + 1}
                  </div>
                  <span className="text-gray-700 font-medium">"{query}"</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8">
          <h2 className="text-2xl font-semibold mb-6 text-gray-800">
            ✨ New Features
          </h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-blue-600">🧠 Enhanced AI</h3>
              <ul className="space-y-2 text-gray-600">
                <li>• Comprehensive medical knowledge base</li>
                <li>• Emergency situation detection</li>
                <li>• Detailed symptom analysis</li>
                <li>• Treatment recommendations</li>
                <li>• When to see a doctor guidance</li>
              </ul>
            </div>
            
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-green-600">🏥 Health Topics</h3>
              <ul className="space-y-2 text-gray-600">
                <li>• Common symptoms & conditions</li>
                <li>• Mental health support</li>
                <li>• Nutrition & fitness advice</li>
                <li>• Medication information</li>
                <li>• Preventive care guidance</li>
              </ul>
            </div>
            
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-purple-600">🚨 Emergency Care</h3>
              <ul className="space-y-2 text-gray-600">
                <li>• Automatic emergency detection</li>
                <li>• Crisis hotline numbers</li>
                <li>• When to call 911</li>
                <li>• Emergency first aid guidance</li>
                <li>• Poison control information</li>
              </ul>
            </div>
            
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-orange-600">💬 Better Chat</h3>
              <ul className="space-y-2 text-gray-600">
                <li>• Fixed scrolling issues</li>
                <li>• Always-visible input field</li>
                <li>• Enhanced quick suggestions</li>
                <li>• Voice input support</li>
                <li>• Smooth animations</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}