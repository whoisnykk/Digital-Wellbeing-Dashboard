# Digital Wellbeing Dashboard

## Overview
A platform to monitor screen time and promote digital wellness. Features interactive reports, activity insights, and habit-forming notifications.

## Features
- Dashboard UI with charts (screen time, daily/weekly usage)
- Interactive reports with graphs (Recharts)
- Activity insights (most used apps/websites)
- Notifications for overuse (habit-forming suggestions)
- REST API backend (Express + SQLite)

## Setup Instructions

### 1. Install dependencies
```
npm install
```

### 2. Start backend server
```
node server.js
```

### 3. Start frontend (React)
```
npm run dev
```

### 4. Access the dashboard
Open [http://localhost:5173](http://localhost:5173) in your browser.

## Deployment & CI/CD
- Ready for GitHub push
- Add your GitHub Actions workflow in `.github/workflows/` for CI/CD

## Database
- SQLite database file: `wellbeing.db` (auto-created)

## API Endpoints
- `POST /api/log` — Log activity
- `GET /api/summary/daily` — Daily screen time
- `GET /api/summary/top` — Top 5 apps/websites
- `GET /api/summary/weekly` — Weekly summary

---
For more details, see code comments and documentation.
