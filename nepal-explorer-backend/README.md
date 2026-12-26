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
| POST | `/api/auth/register` | Register with multipart `name, email, password, avatar` (mandatory avatar) |
| POST | `/api/auth/login` | Login `{ email, password }`, sets an httpOnly JWT cookie |
| POST | `/api/auth/logout` | Clears the JWT cookie |
| GET | `/api/auth/me` | Current logged-in user (protected) |
| GET | `/api/profile` | Get own profile (protected) |
| PUT | `/api/profile` | Update own `name, email, password` (protected) |
| DELETE | `/api/profile` | Delete own account (protected) |
| PUT | `/api/profile/avatar` | Upload/replace profile picture (protected) |
| DELETE | `/api/profile/avatar` | Remove profile picture (admin only; mandatory for users) |
| GET | `/api/users` | List all users (admin) |
| GET | `/api/users/:id` | Get user by ID (admin) |
| POST | `/api/users` | Create user with role-based avatar rule (admin) |
| PUT | `/api/users/:id` | Update user with role-based avatar rule (admin) |
| DELETE | `/api/users/:id` | Delete user (admin) |
| GET | `/api/destinations` | List destinations (protected). Optional `?search=` and `?category=` |
| GET | `/api/destinations/:id` | Single destination (protected) |
| POST | `/api/destinations` | Create `{ name, category, region, price, description }` (admin) |
| PUT | `/api/destinations/:id` | Update a destination (admin) |
| DELETE | `/api/destinations/:id` | Delete a destination (admin) |
| GET | `/api/packages` | List travel packages with booking state (protected) |
| GET | `/api/packages/:id` | Get single travel package (protected) |
| POST | `/api/packages` | Create travel package (admin) |
| PUT | `/api/packages/:id` | Update travel package (admin) |
| DELETE | `/api/packages/:id` | Delete travel package (admin) |
| PUT | `/api/packages/:id/itinerary` | Upload itinerary PDF (admin) |
| DELETE | `/api/packages/:id/itinerary` | Remove itinerary PDF (admin) |
| GET | `/api/packages/:id/itinerary` | Download itinerary PDF (booked user or admin) |
| POST | `/api/packages/:id/book` | Book a travel package (user) |
| DELETE | `/api/packages/:id/book` | Cancel a package booking (user) |
| GET | `/api/packages/:id/bookings` | List users who booked a package (admin) |

Categories: Adventure, Cultural, Nature, Wildlife, Honeymoon.

All users, destinations, packages, and bookings are persisted in PostgreSQL. Import `postman/Nepal_Explorer.postman_collection.json` in Postman to test all endpoints.

## Helper scripts

- `npm run show-users` prints all users.
- `npm run reset-users` drops the `users` table (it is recreated on next start).
