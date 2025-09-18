"use client"

export default function TestPage() {
  return (
    <div className="min-h-screen bg-blue-50 flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          HealthBot Test Page
        </h1>
        <p className="text-xl text-gray-600">
          If you can see this, the basic setup is working! 🎉
        </p>
        <div className="mt-8">
          <button className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg transition-colors">
            Test Button
          </button>
        </div>
      </div>
    </div>
  )
}