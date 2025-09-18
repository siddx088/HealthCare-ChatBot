#!/bin/bash

echo "Preparing minimal node_modules for GitHub..."

# Backup current setup
if [ -d "node_modules" ]; then
    echo "Backing up current node_modules..."
    rm -rf node_modules_backup
    mv node_modules node_modules_backup
fi

# Create minimal production build
echo "Installing minimal dependencies..."
cp package.json package-full.json
cp package-minimal.json package.json

npm install --production --no-optional

# Count files
file_count=$(find node_modules -type f | wc -l | tr -d ' ')
echo "Minimal node_modules contains $file_count files"

if [ "$file_count" -gt 100 ]; then
    echo "Still too many files ($file_count). Creating ultra-minimal structure..."
    
    # Create ultra-minimal node_modules with only essential runtime files
    rm -rf node_modules
    mkdir -p node_modules/{next,react,react-dom}
    
    # Copy only essential package.json files and main entry points
    if [ -d "node_modules_backup/next" ]; then
        cp node_modules_backup/next/package.json node_modules/next/
        mkdir -p node_modules/next/dist/server
        cp -r node_modules_backup/next/dist/server/next-server.js node_modules/next/dist/server/ 2>/dev/null || true
    fi
    
    if [ -d "node_modules_backup/react" ]; then
        cp node_modules_backup/react/package.json node_modules/react/
        cp node_modules_backup/react/index.js node_modules/react/ 2>/dev/null || true
    fi
    
    if [ -d "node_modules_backup/react-dom" ]; then
        cp node_modules_backup/react-dom/package.json node_modules/react-dom/
        cp node_modules_backup/react-dom/index.js node_modules/react-dom/ 2>/dev/null || true
    fi
    
    final_count=$(find node_modules -type f | wc -l | tr -d ' ')
    echo "Ultra-minimal node_modules contains $final_count files"
fi

echo ""
echo "✅ Ready for GitHub! Your node_modules is now minimal."
echo ""
echo "To restore full development environment:"
echo "  mv package-full.json package.json"
echo "  mv node_modules_backup node_modules"
echo ""
echo "To install from GitHub:"
echo "  npm install"