# Nepal Explorer - Backend

Backend API for the Nepal Explorer travel booking website (ST5007CEM Web Development).
Built with Node.js, Express 5 and PostgreSQL.

## Setup

1. `npm install`
2. Copy `.env.example` to `.env` and fill in your PostgreSQL details, `CLIENT_URL` (e.g. `http://localhost:5173`), and `JWT_SECRET`.
3. `npm run dev` (or `npm start`)

The database (`DB_NAME`) and the `users` table are created automatically on first start.

## Endpoints

| Method | Route | Description |
| --- | --- | --- |
| GET | `/api/health` | Health check |
| GET | `/api/about` | Project info |
| POST | `/api/auth/register` | Register `{ name, email, password }` |
| POST | `/api/auth/login` | Login `{ email, password }`, sets an httpOnly JWT cookie |
| POST | `/api/auth/logout` | Clears the JWT cookie |
| GET | `/api/auth/me` | Current logged-in user (protected) |
| GET | `/api/destinations` | List destinations (protected). Optional `?search=` and `?category=` |
| GET | `/api/destinations/:id` | Single destination (protected) |
| POST | `/api/destinations` | Create `{ name, category, region, price, description }` (protected) |
| PUT | `/api/destinations/:id` | Update a destination (protected) |
| DELETE | `/api/destinations/:id` | Delete a destination (protected) |

Categories: Adventure, Cultural, Nature, Wildlife, Honeymoon.

Destinations are kept in memory (they reset when the server restarts), the same way
the students list works in the class `backendB` example. Users are stored in PostgreSQL.

## Helper scripts

- `npm run show-users` prints all users.
- `npm run reset-users` drops the `users` table (it is recreated on next start).
