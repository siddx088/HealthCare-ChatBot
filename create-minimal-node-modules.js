#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

console.log('Creating minimal node_modules for GitHub...');

// Create a backup of current node_modules
if (fs.existsSync('node_modules')) {
  console.log('Backing up current node_modules...');
  if (fs.existsSync('node_modules_backup')) {
    execSync('rm -rf node_modules_backup');
  }
  execSync('mv node_modules node_modules_backup');
}

// Install only production dependencies
console.log('Installing production dependencies only...');
execSync('npm ci --production --no-optional', { stdio: 'inherit' });

// Count files in the new node_modules
const fileCount = execSync('find node_modules -type f | wc -l').toString().trim();
console.log(`Production node_modules contains ${fileCount} files`);

if (parseInt(fileCount) > 100) {
  console.log('Still too many files. Creating ultra-minimal bundle...');
  
  // Create minimal structure with only essential files
  const essentialPackages = [
    'next/package.json',
    'next/dist/server/next-server.js',
    'next/dist/client/next.js',
    'react/package.json',
    'react/index.js',
    'react-dom/package.json',
    'react-dom/index.js'
  ];
  
  // Create minimal node_modules
  execSync('rm -rf node_modules');
  execSync('mkdir -p node_modules_minimal');
  
  // Copy only essential files
  essentialPackages.forEach(pkg => {
    const srcPath = path.join('node_modules_backup', pkg);
    const destPath = path.join('node_modules_minimal', pkg);
    
    if (fs.existsSync(srcPath)) {
      execSync(`mkdir -p ${path.dirname(destPath)}`);
      execSync(`cp ${srcPath} ${destPath}`);
    }
  });
  
  execSync('mv node_modules_minimal node_modules');
}

console.log('Minimal node_modules created successfully!');
console.log('To restore full node_modules for development, run: mv node_modules_backup node_modules');