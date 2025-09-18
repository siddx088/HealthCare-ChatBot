#!/usr/bin/env node

const { spawn } = require('child_process');
const path = require('path');

console.log('🚀 Starting HealthBot Development Server...\n');

// Try to start Next.js directly
const nextPath = path.join(__dirname, 'node_modules', '.bin', 'next');

const child = spawn('node', [nextPath, 'dev'], {
  stdio: 'inherit',
  cwd: __dirname
});

child.on('error', (error) => {
  console.error('❌ Error starting server:', error.message);
  console.log('\n🔧 Troubleshooting steps:');
  console.log('1. Make sure dependencies are installed: npm install');
  console.log('2. Try: npx next dev');
  console.log('3. Check if port 3000 is available');
});

child.on('close', (code) => {
  console.log(`\n📊 Server process exited with code ${code}`);
});

// Handle Ctrl+C
process.on('SIGINT', () => {
  console.log('\n👋 Shutting down server...');
  child.kill('SIGINT');
  process.exit(0);
});