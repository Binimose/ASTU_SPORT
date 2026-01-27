# ASTU Sport Student Union

Lightweight web application for managing matches, tournaments, teams, polls, injuries, and league standings for ASTU Sport Student Union.

## Features

- User authentication and role-based admin UI
- Match and event management
- Tournament and standings tracking
- Polls and voting
- Team and participant management
- Prisma ORM with migrations for the database

## Repo layout

- `server.js` - Root server entry (if used)
- `backends/` - Backend service (Express + Prisma)
  - `server.js` - Backend server entry
  - `prisma/` - Prisma schema and migrations
  - `controllers/`, `routes/`, `middleware/` - API code
- `frontend/` - Frontend (Vite + React)
  - `src/` - React source code
  - `public/` - Static assets

## Quickstart (Prerequisites)

- Node.js 18+ (or compatible)
- npm or yarn
- A PostgreSQL / MySQL database supported by Prisma (see `prisma/schema.prisma`)
- Optional: Vercel account for deployment

## Local setup

1. Clone the repo

```bash
git clone https://github.com/<your-org>/astu_sport_student_union.git
cd astu_sport_student_union
```

2. Install dependencies

- Root (if needed)

```bash
npm install
```

- Backend

```bash
cd backends
npm install
```

- Frontend

```bash
cd frontend
npm install
```

3. Environment variables

Create `.env` files for backend and frontend as needed. Common backend env keys (examples):

```
DATABASE_URL=postgresql://USER:PASSWORD@HOST:PORT/DATABASE
PORT=4000
JWT_SECRET=your_jwt_secret
CLOUDINARY_CLOUD_NAME=...
CLOUDINARY_API_KEY=...
CLOUDINARY_API_SECRET=...
```

Check `backends/config/db.js` and `backends/config/cloudinary.js` for other expected keys.

4. Database (Prisma)

- Generate the Prisma client and run migrations:

```bash
cd backends
npx prisma generate
npx prisma migrate deploy   # or `npx prisma migrate dev` for local development
```

5. Run services

- Backend

```bash
cd backends
npm run dev   # or `node server.js` depending on scripts
```

- Frontend

```bash
cd frontend
npm run dev
```

Open the frontend at the Vite dev server URL (usually `http://localhost:5173`) and backend at its configured port.

## Scripts

Check `package.json` files in the root, `backends/`, and `frontend/` for script details. Typical scripts:

- `npm run dev` — start dev server
- `npm start` — start production server
- `npm run build` — build frontend

## Deployment

This repository includes a `vercel.json` and is prepared to deploy the frontend (and possibly backend) to Vercel. Typical steps:

1. Push to GitHub
2. Connect the repo to Vercel
3. Configure environment variables in Vercel dashboard (same keys as local `.env`)
4. Deploy

If you deploy the backend separately, ensure `DATABASE_URL` and Cloudinary credentials are set and migrations run.

## Environment & Secrets checklist

- `DATABASE_URL` — Prisma connection string
- `JWT_SECRET` — API JWT secret
- Cloudinary keys (if using media uploads)
- Any OAuth or third-party API keys used in `backends/config`

## Contributing

- Create issues for bugs or feature requests
- Open PRs against `main` or a feature branch
- Keep changes focused and include tests where applicable

## Testing

Add and run tests according to the chosen test framework. There are no tests included by default.

## Troubleshooting

- If Prisma migrations fail, ensure the DB user has proper privileges and the `DATABASE_URL` is correct.
- Check console logs for server errors. The backend logs requests and errors to the terminal.

## License

Add a license file (e.g., `LICENSE`) and state the license here.

## Contact

Project maintained by the ASTU Sport Student Union development team.


---

If you'd like, I can expand any section (example `.env` files, specific npm scripts, or deployment walkthroughs).