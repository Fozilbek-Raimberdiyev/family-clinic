# Family Polyclinic Monorepo

A full-stack monorepo application for managing family user profiles in polyclinics.

## Tech Stack

### Frontend
- Vue.js 3
- Ant Design Vue
- Tailwind CSS
- Vite

### Backend
- NestJS
- PostgreSQL
- TypeORM

## Project Structure

```
clinic-monorepo/
├── apps/
│   ├── client/          # Vue.js frontend
│   └── server/          # NestJS backend
└── packages/            # Shared packages (if needed)
```

## Getting Started

See [SETUP.md](./SETUP.md) for detailed setup instructions.

### Quick Start

1. Install dependencies:
```bash
npm install
```

2. Set up PostgreSQL database and configure `.env` file in `apps/server/`

3. Start development servers:
```bash
npm run dev
```

## Available Scripts

- `npm run dev` - Start both frontend and backend in development mode
- `npm run build` - Build both applications for production
- `npm run dev:client` - Start frontend only
- `npm run dev:server` - Start backend only

## API Documentation

The API will be available at `http://localhost:3000/api`

## Frontend

The frontend will be available at `http://localhost:5173`

