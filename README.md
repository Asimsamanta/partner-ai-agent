# Partner AI Agent (`partner-ai-agent`)

A production-ready full-stack AI Agent system designed to automate Partner Creation and Onboarding workflows. It combines natural language understanding via **OpenAI GPT-4**, robust end-to-end browser automation via **Playwright**, an **Express.js API Backend**, and an ultra-modern **Next.js Glassmorphism Chat Interface**.

---

## 🌟 Architecture Overview

```
                          ┌────────────────────────┐
                          │   Next.js Frontend     │
                          │ (Modern Glassmorphic UI)│
                          └───────────┬────────────┘
                                      │ HTTP / API
                                      ▼
                          ┌────────────────────────┐
                          │ Express Backend Server │
                          └─────┬────────────┬─────┘
                                │            │
               ┌────────────────┘            └────────────────┐
               ▼                                              ▼
┌───────────────────────────────┐              ┌───────────────────────────────┐
│     AI Agent Service          │              │ Playwright Automation Engine  │
│ (OpenAI Function Calling)     │              │ (Multi-step Portal Workflow)  │
└───────────────────────────────┘              └───────────────────────────────┘
```

---

## 📁 Repository Structure

- `backend/` - Node.js Express server, Playwright step automation modules, OpenAI service integration, logger, controllers, and routes.
- `frontend/` - Next.js 14+ App Router, Tailwind/CSS custom theme, glassmorphic UI components, API hooks, and TypeScript interfaces.
- `docs/` - System architecture, API documentation, flow diagrams, and installation guides.

---

## 🚀 Quick Start

### 1. Environment Setup
Copy `.env.example` in both root and `backend/`:
```bash
cp .env.example .env
cp backend/.env.example backend/.env
```
Provide your `OPENAI_API_KEY` inside `backend/.env`.

### 2. Installation
Install dependencies for both backend and frontend:
```bash
npm run install:all
```
Install Playwright Browsers:
```bash
npx playwright install chromium
```

### 3. Running Locally
Start backend server:
```bash
npm run dev:backend
```
Start frontend client:
```bash
npm run dev:frontend
```

Frontend will run at `http://localhost:3000` and Backend at `http://localhost:5000`.

---

## 📚 Documentation
Detailed documentation is available in the [`docs/`](./docs) folder:
- [Architecture & Workflow](./docs/ARCHITECTURE.md)
- [API Reference](./docs/API.md)
- [Onboarding Automation Flow](./docs/FLOW.md)
- [Installation Guide](./docs/INSTALL.md)
