# Deployment Guide

This guide covers various deployment options for HealthBot, from development to production environments.

## 🚀 Quick Deployment

### Vercel (Recommended)

Vercel provides the best experience for Next.js applications:

```bash
# Install Vercel CLI
npm i -g vercel

# Login to Vercel
vercel login

# Deploy (first time)
vercel

# Production deployment
vercel --prod
```

#### Automatic Deployment
1. Push code to GitHub
2. Connect repository to Vercel
3. Automatic deployments on every push to main branch

#### Environment Variables
Set these in Vercel dashboard:
```
NODE_ENV=production
NEXT_PUBLIC_APP_URL=https://your-domain.com
```

### Netlify

Deploy to Netlify with these settings:

```bash
# Build command
npm run build

# Publish directory
out

# Environment variables
NODE_ENV=production
```

#### netlify.toml Configuration
```toml
[build]
  command = "npm run build"
  publish = "out"

[build.environment]
  NODE_ENV = "production"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

## 🐳 Docker Deployment

### Dockerfile
```dockerfile
FROM node:18-alpine AS base

# Install dependencies only when needed
FROM base AS deps
RUN apk add --no-cache libc6-compat
WORKDIR /app

COPY package.json package-lock.json* ./
RUN npm ci

# Rebuild the source code only when needed
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .

RUN npm run build

# Production image, copy all the files and run next
FROM base AS runner
WORKDIR /app

ENV NODE_ENV production

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public

# Set the correct permission for prerender cache
RUN mkdir .next
RUN chown nextjs:nodejs .next

COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs

EXPOSE 3000

ENV PORT 3000
ENV HOSTNAME "0.0.0.0"

CMD ["node", "server.js"]
```

### Docker Compose
```yaml
version: '3.8'
services:
  healthbot:
    build: .
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
    restart: unless-stopped
    healthcheck:
      test: ["CMD", "curl", "-f", "http://localhost:3000"]
      interval: 30s
      timeout: 10s
      retries: 3
```

### Build and Run
```bash
# Build image
docker build -t healthbot .

# Run container
docker run -p 3000:3000 healthbot

# Using docker-compose
docker-compose up -d
```

## ☁️ Cloud Platforms

### AWS Amplify

1. **Connect Repository**
   - Go to AWS Amplify Console
   - Connect your GitHub repository
   - Select main branch

2. **Build Settings**
```yaml
version: 1
frontend:
  phases:
    preBuild:
      commands:
        - npm ci
    build:
      commands:
        - npm run build
  artifacts:
    baseDirectory: out
    files:
      - '**/*'
  cache:
    paths:
      - node_modules/**/*
```

3. **Environment Variables**
```
NODE_ENV=production
AMPLIFY_MONOREPO_APP_ROOT=.
```

### Google Cloud Platform

#### App Engine
```yaml
# app.yaml
runtime: nodejs18

env_variables:
  NODE_ENV: production

automatic_scaling:
  min_instances: 1
  max_instances: 10
```

Deploy:
```bash
gcloud app deploy
```

#### Cloud Run
```bash
# Build and push to Container Registry
docker build -t gcr.io/PROJECT_ID/healthbot .
docker push gcr.io/PROJECT_ID/healthbot

# Deploy to Cloud Run
gcloud run deploy healthbot \
  --image gcr.io/PROJECT_ID/healthbot \
  --platform managed \
  --region us-central1 \
  --allow-unauthenticated
```

### Azure Static Web Apps

1. **GitHub Action** (auto-generated)
```yaml
name: Azure Static Web Apps CI/CD

on:
  push:
    branches:
      - main
  pull_request:
    types: [opened, synchronize, reopened, closed]
    branches:
      - main

jobs:
  build_and_deploy_job:
    runs-on: ubuntu-latest
    name: Build and Deploy Job
    steps:
      - uses: actions/checkout@v3
      - name: Build And Deploy
        uses: Azure/static-web-apps-deploy@v1
        with:
          azure_static_web_apps_api_token: ${{ secrets.AZURE_STATIC_WEB_APPS_API_TOKEN }}
          repo_token: ${{ secrets.GITHUB_TOKEN }}
          action: "upload"
          app_location: "/"
          api_location: ""
          output_location: "out"
```

## 🔧 Production Configuration

### Next.js Configuration
```javascript
// next.config.js
/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  images: {
    unoptimized: true
  },
  env: {
    CUSTOM_KEY: process.env.CUSTOM_KEY,
  },
}

module.exports = nextConfig
```

### Environment Variables
```bash
# .env.production
NODE_ENV=production
NEXT_PUBLIC_APP_URL=https://your-domain.com
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
```

### Performance Optimizations
```javascript
// next.config.js optimizations
const nextConfig = {
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production',
  },
  experimental: {
    optimizeCss: true,
  },
  swcMinify: true,
}
```

## 🔒 Security Configuration

### Headers Configuration
```javascript
// next.config.js
const nextConfig = {
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'Referrer-Policy',
            value: 'origin-when-cross-origin',
          },
          {
            key: 'Content-Security-Policy',
            value: "default-src 'self'; script-src 'self' 'unsafe-eval' 'unsafe-inline'; style-src 'self' 'unsafe-inline';",
          },
        ],
      },
    ]
  },
}
```

### HTTPS Enforcement
```javascript
// Middleware for HTTPS redirect
export function middleware(request) {
  if (request.headers.get('x-forwarded-proto') !== 'https') {
    return NextResponse.redirect(
      `https://${request.headers.get('host')}${request.nextUrl.pathname}`,
      301
    )
  }
}
```

## 📊 Monitoring & Analytics

### Health Checks
```javascript
// pages/api/health.js
export default function handler(req, res) {
  res.status(200).json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    version: process.env.npm_package_version,
  })
}
```

### Error Monitoring
```bash
# Install Sentry
npm install @sentry/nextjs

# Configure in next.config.js
const { withSentryConfig } = require('@sentry/nextjs')

module.exports = withSentryConfig(nextConfig, {
  silent: true,
  org: "your-org",
  project: "healthbot",
})
```

### Analytics Setup
```javascript
// Google Analytics 4
// pages/_app.js
import { Analytics } from '@vercel/analytics/react'

export default function App({ Component, pageProps }) {
  return (
    <>
      <Component {...pageProps} />
      <Analytics />
    </>
  )
}
```

## 🚨 Deployment Checklist

### Pre-Deployment
- [ ] All tests passing
- [ ] Medical content reviewed
- [ ] Security headers configured
- [ ] Environment variables set
- [ ] Performance optimized
- [ ] Error monitoring setup

### Post-Deployment
- [ ] Health check endpoint working
- [ ] SSL certificate valid
- [ ] All pages loading correctly
- [ ] Chat interface functional
- [ ] Voice input working (HTTPS)
- [ ] Mobile responsiveness verified
- [ ] Analytics tracking active

### Medical-Specific Checks
- [ ] Emergency detection working
- [ ] Crisis resources up-to-date
- [ ] Medical disclaimers present
- [ ] No PHI collection/storage
- [ ] HIPAA compliance maintained

## 🔄 CI/CD Pipeline

### GitHub Actions
```yaml
# .github/workflows/deploy.yml
name: Deploy to Production

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      
      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: '18'
          cache: 'npm'
      
      - name: Install dependencies
        run: npm ci
      
      - name: Run tests
        run: npm test
      
      - name: Build application
        run: npm run build
      
      - name: Deploy to Vercel
        uses: amondnet/vercel-action@v25
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.ORG_ID }}
          vercel-project-id: ${{ secrets.PROJECT_ID }}
          vercel-args: '--prod'
```

## 🆘 Troubleshooting

### Common Issues

#### Build Failures
```bash
# Clear cache and reinstall
rm -rf .next node_modules package-lock.json
npm install
npm run build
```

#### Memory Issues
```bash
# Increase Node.js memory limit
NODE_OPTIONS="--max-old-space-size=4096" npm run build
```

#### Static Export Issues
```javascript
// next.config.js
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  images: {
    unoptimized: true
  }
}
```

### Performance Issues
- Enable compression
- Optimize images
- Use CDN for static assets
- Implement caching headers
- Monitor Core Web Vitals

---

**Need Help?** Check our [Troubleshooting Guide](../TROUBLESHOOTING.md) or [create an issue](https://github.com/username/healthbot/issues).