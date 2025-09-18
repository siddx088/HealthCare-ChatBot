# Contributing to Healthcare Chatbot

Thank you for your interest in contributing! 🎉

## Quick Start for Contributors

1. **Fork and Clone**
   ```bash
   git clone <your-fork-url>
   cd healthcare-chatbot
   ```

2. **Setup Development Environment**
   ```bash
   ./restore-dev.sh
   npm run dev
   ```

3. **Make Your Changes**
   - Create a new branch: `git checkout -b feature/your-feature`
   - Make your changes
   - Test locally: `npm run dev`

4. **Prepare for Submission**
   ```bash
   ./prepare-for-github.sh  # Minimize node_modules
   git add .
   git commit -m "feat: your feature description"
   git push origin feature/your-feature
   ```

5. **Submit Pull Request**
   - Create a PR from your fork
   - Describe your changes
   - Wait for review

## Development Guidelines

- Use TypeScript for type safety
- Follow existing code style
- Test your changes locally
- Keep commits focused and descriptive
- Always run `./prepare-for-github.sh` before committing

## Questions?

Open an issue or reach out to the maintainers!