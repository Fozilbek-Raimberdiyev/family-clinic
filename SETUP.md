# Setup Guide

## Prerequisites

- Node.js 18+ installed
- PostgreSQL 14+ installed and running
- npm or yarn package manager

## Step 1: Install Dependencies

From the root directory, run:

```bash
npm install
```

This will install dependencies for both the frontend and backend applications.

## Step 2: Database Setup

1. Create a PostgreSQL database:

```sql
CREATE DATABASE clinic_db;
```

2. Configure environment variables:

Copy the example environment file:

```bash
cd apps/server
cp .env.example .env
```

Edit `apps/server/.env` and update the database connection details:

```env
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=your_password
DB_DATABASE=clinic_db
PORT=3000
NODE_ENV=development
CORS_ORIGIN=http://localhost:5173
```

## Step 3: Run Database Migrations

The application uses TypeORM with `synchronize: true` in development mode, which will automatically create tables. For production, you should use migrations.

In development, tables will be created automatically when you start the server.

## Step 4: Start the Application

### Option 1: Start Both Applications Together

From the root directory:

```bash
npm run dev
```

This will start both the backend (port 3000) and frontend (port 5173) simultaneously.

### Option 2: Start Applications Separately

**Backend:**
```bash
npm run dev:server
```

**Frontend:**
```bash
npm run dev:client
```

## Step 5: Access the Application

- Frontend: http://localhost:5173
- Backend API: http://localhost:3000/api
- Health Check: http://localhost:3000/api/health

## Project Structure

```
clinic-monorepo/
├── apps/
│   ├── client/              # Vue.js frontend
│   │   ├── src/
│   │   │   ├── api/         # API client
│   │   │   ├── components/  # Vue components
│   │   │   ├── router/      # Vue Router
│   │   │   ├── stores/      # Pinia stores
│   │   │   └── views/       # Page views
│   │   └── package.json
│   └── server/              # NestJS backend
│       ├── src/
│       │   ├── family/      # Family module
│       │   ├── user/        # User module
│       │   ├── config/      # Configuration
│       │   └── main.ts
│       └── package.json
└── package.json             # Root workspace config
```

## Features

### Family Management
- Create, read, update, and delete family profiles
- View family members
- Manage family contact information

### User Management
- Create, read, update, and delete user profiles
- Link users to families
- Track medical history, allergies, and medications
- Manage relationship types (head, spouse, child, etc.)

## API Endpoints

### Families
- `GET /api/families` - Get all families
- `GET /api/families/:id` - Get family by ID
- `POST /api/families` - Create family
- `PATCH /api/families/:id` - Update family
- `DELETE /api/families/:id` - Delete family

### Users
- `GET /api/users` - Get all users (optional: ?familyId=xxx)
- `GET /api/users/:id` - Get user by ID
- `POST /api/users` - Create user
- `PATCH /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user

## Troubleshooting

### Database Connection Issues
- Ensure PostgreSQL is running
- Verify database credentials in `.env`
- Check that the database exists

### Port Already in Use
- Change the port in `.env` for backend
- Change the port in `vite.config.ts` for frontend

### CORS Issues
- Ensure `CORS_ORIGIN` in `.env` matches your frontend URL

## Production Build

To build for production:

```bash
npm run build
```

This will create production builds in:
- `apps/server/dist/` - Backend build
- `apps/client/dist/` - Frontend build

