# WireMock Top-Down Integration Testing Demo

## Overview

This project demonstrates how **WireMock** can be used as a **stubbing tool** during **Top-Down Integration Testing**.

Instead of calling a real external payment service, the backend communicates with a WireMock server that simulates different payment scenarios. The project also includes **automated integration tests** using **Jest** and **Supertest** to validate the interaction between the backend and the mocked service.

---

## Architecture

```
Browser
   │
   ▼
Frontend (HTML + CSS + JavaScript)
   │
   ▼
Backend (Node.js + Express)
   │
   ▼
WireMock (Mock Payment API)
```

---

## Technologies

- HTML
- CSS
- JavaScript
- Node.js
- Express
- Axios
- WireMock
- Jest
- Supertest
- Docker
- Docker Compose

---

## Project Structure

```
demo-wiremock/
├── frontend/
│
├── backend/
│   ├── app.js
│   ├── server.js
│   ├── tests/
│   │   └── payment.integration.test.js
│   └── package.json
│
├── wiremock/
│   └── mappings/
│       ├── payment-approved.json
│       ├── payment-declined.json
│       ├── payment-error.json
│       └── payment-timeout.json
│
├── docker-compose.yml
└── README.md
```

---

## Requirements

- Docker Desktop
- Node.js (only if you want to run the integration tests locally)

Verify the installation:

```bash
docker --version
docker compose version
node --version
npm --version
```

---

## Run the Project

Clone the repository:

```bash
git clone https://github.com/YOUR_USERNAME/wiremock-topdown-demo.git

cd wiremock-topdown-demo
```

Start the application:

```bash
docker compose up --build
```

---

## Open the Application

### Frontend

```
http://localhost:3000
```

### Backend

```
http://localhost:3001
```

### WireMock Admin

```
http://localhost:8080/__admin
```

---

# Demo Scenarios

The backend accepts a query parameter called `scenario` to simulate different responses from the payment service.

## 1. Approved Payment

Request:

```
GET /pay?scenario=approved
```

WireMock Response:

```json
{
  "status": "APPROVED",
  "transactionId": "TX-123456",
  "message": "Payment approved by WireMock"
}
```

Expected Result:

```
Payment Approved
```

---

## 2. Declined Payment

Request:

```
GET /pay?scenario=declined
```

WireMock Response:

```json
{
  "status": "DECLINED",
  "transactionId": "TX-654321",
  "message": "Payment declined by WireMock"
}
```

Expected Result:

```
Payment Declined
```

---

## 3. Internal Server Error

Request:

```
GET /pay?scenario=error
```

WireMock returns:

```
HTTP 500
```

Expected Result:

```json
{
  "message": "Payment service returned an error."
}
```

---

## 4. Network Delay

Request:

```
GET /pay?scenario=timeout
```

WireMock delays the response by **3 seconds**.

Expected Result:

- The frontend waits approximately 3 seconds before displaying the response.
- The integration test verifies that the delay occurred.

---

# Running the Integration Tests

The backend includes automated integration tests built with **Jest** and **Supertest**.

Navigate to the backend folder:

```bash
cd backend
```

Run all tests:

```bash
npm test
```

Expected output:

```
PASS tests/payment.integration.test.js

✓ GET / should return Backend running
✓ Approved payment
✓ Declined payment
✓ Payment service error
✓ Payment service should respond after a delay

Test Suites: 1 passed
Tests:       5 passed
```

The integration tests verify:

- Backend availability
- Successful payment
- Declined payment
- Payment service error handling
- Delayed responses

---

## License

This project is intended for educational and demonstration purposes.