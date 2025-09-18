#!/bin/bash

echo "🏥 HealthBot Development Server Starter"
echo "======================================"

# Check if Node.js is available
if ! command -v node &> /dev/null; then
    echo "❌ Node.js not found. Please install Node.js first."
    exit 1
fi

echo "✅ Node.js $(node --version) found"

# Check if dependencies are installed
if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies..."
    npm install
fi

echo "🚀 Starting development server..."
echo ""

# Try different methods to start the server
echo "Trying method 1: npm run dev"
timeout 10s npm run dev 2>/dev/null || {
    echo "Method 1 failed, trying method 2: npx next dev"
    timeout 10s npx next dev 2>/dev/null || {
        echo "Method 2 failed, trying method 3: direct next"
        timeout 10s ./node_modules/.bin/next dev 2>/dev/null || {
            echo "Method 3 failed, trying method 4: custom script"
            node start-dev.js
        }
    }
}

echo ""
echo "🌐 If successful, open: http://localhost:3000"
echo "📋 For troubleshooting, see: TROUBLESHOOTING.md"