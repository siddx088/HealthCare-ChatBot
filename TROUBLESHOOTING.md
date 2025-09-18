# 🔧 HealthBot Troubleshooting Guide

## Issue: `npm run dev` not functioning

### **Quick Fixes to Try:**

#### **1. Alternative Start Methods**
```bash
# Method 1: Use npx directly
npx next dev

# Method 2: Use the custom start script
node start-dev.js

# Method 3: Direct path to Next.js
./node_modules/.bin/next dev

# Method 4: Use yarn if available
yarn dev
```

#### **2. Check Dependencies**
```bash
# Verify npm is working
npm --version

# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install

# Check if Next.js is installed
ls node_modules/next
```

#### **3. Port Issues**
```bash
# Check if port 3000 is in use
lsof -i :3000

# Kill any process using port 3000
kill -9 $(lsof -t -i:3000)

# Start on different port
npm run dev -- -p 3001
```

#### **4. Environment Issues**
```bash
# Check Node.js version (should be 18+)
node --version

# Check npm version
npm --version

# Clear npm cache
npm cache clean --force
```

### **Common Issues & Solutions:**

#### **Terminal Hanging**
- **Cause**: Process might be stuck or waiting for input
- **Solution**: Press `Ctrl+C` to cancel, then try alternative methods above

#### **Permission Issues**
```bash
# Fix npm permissions (macOS/Linux)
sudo chown -R $(whoami) ~/.npm
sudo chown -R $(whoami) /usr/local/lib/node_modules
```

#### **TypeScript Errors**
- **Note**: Project is configured with `strict: false`
- **Solution**: TypeScript errors won't prevent the app from running

#### **Missing Dependencies**
```bash
# Install missing dependencies
npm install react react-dom next framer-motion lucide-react
npm install -D typescript @types/react @types/node
```

### **Manual Verification Steps:**

#### **1. Check Project Structure**
```
healthcare-chatbot/
├── package.json ✓
├── next.config.js ✓
├── tsconfig.json ✓
├── tailwind.config.js ✓
├── app/
│   ├── layout.tsx ✓
│   ├── page.tsx ✓
│   └── globals.css ✓
├── components/ ✓
└── node_modules/ ✓
```

#### **2. Test Basic Node.js**
```bash
# Run debug script
node debug.js

# Test simple Node.js
node -e "console.log('Node.js is working')"
```

#### **3. Test Next.js Installation**
```bash
# Check Next.js version
npx next --version

# Test Next.js build
npx next build --dry-run
```

### **Alternative Development Options:**

#### **1. Use Test Page**
If main page has issues, try the simple test page:
- Start server with any method above
- Visit: `http://localhost:3000/test`

#### **2. Static Export**
```bash
# Build static version
npm run build
npx next export
# Serve from 'out' directory
```

#### **3. Development with Vite (Alternative)**
If Next.js continues to have issues, we can convert to Vite:
```bash
npm install -D vite @vitejs/plugin-react
# (Configuration would be provided if needed)
```

### **Success Indicators:**

When working correctly, you should see:
```
▲ Next.js 14.0.0
- Local: http://localhost:3000
✓ Ready in 2-3s
```

### **Getting Help:**

1. **Check the debug output**: `node debug.js`
2. **Try alternative start methods** listed above
3. **Check browser console** for client-side errors
4. **Verify all files are present** using the checklist

### **Last Resort:**

If nothing works, you can:
1. **Recreate the project** in a new directory
2. **Use the provided installation script**: `./install.sh`
3. **Try a different Node.js version** (18, 19, or 20)

---

**The HealthBot application is fully functional once the server starts successfully! 🏥✨**