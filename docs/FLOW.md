# Partner Onboarding Automation Flow

This document details the exact sequence of Playwright browser automation steps executed during Partner onboarding.

---

## 🔄 End-to-End Workflow Diagram

```
[Start Execution]
       │
       ▼
 [ 1. Login Step ] ───────► Authenticate at Target Portal with credentials
       │
       ▼
 [ 2. Office Step ] ──────► Fill registered office details, address & contact
       │
       ▼
 [ 3. Organization Step ] ► Input company entity type, tax ID, registration #
       │
       ▼
 [ 4. Auth Step ] ────────► Upload identity verification & authorized signers
       │
       ▼
 [ 5. Agreement Step ] ───► Review partner agreement terms & attach signed PDF
       │
       ▼
 [ 6. Submit Step ] ──────► Perform final validation & trigger final submission
       │
       ▼
[ Execution Complete ] ───► Save audit logs and screenshots to frontend response
```

---

## 🛠️ Detailed Step Execution Breakdown

1. **Login Step (`automation/login.js`)**
   - Navigates to `TARGET_PORTAL_URL/login`.
   - Types user credentials, waits for navigation/dashboard selector.
   - Captures `step1_login.png`.

2. **Office Step (`automation/office.js`)**
   - Navigates to `/partner/create/office`.
   - Fills address lines, city, state, postal code, and contact email.
   - Clicks "Next: Organization".
   - Captures `step2_office.png`.

3. **Organization Step (`automation/organization.js`)**
   - Fills Legal Business Name, Business Entity Type, Tax ID (EIN / GSTIN).
   - Uploads corporate registration document if required.
   - Clicks "Next: Authentication".
   - Captures `step3_organization.png`.

4. **Authentication Step (`automation/authentication.js`)**
   - Fills primary contact / authorized signer identity details.
   - Selects ID type (Passport / Government ID) and enters ID number.
   - Clicks "Next: Agreement".
   - Captures `step4_authentication.png`.

5. **Agreement Step (`automation/agreement.js`)**
   - Selects agreement tier / terms.
   - Uploads partner agreement PDF from `backend/uploads/agreement.pdf`.
   - Checks "I accept the partner terms and conditions".
   - Clicks "Next: Review & Submit".
   - Captures `step5_agreement.png`.

6. **Submit Step (`automation/submit.js`)**
   - Verifies summary page elements.
   - Clicks "Submit Partner Application".
   - Confirms success message or confirmation reference code.
   - Captures `step6_submitted.png`.
