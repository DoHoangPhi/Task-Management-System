# Task Management System - Full Stack

A production-ready task management application with Node.js/Express backend and React frontend.

## Project Structure

```
task-management-system/
├── backend/
│   ├── src/
│   ├── prisma/
│   ├── package.json
│   ├── tsconfig.json
│   ├── nodemon.json
│   └── README.md
│
└── frontend/
    ├── src/
    ├── public/
    ├── index.html
    ├── package.json
    ├── tsconfig.json
    ├── vite.config.ts
    └── README.md
```

## Backend Setup

1. Navigate to backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Setup environment:
   ```bash
   cp .env.example .env
   # Edit .env with your database URL and JWT secrets
   ```

4. Initialize database:
   ```bash
   npx prisma migrate dev --name init
   ```

5. Start development server:
   ```bash
   npm run dev
   ```
   Or for faster reloads:
   ```bash
   npm run dev:fast
   ```

The backend API runs on `http://localhost:4000`

## Frontend Setup

1. Navigate to frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start development server:
   ```bash
   npm run dev
   ```

The frontend runs on `http://localhost:3000`

## Features

### Backend
- ✅ User authentication with JWT (access + refresh tokens)
- ✅ User profile management
- ✅ Project CRUD operations
- ✅ Task CRUD operations with status management
- ✅ Task pagination and filtering
- ✅ PostgreSQL database with Prisma ORM
- ✅ TypeScript with strict type checking
- ✅ MVC architecture
- ✅ Centralized error handling
- ✅ Express middleware for authentication

### Frontend
- ✅ React with TypeScript
- ✅ Vite build tool for fast development
- ✅ React Router for navigation
- ✅ Axios for API calls
- ✅ Context API for state management
- ✅ Login/Register pages
- ✅ Project management
- ✅ Task management with status filtering
- ✅ Responsive UI
- ✅ Custom hooks for authentication

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### User
- `GET /api/users/me` - Get current user profile
- `PUT /api/users/me` - Update user profile

### Projects
- `GET /api/projects` - Get all user projects
- `POST /api/projects` - Create new project
- `GET /api/projects/:id` - Get project by ID
- `PUT /api/projects/:id` - Update project
- `DELETE /api/projects/:id` - Delete project

### Tasks
- `GET /api/tasks/project/:projectId` - Get tasks by project (with pagination & filtering)
- `POST /api/tasks` - Create task
- `GET /api/tasks/:id` - Get task by ID
- `PUT /api/tasks/:id` - Update task
- `PATCH /api/tasks/:id/status` - Update task status
- `DELETE /api/tasks/:id` - Delete task

## Technologies

### Backend
- Node.js
- Express
- TypeScript
- PostgreSQL
- Prisma ORM
- JWT
- bcrypt

### Frontend
- React 18
- TypeScript
- Vite
- React Router v6
- Axios
- CSS3

## Environment Variables

### Backend (.env)
```
PORT=4000
ACCESS_TOKEN_SECRET=your_secret
REFRESH_TOKEN_SECRET=your_refresh_secret
ACCESS_TOKEN_EXPIRES_IN=15m
REFRESH_TOKEN_EXPIRES_IN=7d
DATABASE_URL=postgresql://user:password@localhost:5432/taskdb?schema=public
```

### Frontend
Frontend automatically proxies API calls to `http://localhost:4000` (see vite.config.ts)

## Development Commands

### Backend
- `npm run dev` - Start with nodemon
- `npm run dev:fast` - Start with ts-node-dev
- `npm run build` - Compile TypeScript
- `npm start` - Run compiled code
- `npx prisma migrate dev` - Run migrations
- `npx prisma studio` - Open Prisma Studio

### Frontend
- `npm run dev` - Start dev server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## Authentication Flow

1. User registers or logs in
2. Backend returns accessToken + refreshToken
3. Frontend stores tokens in localStorage
4. Axios interceptor adds Authorization header to all requests
5. Protected routes check for valid token
6. On token expiry, use refreshToken to get new accessToken

## Database Schema

```
User
├── id (UUID)
├── email (unique)
├── password (hashed)
├── name (optional)
├── projects (relation)
└── timestamps

Project
├── id (UUID)
├── title
├── description (optional)
├── userId (foreign key)
├── tasks (relation)
└── timestamps

Task
├── id (UUID)
├── title
├── description (optional)
├── status (TODO, IN_PROGRESS, DONE)
├── projectId (foreign key)
└── timestamps
```

## Next Steps

1. Add tests (Jest, React Testing Library)
2. Add input validation (express-validator)
3. Add logging (Winston, Morgan)
4. Add email verification
5. Add password reset functionality
6. Add refresh token rotation
7. Add WebSocket for real-time updates
8. Deploy to production (AWS, Heroku, Vercel)

## License

MIT
