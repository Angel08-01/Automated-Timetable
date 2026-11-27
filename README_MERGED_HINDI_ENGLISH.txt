# Automated Timetable Conflict Detector — Merged Project

This project combines the three submitted member modules into one runnable application.

## Included modules
- **Member 1:** React dashboard, add/edit/delete timetable, Spring Boot REST backend and statistics.
- **Member 2:** Java timetable filtering (teacher/subject/room), weekly timetable index, sorted records and resource-based conflict checks.
- **Member 3:** conflict classification (teacher, room, section and duplicate), conflict status (resolved/unresolved), refresh scan and printable conflict report.

All modules use one Spring Boot Java backend and one React/Vite frontend. This avoids running two competing backends on ports 5000 and 8080.

## Requirements
- Java 17+
- Maven 3.8+
- Node.js 18+

## Run the backend
Open terminal in the project root:
```powershell
cd backend
mvn spring-boot:run
```
Backend: http://localhost:8080

## Run the frontend
Open a **second** terminal in the project root:
```powershell
cd frontend
npm install
npm run dev
```
Open the URL printed by Vite, usually http://localhost:5173

## Useful API routes
- GET/POST `/api/timetables`
- PUT/DELETE `/api/timetables/{id}`
- GET `/api/timetables/stats`
- GET `/api/timetables/conflicts`
- PATCH `/api/timetables/conflicts/{key}` with `{"status":"RESOLVED"}` or `{"status":"UNRESOLVED"}`
- GET `/api/timetables/weekly`
- GET `/api/timetables/filter/teacher/{name}` (also `subject` and `room`)

## Notes
Data is currently held in memory, so entries and conflict statuses reset when the backend restarts. This version is suitable for running and demonstrating the integrated modules; database persistence is not configured.
