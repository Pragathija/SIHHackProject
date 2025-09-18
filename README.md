TeleMedicine — Starter template
================================

This repository contains a minimal, ready-to-use template for a telemedicine project:
- Frontend: React + Vite + Tailwind CSS (theme: AquaBlue)
- Backend: FastAPI + SQLite (SQLAlchemy)
- Simple signup/login endpoints and example UI components

Folders:
- frontend/  -> React app (run with `npm install` then `npm run dev`)
- backend/   -> FastAPI app (run with Python and Uvicorn)

Quick start:
1. Frontend:
   cd frontend
   npm install
   npm run dev
2. Backend:
   cd backend
   python -m venv venv
   source venv/bin/activate
   pip install -r requirements.txt
   uvicorn app:app --reload --port 8000

This template is intentionally minimal so you can extend it to your TeleMedicine project.
