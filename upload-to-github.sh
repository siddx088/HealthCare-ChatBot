#!/bin/bash

echo "🚀 Preparing project for GitHub upload..."

# Ensure we have minimal node_modules
echo "Creating minimal node_modules..."
./prepare-for-github.sh

# Initialize git if not already done
if [ ! -d ".git" ]; then
    echo "Initializing git repository..."
    git init
fi

# Add all files
echo "Adding files to git..."
git add .

# Check file count
file_count=$(git status --porcelain | wc -l | tr -d ' ')
echo "Total files to upload: $file_count"

# Check node_modules size
nm_files=$(find node_modules -type f | wc -l | tr -d ' ')
echo "node_modules contains: $nm_files files"

# Create initial commit
echo "Creating initial commit..."
git commit -m "Initial commit: Healthcare Chatbot with minimal node_modules

✨ Features:
- AI-powered healthcare chatbot
- Responsive design with dark/light themes
- Built with Next.js, React, and Tailwind CSS
- Optimized for GitHub with minimal dependencies

🚀 Quick start:
npm install && npm run dev"

echo ""
echo "✅ Project is ready for GitHub!"
echo ""
echo "Next steps:"
echo "1. Create a new repository on GitHub"
echo "2. Add remote: git remote add origin <your-repo-url>"
echo "3. Push: git push -u origin main"
echo ""
echo "Or use GitHub CLI:"
echo "gh repo create healthcare-chatbot --public --push"