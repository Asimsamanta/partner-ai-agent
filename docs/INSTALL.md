# Partner AI Agent - Installation & Setup Guide

This guide provides step-by-step instructions for installing, configuring, and running the **Partner AI Agent** application on Windows, macOS, or Linux.

---

## 📋 Prerequisites
- **Node.js**: v18.0.0 or higher
- **npm**: v9.0.0 or higher
- **Git**
- **OpenAI API Key** (with access to GPT-4 / GPT-4o)

---

## 📦 Step-by-Step Installation

### Step 1: Clone or Open Repository
Navigate to the root workspace directory:
```bash
cd C:\Users\WORK\.gemini\antigravity-ide\scratch\partner-ai-agent
```

### Step 2: Configure Environment Variables
Create `.env` inside `backend/`:
```bash
PORT=5000
NODE_ENV=development
CLIENT_URL=http://localhost:3000

# OpenAI Integration
OPENAI_API_KEY=sk-proj-YOUR-ACTUAL-OPENAI-KEY-HERE
OPENAI_MODEL=gpt-4o

# Playwright Browser Options
TARGET_PORTAL_URL=https://partner-portal.example.com
PLAYWRIGHT_HEADLESS=false
SLO_TIMEOUT_MS=30000
```

### Step 3: Install Dependencies
Run from the root directory:
```bash
npm run install:all
```
This installs packages for both `backend/` and `frontend/`.

### Step 4: Install Playwright Chromium Browser
Run:
```bash
npx playwright install chromium
```

---

## 🏃 Running the Application

### Option A: Concurrent Development Mode
From the root directory:
- Terminal 1 (Backend):
  ```bash
  npm run dev:backend
  ```
- Terminal 2 (Frontend):
  ```bash
  npm run dev:frontend
  ```

### Option B: Accessing the Application
- **Frontend UI**: Open `http://localhost:3000` in your web browser.
- **Backend API**: Running at `http://localhost:5000/api/health`.

---

## 🔍 Troubleshooting
- **Playwright Navigation Timeout**: Ensure `TARGET_PORTAL_URL` is accessible or set `PLAYWRIGHT_HEADLESS=true` if running in headless server environments.
- **OpenAI API Authentication Failure**: Verify `OPENAI_API_KEY` is set correctly in `backend/.env`.
