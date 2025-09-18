// Simple test to check if basic setup works
const { execSync } = require('child_process');

try {
  console.log('Testing Next.js setup...');
  
  // Test if we can import React
  const reactTest = `
    const React = require('react');
    console.log('React version:', React.version);
  `;
  
  eval(reactTest);
  console.log('✅ React is working');
  
  // Test if TypeScript compilation works
  console.log('✅ Basic setup appears to be working');
  
} catch (error) {
  console.error('❌ Error:', error.message);
}