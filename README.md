# StudySync

A polished full-stack student productivity hub for tasks, subjects, notes, focus sessions, calendar planning, streaks, and learning analytics.

## Features

- Secure JWT authentication with bcrypt password hashing and protected, user-isolated APIs
- Task, subject, note, study-session, and calendar-event management
- Pomodoro focus timer that records completed focus sessions
- Dashboard with daily metrics, streaks, upcoming tasks, and weekly chart
- Analytics with productivity trend and subject distribution charts
- Responsive SaaS-style Tailwind interface with light/dark preference

## Stack

React + Vite, React Router, Axios, Tailwind CSS, Lucide, Recharts; Node.js, Express, MongoDB/Mongoose, JWT, bcrypt.

## Folder structure

```
studysync/
├── client/                 # Vite React interface
│   └── src/{components,context,layouts,pages,services}
├── server/
│   ├── config/ middleware/ models/ controllers/ routes/
│   ├── server.js
│   └── seed.js
├── .env.example
└── package.json
```

## Local installation

1. Install [Node.js 20+](https://nodejs.org/) and start MongoDB locally, or create a MongoDB Atlas database.
2. Copy `.env.example` to `server/.env` and set `MONGODB_URI`, a strong `JWT_SECRET`, and `CLIENT_URL`.
3. Copy `client/.env.example` to `client/.env`; use the API URL appropriate to your environment.
4. Run:

```bash
npm install
npm run install:all
npm run dev
```

Open `http://localhost:5173`. Seed a realistic demo account with `npm run seed`, then sign in using `demo@studysync.dev` / `password123`.

## Environment variables

| Variable | Service | Purpose |
| --- | --- | --- |
| `MONGODB_URI` | API | MongoDB connection string |
| `JWT_SECRET` | API | Long random signing secret |
| `CLIENT_URL` | API | Comma-separated allowed frontend origins |
| `PORT` | API | API port, defaults to 5000 |
| `VITE_API_URL` | Client | Public API URL ending in `/api` |

## API overview

`/api/auth`, `/api/users/me`, `/api/tasks`, `/api/subjects`, `/api/study-sessions`, `/api/notes`, `/api/events`, and `/api/analytics`. All resources besides auth require `Authorization: Bearer <token>` and are filtered by their owning user.

## Deployment

Deploy `client` to Vercel using `npm run build` and set `VITE_API_URL=https://your-render-api.onrender.com/api`. Deploy `server` to Render with build command `npm install`, start command `npm start`, and the API variables above. Set `CLIENT_URL` to the final Vercel URL and add the Atlas connection string for `MONGODB_URI`.

## GitHub

```bash
git init
git add .
git commit -m "Build StudySync productivity hub"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/studysync.git
git push -u origin main
```

Never commit `.env` files. For interviews, start with `server/middleware/auth.js`, `server/controllers/crudController.js`, `client/src/context/AuthContext.jsx`, and `client/src/pages/Dashboard.jsx`.

## Future improvements

Email-provider-backed password reset tokens, file uploads for avatars, recurring tasks, push notifications, and automated test coverage.
