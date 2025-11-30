# Zidio excel - Mock backend

This folder contains a minimal Express backend to support the frontend in `frontEnd/`.

Features:

- In-memory datastore (no DB)
- Endpoints for auth, users, uploads, and settings
- File upload handling (saved to server/uploads/)

Install and run

1. cd server
2. npm install
3. npm run start

Default port: 4000

Key endpoints

- GET /api/auth/me -> current user
- POST /api/auth/login { email }
- GET /api/users -> list users
- PATCH /api/users/me -> update current user
- POST /api/users/:id/reset-password
- POST /api/users/:id/deactivate
- DELETE /api/users/:id
- POST /api/users/:id/role { role }
- GET /api/uploads
- POST /api/uploads (multipart, field name: file)
- GET /api/uploads/:id
- GET /api/settings
- POST /api/settings/toggle-ai
- POST /api/settings/theme { theme }

Notes

- This is a mocked backend for development and demo. It stores data in memory and will reset when the server restarts.
