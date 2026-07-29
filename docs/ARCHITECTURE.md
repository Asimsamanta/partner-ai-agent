# Partner AI Agent - System Architecture

This document describes the architectural design and structural patterns used across the **Partner AI Agent** application.

---

## 🏛️ High-Level Architecture

The system is decoupled into three primary layers:

```
[ User Interaction ] ──> Next.js 14 Chat Application (Frontend)
                                   │
                                   ▼ HTTP REST API
[ Business & AI ]    ──> Express.js Server + OpenAI Orchestration Service (Backend)
                                   │
                                   ▼ Direct Control
[ Browser Automation]──> Playwright Automation Engine (Target Portal Execution)
```

---

## 🧩 Backend Modules

### 1. Automation Module (`backend/src/automation/`)
- `browser.js`: Manages standard Playwright Chromium instances, context persistence, and session cleanup.
- `login.js`: Handles credentials entry, MFA/OTP handling, and authentication validation.
- `office.js`: Automation for registered office location, address verification, and office contact information.
- `organization.js`: Automation for company registration details, tax IDs (EIN/GSTIN), and corporate structure.
- `authentication.js`: Handles identity verification documents, key personnel details, and authorized signers.
- `agreement.js`: Automated review, PDF upload, terms acceptance, and agreement signatures.
- `submit.js`: Final verification pass, screenshot generation, and final submission trigger.
- `screenshots.js`: Capture evidence screenshots at each key step for audit trail and UI feedback.

### 2. Services (`backend/src/services/`)
- `ai.service.js`: Interfaces with OpenAI GPT-4 API to parse natural language user prompts into structured Partner payload schemas.
- `playwright.service.js`: High-level wrapper executing automation flows based on AI structured decisions.
- `partner.service.js`: Business logic layer managing onboarding state and audit history.

### 3. Controllers & Routes (`backend/src/controllers/`, `backend/src/routes/`)
- `chat.controller.js` & `chat.routes.js`: Exposes `/api/chat/message` for processing conversational inputs.
- `partner.controller.js` & `partner.routes.js`: Exposes endpoints to trigger direct automation runs and fetch onboarding status.

---

## 🎨 Frontend Architecture

The frontend is built using Next.js 14 App Router, TypeScript, and a modern glassmorphism design system.
- Components are modularized under `components/` (`ChatWindow`, `ChatInput`, `Message`, `Header`, `Sidebar`, `Loading`).
- Custom hook `hooks/useChat.ts` encapsulates state management, message streaming/polling, and API error handling.
