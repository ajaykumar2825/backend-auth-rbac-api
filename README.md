# Primetrade.ai Backend Intern Assignment

## Tech Stack
- **Backend**: Node.js, Express, Prisma ORM, PostgreSQL
- **Frontend**: React (Vite)
- **Auth**: JWT, bcrypt
- **Docs**: Swagger UI

## Quick Start

### 1. Clone and Install
```bash
git clone <repo-url>
cd project-root

# Backend
cd backend
cp .env.example .env   # edit .env with your DB URL and JWT secret
npm install
npx prisma migrate dev --name init   # creates tables
npx prisma generate
npm run dev

# Frontend (new terminal)
cd ../client
npm install
npm run dev