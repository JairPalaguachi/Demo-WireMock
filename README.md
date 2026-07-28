# WireMock Top-Down Integration Testing Demo

## Overview

This project demonstrates how WireMock can be used as a **stubbing tool** during **Top-Down Integration Testing**.

Instead of calling a real external service, the backend communicates with a WireMock server that simulates the Payment API.

---

## Architecture

```
Browser
   │
   ▼
Frontend (HTML + JS)
   │
   ▼
Backend (Node.js + Express)
   │
   ▼
WireMock (Stub)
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
- Docker
- Docker Compose

---

## Project Structure

```
demo-wiremock/
├── frontend/
├── backend/
├── wiremock/
├── docker-compose.yml
└── README.md
```

---

## Requirements

- Docker Desktop

Verify the installation:

```bash
docker --version
docker compose version
```

---

## Run the project

Clone the repository:

```bash
git clone https://github.com/YOUR_USERNAME/wiremock-topdown-demo.git

cd wiremock-topdown-demo
```

Build and start the containers:

```bash
docker compose up --build
```

---

## Open the application

Frontend:

```
http://localhost:3000
```

WireMock Admin:

```
http://localhost:8080/__admin
```

Backend:

```
http://localhost:3001
```

---

## Demo Scenarios

### Scenario 1 – Payment Approved

```json
{
  "status": "APPROVED"
}
```

Expected result:

```
Payment Approved
```

---

### Scenario 2 – Payment Declined

Modify:

```
wiremock/mappings/payment.json
```

Replace

```
APPROVED
```

with

```
DECLINED
```

Expected result:

```
Payment Declined
```

---

### Scenario 3 – Internal Server Error

Change:

```json
"status": 500
```

Expected result:

```
Payment service returned an error.
```

---

### Scenario 4 – Network Delay

Add:

```json
"fixedDelayMilliseconds":3000
```

Expected result:

The frontend waits 3 seconds before showing the response.

---

## Why WireMock?

WireMock allows developers to simulate external services that are unavailable, incomplete or unstable.

This makes it ideal for **Top-Down Integration Testing**, where higher-level modules can be tested before lower-level services are implemented.