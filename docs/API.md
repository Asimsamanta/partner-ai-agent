# Partner AI Agent - API Documentation

The backend REST API serves requests on port `5000` (or `PORT` defined in `.env`).

---

## 🛰️ Base URL
`http://localhost:5000/api`

---

## 📌 Endpoints

### 1. Health Check
- **URL**: `/health`
- **Method**: `GET`
- **Description**: Returns backend status and uptime.
- **Response**:
```json
{
  "status": "ok",
  "timestamp": "2026-07-28T12:00:00.000Z",
  "uptime": 123.45
}
```

---

### 2. Chat Processing
- **URL**: `/chat/message`
- **Method**: `POST`
- **Headers**: `Content-Type: application/json`
- **Request Body**:
```json
{
  "message": "Create a new partner named TechCorp Solutions located in California.",
  "history": [
    { "sender": "user", "text": "Hello" },
    { "sender": "agent", "text": "Hi! How can I help you with partner onboarding today?" }
  ]
}
```
- **Response**:
```json
{
  "success": true,
  "reply": "I have extracted the details for TechCorp Solutions. I will now start the onboarding steps: Login -> Office Details -> Organization Details -> Agreement.",
  "extractedData": {
    "partnerName": "TechCorp Solutions",
    "state": "California",
    "country": "USA"
  },
  "automationStatus": "initiated"
}
```

---

### 3. Direct Automation Trigger
- **URL**: `/partner/onboard`
- **Method**: `POST`
- **Headers**: `Content-Type: application/json`
- **Request Body**:
```json
{
  "partnerDetails": {
    "name": "TechCorp Solutions",
    "email": "admin@techcorp.com",
    "phone": "+15550192834",
    "officeAddress": "100 Innovation Way, Suite 400, San Francisco, CA 94105",
    "taxId": "XX-XXXXXXX",
    "signerName": "Jane Doe"
  }
}
```
- **Response**:
```json
{
  "success": true,
  "executionId": "exec_987654321",
  "stepsCompleted": ["login", "office", "organization", "authentication", "agreement", "submit"],
  "screenshots": [
    "/screenshots/step1_login.png",
    "/screenshots/step2_office.png",
    "/screenshots/step6_submitted.png"
  ]
}
```

---

### 4. Fetch Onboarding Status
- **URL**: `/partner/status/:executionId`
- **Method**: `GET`
- **Response**:
```json
{
  "executionId": "exec_987654321",
  "currentStep": "completed",
  "progress": 100,
  "error": null
}
```
