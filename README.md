<div align="center">

# WorkForge

*Integrated Workforce, Production & Operations Management System*

![Project](https://img.shields.io/badge/Project-In%20Development-F4A7B9?style=for-the-badge) ![Theme](https://img.shields.io/badge/Theme-Soft%20Pink%20%26%20Beige-F6E8DC?style=for-the-badge)

</div>

---

## 🌸 Overview

WorkForge is being developed for **Shri Renuka Engineering Works (REW)** as a centralized Owner/Management web application for workforce, production, and operational workflows.

> **Project status:** Active development. This repository currently contains the early application foundation. Planned modules are being implemented in stages and should not be considered completed functionality.

## ✨ Product Vision

The planned system aims to bring the following operational areas into one management workspace:

- Employee, customer, and department records
- Job and work management
- Task creation, assignment, and progress tracking
- Attendance management
- Management dashboards and reports
- Workforce performance and salary calculations
- Document and notification workflows
- Facial-recognition-assisted attendance as a planned capability

Worker-facing mobile applications and machine/PLC/IoT integration are future extensions.

## 🛠️ Current Technical Foundation

- **Frontend:** React, TypeScript, Vite, Tailwind CSS
- **Backend:** Java 21, Spring Boot, Maven
- **Architecture:** Web frontend with a REST API foundation
- **Database:** PostgreSQL is the intended database for the current development direction

## 📁 Repository Structure

```text
WorkForge/
├── frontend/        # React + TypeScript web application
├── backend/         # Spring Boot backend foundation
├── database/        # Reserved for database assets
├── docs/            # Requirements and technical documentation
├── infrastructure/  # Reserved for infrastructure assets
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js 20.19+ or 22.12+
- Java 21+
- Maven 3.9+
- PostgreSQL (for database-backed development as it is introduced)

### Frontend

```bash
cd frontend
npm install
npm run dev
```

### Backend

```bash
cd backend
mvn spring-boot:run
```

The frontend URL is printed by Vite (typically `http://localhost:5173`). The backend is configured for `http://localhost:8080`.

## 🔐 Development Notes

- This is the primary private development repository.
- The public `demoREW` repository is used to share selected project work with teammates.
- Never commit credentials, API keys, or local environment files.

## 🏢 Project Sponsor

**Shri Renuka Engineering Works (REW)**

---

<div align="center">*Building better-connected workforce and operations workflows.* 🌷</div>
