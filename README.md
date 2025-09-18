# Healthcare Chatbot 🏥

A modern, responsive healthcare chatbot built with Next.js, React, and Tailwind CSS. Features an intuitive interface for medical consultations with AI-powered responses.

## ✨ Features

- 🤖 AI-powered medical consultation chatbot
- 📱 Fully responsive design
- 🌙 Dark/Light theme support
- ⚡ Fast and lightweight
- 🔒 Secure and privacy-focused
- 🎨 Modern UI with smooth animations

## 🚀 Quick Start

### Option 1: Clone and Run (Recommended)
```bash
git clone <your-repo-url>
cd healthcare-chatbot
npm install
npm run dev
```

### Option 2: Use Minimal Setup (GitHub-optimized)
This repo includes a minimal node_modules for faster cloning:
```bash
git clone <your-repo-url>
cd healthcare-chatbot
./restore-dev.sh
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

## 📦 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `./prepare-for-github.sh` - Prepare minimal build for GitHub
- `./restore-dev.sh` - Restore full development environment

## 🛠️ Tech Stack

- **Framework:** Next.js 14
- **Frontend:** React 18
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **Theme:** next-themes
- **Language:** TypeScript

## 📁 Project Structure

```
healthcare-chatbot/
├── components/          # React components
├── pages/              # Next.js pages
├── styles/             # CSS styles
├── public/             # Static assets
├── node_modules/       # Minimal dependencies (GitHub-optimized)
├── package.json        # Project dependencies
└── README.md          # This file
```

## 🔧 Development

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Setup for Development
1. Clone the repository
2. Run `./restore-dev.sh` to get full dependencies
3. Start development with `npm run dev`

### Preparing for GitHub
Run `./prepare-for-github.sh` to create a minimal build with <100 files in node_modules.

## 🚀 Deployment

### Vercel (Recommended)
1. Push to GitHub
2. Connect your repo to Vercel
3. Deploy automatically

### Other Platforms
```bash
npm run build
npm run start
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run `./prepare-for-github.sh` before committing
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

If you encounter any issues:
1. Check the [Issues](../../issues) page
2. Run `./restore-dev.sh` if you have dependency problems
3. Ensure you have Node.js 18+ installed

---

Made with ❤️ for better healthcare accessibility