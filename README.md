# Orbit Placement Monitor

A demo student placement-monitoring dashboard with a separate React frontend and Java Spring Boot REST API.

## Project layout

- `frontend/` — React + Vite dashboard
- `backend/` — Java 11 + Spring Boot API

The backend currently serves in-memory demo students. Readiness is an explainable weighted indicator, not an external AI model: attendance contributes 25%, skills completion 35%, and assessment score 40%. The result is a coaching aid, not a hiring decision. Replace the sample data and connect persistent storage before using real student information.

## Requirements

- Java 11+
- Maven 3.6+
- Node.js 20.19+

## Run locally

Terminal 1:

```powershell
cd backend
mvn spring-boot:run
```

Terminal 2:

```powershell
cd frontend
npm install
npm run dev
```

Open the Vite URL printed in the terminal. The development server proxies `/api` requests to `http://localhost:8080`.

## API

- `GET /api/students` — student progress with readiness score and coaching recommendation
- `GET /api/dashboard/summary` — cohort totals and a generated progress insight

## Checks

```powershell
cd backend
mvn test
```

```powershell
cd frontend
npm run build
```
