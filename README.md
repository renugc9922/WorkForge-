# WorkForge

WorkForge is an integrated workforce, production, and operations management system for manufacturing and workplace environments.

This repository currently contains the scaffold for the Owner/Management web application only. Worker mobile applications, machine/PLC/IoT integration, authentication, business modules, and database schema design are intentionally out of scope for this phase.

## Prerequisites

- Node.js 20.19+ or 22.12+
- Java 21+
- Maven 3.9+
- MySQL 8+ (required in a future database phase)

## Run locally

Frontend:

```powershell
cd frontend
npm.cmd install
npm.cmd run dev
```

Backend:

```powershell
cd backend
mvn spring-boot:run
```

The frontend starts at the URL printed by Vite (normally `http://localhost:5173`). The backend is configured for `http://localhost:8080`.

## Repository layout

- `frontend/` — React, TypeScript, Vite, and Tailwind CSS web application
- `backend/` — Spring Boot REST API foundation
- `database/` — Reserved for future schema and seed scripts
- `docs/` — Requirements, architecture, API, workflow, and UI documentation
- `infrastructure/` — Reserved for Docker, Nginx, and deployment assets

