# LIFE OS 2027

A premium, multi-user MERN productivity SaaS inspired by the **Focus 2027 Planner** aesthetic: deep obsidian dark surfaces, electric neon lime green accents, 10 switchable atmospheric sky moods, and private user workspaces synced across devices.

## Tech Stack
- **Frontend**: React 18, Vite, Tailwind CSS, React Router, Axios, Recharts, `@dnd-kit/core`, Lucide Icons
- **Backend**: Node.js, Express.js (MVC), MongoDB, Mongoose, JWT (HTTP-only secure cookies), `bcryptjs`, Zod validation, Helmet, CORS

## Core Modules
1. **Today**: Sunrise progress banner, daily habit tracker with streaks, Top 3 priority tasks (+ *Pull from goals*), water/sleep/training/reading trackers, evening mood check-in, and upcoming dates.
2. **Week**: Interactive drag-and-drop weekly time-blocking calendar (`Work`, `Health`, `Personal`, `Meeting`), category breakdown bar, Recharts daily stacked stats, Undo last move, and Copy last week.
3. **Vision**: Poster-art goals with procedural SVG artwork & milestones, manifesting words selector, animated savings jars, travel bucket list, vision board, and sealed future letter to Dec 31, 2027.
4. **Year**: 12-month horizon grid (up to 3 plans/month), quarterly roadmap, important dates + 2027 holidays & long weekends preset, monthly check-in review sliders, Life Check radar chart, and 27 Things joy list.
5. **User System**: Registration, login/logout with HTTP-only JWT cookies, strict `userId` ownership enforcement on every query/mutation, 10 sky themes, Sample 2027 Year toggle, and JSON backup export.

## Quick Start

### 1. Configure Environment
Copy `server/.env.example` to `server/.env` and set your MongoDB URI (local MongoDB or MongoDB Atlas):
```env
PORT=5000
NODE_ENV=development
CLIENT_URL=http://localhost:5173
MONGODB_URI=mongodb://127.0.0.1:27017/life_os_2027
USE_MEMORY_DB_FALLBACK=true
JWT_SECRET=replace_with_a_long_random_secret
```
> When `USE_MEMORY_DB_FALLBACK=true` in development, if no MongoDB instance is reachable at `MONGODB_URI`, the server automatically starts a local `MongoMemoryServer` so you can explore the full stack immediately. Set a real `MONGODB_URI` for persistent storage across restarts.

### 2. Install Dependencies
```bash
npm run install:all
```

### 3. Run in Development
Start the API and Vite frontend in two terminals:
```bash
npm run dev:server
npm run dev:client
```
Open http://localhost:5173.

### 4. Production Build
```bash
npm run build
```
