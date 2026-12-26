# Nepal Explorer - Frontend

Frontend application for the Nepal Explorer travel booking website (ST5007CEM Web Development).
Built with React, Vite, React Router, and Tailwind CSS.

## Setup

1. `npm install`
2. Copy `.env.example` to `.env` (defaults to `VITE_API_URL=http://localhost:8000/api`).
3. Make sure `nepal-explorer-backend` is running on port `8000`.
4. `npm run dev`

## Features

- Landing page introducing Nepal Explorer (`Hero`, `Features`, `PopularDestinations`, `TravelPackages`, and `HowItWorks` sections)
- User registration with mandatory profile picture upload and login with httpOnly cookie sessions
- Protected routes (`GuestRoute`, `ProtectedRoute`, and `RoleRoute`)
- Protected `/dashboard`, `/destinations`, `/packages` (booking & itinerary PDF), `/profile` (self CRUD & avatar), and `/admin/users` (admin user CRUD) pages
