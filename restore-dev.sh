#!/bin/bash

echo "Restoring full development environment..."

# Restore full package.json
if [ -f "package-full.json" ]; then
    mv package-full.json package.json
    echo "✅ Restored full package.json"
fi

# Restore full node_modules
if [ -d "node_modules_backup" ]; then
    rm -rf node_modules
    mv node_modules_backup node_modules
    echo "✅ Restored full node_modules"
else
    echo "Installing full dependencies..."
    npm install
fi

echo ""
echo "✅ Development environment restored!"
echo "You can now run: npm run dev"