#!/usr/bin/env node

console.log('🔍 Debugging HealthBot Setup...\n');

// Check Node.js version
console.log('Node.js version:', process.version);

// Check if we're in the right directory
const fs = require('fs');
const path = require('path');

console.log('Current directory:', process.cwd());

// Check if package.json exists
if (fs.existsSync('package.json')) {
  console.log('✅ package.json found');
  const pkg = JSON.parse(fs.readFileSync('package.json', 'utf8'));
  console.log('Project name:', pkg.name);
  console.log('Next.js version:', pkg.dependencies?.next || 'Not found');
} else {
  console.log('❌ package.json not found');
}

// Check if node_modules exists
if (fs.existsSync('node_modules')) {
  console.log('✅ node_modules found');
  
  // Check if Next.js is installed
  if (fs.existsSync('node_modules/next')) {
    console.log('✅ Next.js installed');
  } else {
    console.log('❌ Next.js not found in node_modules');
  }
} else {
  console.log('❌ node_modules not found - run npm install');
}

// Check key files
const keyFiles = [
  'app/layout.tsx',
  'app/page.tsx',
  'next.config.js',
  'tailwind.config.js',
  'tsconfig.json'
];

console.log('\n📁 Checking key files:');
keyFiles.forEach(file => {
  if (fs.existsSync(file)) {
    console.log(`✅ ${file}`);
  } else {
    console.log(`❌ ${file} missing`);
  }
});

console.log('\n🚀 Try running: npx next dev');
console.log('Or try: node_modules/.bin/next dev');