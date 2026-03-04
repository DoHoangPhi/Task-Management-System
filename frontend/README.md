# Task Management Frontend

React + TypeScript frontend for the Task Management System.

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start development server:
   ```bash
   npm run dev
   ```

3. Build for production:
   ```bash
   npm run build
   ```

## Environment

The frontend connects to the backend at `http://localhost:4000`.

## Features

- User authentication (login/register)
- Create and manage projects
- Create and manage tasks within projects
- Update task status (To Do, In Progress, Done)
- Filter tasks by status
- Responsive UI with Vite + React + TypeScript

## Project Structure

```
frontend/
├── src/
│   ├── components/       # React components (Login, Register, ProjectList, etc.)
│   ├── pages/            # Page components (Dashboard)
│   ├── services/         # API service with Axios
│   ├── context/          # React Context for state management
│   ├── hooks/            # Custom hooks (useAuth)
│   ├── types/            # TypeScript type definitions
│   ├── styles/           # Global CSS
│   ├── App.tsx           # Main app component with routing
│   └── main.tsx          # Entry point
├── index.html            # HTML template
├── package.json          # Dependencies
├── tsconfig.json         # TypeScript config
└── vite.config.ts        # Vite configuration
```
