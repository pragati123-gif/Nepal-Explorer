# Nepal Explorer - Frontend

Frontend application for the Nepal Explorer travel booking website (ST5007CEM Web Development).
Built with React, Vite, React Router, and Tailwind CSS.

## Setup

1. `npm install`
2. Copy `.env.example` to `.env` (defaults to `VITE_API_URL=http://localhost:8000/api`).
3. Make sure `nepal-explorer-backend` is running on port `8000`.
4. `npm run dev`

## Features

- Landing page introducing Nepal Explorer (`Hero` and `Features` sections)
- User registration and login with client-side validation and httpOnly cookie sessions
- Protected routes (`GuestRoute` and `ProtectedRoute`)
- Protected `/dashboard` page listing destinations from `GET /api/destinations` with search and category filtering
