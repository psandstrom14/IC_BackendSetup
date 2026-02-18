# Dino Camp Roster (Full-Stack)

A full-stack Dino Camp roster app with:

- `frontend/`: React + Vite UI for viewing and editing camper usernames
- `backend/`: Express API connected to PostgreSQL
- `db/`: SQL scripts for schema creation and seed data

The app supports persistent username edits. If a username is updated in the UI, it is saved to PostgreSQL and remains after refresh.

---

## Tech Stack

- Frontend: React, TypeScript, Vite, Tailwind, shadcn/ui
- Backend: Node.js, Express, `pg`, `dotenv`, `cors`
- Database: PostgreSQL

---

## Project Structure

```text
.
├── frontend/         # React app
├── backend/          # Express API server
│   ├── src/
│   │   ├── server.js
│   │   └── db.js
│   └── .env.example
└── db/
    ├── schema.sql    # Creates users table
    └── seed.sql      # Inserts 4 sample users
```

---

## Prerequisites

- Node.js 18+
- npm
- PostgreSQL installed and running locally
- `psql` available in your terminal PATH

### Quick checks

```bash
node -v
npm -v
psql --version
```

If `psql` is not recognized on Windows, add your PostgreSQL `bin` directory to PATH, for example:

`C:\Program Files\PostgreSQL\18\bin`

---

## 1) Install Dependencies

From the project root:

```bash
cd backend && npm install
cd ../frontend && npm install
```

---

## 2) Create and Seed the Database

From the project root:

```bash
psql -U postgres -c "CREATE DATABASE dinocamp;"
psql -U postgres -d dinocamp -f db/schema.sql
psql -U postgres -d dinocamp -f db/seed.sql
```

Expected output includes:

- `CREATE DATABASE`
- `CREATE TABLE`
- `INSERT 0 4`

---

## 3) Configure Environment Variables

Create `backend/.env` from `backend/.env.example` and set your real password.

```env
PORT=3001
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=your_actual_password
DB_NAME=dinocamp
```

Note: This backend uses `DB_*` variables (not `DATABASE_URL`).

---

## 4) Run the App (Two Terminals)

### Terminal A - Backend

```bash
cd backend
npm run dev
```

Backend runs on `http://localhost:3001`.

### Terminal B - Frontend

```bash
cd frontend
npm run dev
```

Frontend runs on the local Vite URL shown in terminal (commonly `http://localhost:5173`).

---

## API Endpoints

- `GET /health`  
  Returns API/DB health status.

- `GET /users`  
  Returns all campers/users.

- `PATCH /users/:id`  
  Updates a user's username.

### Example update request

```bash
curl -X PATCH http://localhost:3001/users/1 \
  -H "Content-Type: application/json" \
  -d "{\"username\":\"NewHandle\"}"
```

---

## Verification Checklist

Run these after setup:

1. `curl http://localhost:3001/health` returns `{"ok":true,"db":"connected"}`
2. `curl http://localhost:3001/users` returns 4 seeded users
3. Edit a username in the UI and refresh the page
4. Username remains changed after refresh

Optional DB verification:

```bash
psql -U postgres -d dinocamp -c "SELECT id, first_name, last_name, username, email FROM users ORDER BY id;"
```

---

## Troubleshooting (Common Time Savers)

### `npm ERR! enoent ... package.json`

You ran `npm` from the wrong folder.  
Use:

- `cd backend && npm run dev` for backend
- `cd frontend && npm run dev` for frontend

### `psql: command not found` (or not recognized)

- Ensure PostgreSQL client tools are installed
- Add PostgreSQL `bin` folder to PATH
- Open a brand-new terminal after updating PATH

### `password authentication failed for user "postgres"`

- Use the correct PostgreSQL password for the `postgres` user
- Confirm `.env` password matches your local Postgres credentials

### Changes in UI revert after refresh

- Confirm backend is running
- Confirm DB connection is healthy (`/health`)
- Confirm Save triggers `PATCH /users/:id` without errors

### Port already in use

- Change `PORT` in `backend/.env` (for backend)
- Restart server after changes

---

## Notes for Developers

- The backend includes a startup schema guard that ensures a `username` column exists for older local databases.
- The frontend defaults API calls to `http://localhost:3001`. You can override with `VITE_API_URL`.

---

## License

For school use and learning purposes.
