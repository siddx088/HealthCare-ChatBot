# 🚀 Quick Start Guide

## Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

## Installation

### Option 1: Automatic Setup
```bash
chmod +x install.sh
./install.sh
```

### Option 2: Manual Setup
```bash
npm install
```

## Development

Start the development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Features to Test

1. **Landing Page**: Modern hero section with animations
2. **Dark/Light Mode**: Toggle in the top navigation
3. **Chat Interface**: Click "Start Consultation" to test the chatbot
4. **Voice Input**: Click the microphone icon in chat (requires HTTPS in production)
5. **Quick Suggestions**: Try the preset health questions
6. **Responsive Design**: Test on different screen sizes
7. **Contact Form**: Fill out the appointment booking form

## Common Issues

### TypeScript Errors
If you see TypeScript errors, the project is configured with `strict: false` to prioritize functionality. The app will still run correctly.

### Voice Input Not Working
Voice input requires HTTPS in production. It works in development on localhost.

### Styling Issues
Make sure Tailwind CSS is properly configured. Run `npm run build` to check for any CSS issues.

## Deployment

### Vercel (Recommended)
1. Push to GitHub
2. Connect to Vercel
3. Deploy automatically

### Other Platforms
- Build: `npm run build`
- Start: `npm start`

## Support

If you encounter any issues:
1. Check the browser console for errors
2. Ensure all dependencies are installed
3. Try clearing browser cache
4. Restart the development server

Happy coding! 🎉