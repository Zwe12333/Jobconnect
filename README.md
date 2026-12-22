# JobConnect

JobConnect is a full-stack job-matching platform built with React, Node.js, Express and MongoDB.

## Features

- Job seeker and employer registration/login
- JWT-based authentication with hashed passwords
- Browse and search job listings
- Employers can create, edit and delete their own listings
- Job seekers can apply to jobs and view their applications
- Employers can review applications for their listings
- Responsive interface for mobile and desktop

## Tech stack

- Frontend: React, Vite, React Router
- Backend: Node.js, Express
- Database: MongoDB with Mongoose
- Authentication: JSON Web Tokens and bcryptjs

## Requirements

Install Node.js (LTS) and have access to a MongoDB database (local MongoDB or MongoDB Atlas).

## Run locally

1. Clone or download this repository.
2. Install dependencies:

   ```bash
   npm install
   npm run install:all
   ```

3. Create `server/.env` using `server/.env.example` as a guide.
4. Set `MONGODB_URI` to your MongoDB connection string and choose a long random `JWT_SECRET`.
5. Start both apps:

   ```bash
   npm run dev
   ```

6. Open the Vite URL shown in the terminal (normally `http://localhost:5173`).

The frontend expects the API at `http://localhost:5000/api` by default. Set `VITE_API_URL` in `client/.env` if your API uses another address.

## Demo accounts

There are no built-in demo accounts. Register one account with the **Job Seeker** role and another with the **Employer** role.

## API overview

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| POST | `/api/auth/register` | Public | Create an account |
| POST | `/api/auth/login` | Public | Sign in |
| GET | `/api/auth/me` | Signed in | Current user |
| GET | `/api/jobs` | Public | List/search jobs |
| GET | `/api/jobs/:id` | Public | Job details |
| POST | `/api/jobs` | Employer | Create a job |
| PUT | `/api/jobs/:id` | Owner employer | Update a job |
| DELETE | `/api/jobs/:id` | Owner employer | Delete a job |
| POST | `/api/jobs/:id/apply` | Job seeker | Apply for a job |
| GET | `/api/applications/mine` | Job seeker | My applications |
| GET | `/api/applications/received` | Employer | Applications received |
| PATCH | `/api/applications/:id/status` | Listing owner | Update application status |

## Important before deployment

This is a portfolio-ready starter MVP, not a production-audited recruitment system. Before using it with real applicants, add email verification, password reset, rate limiting, audit logging, stronger abuse prevention, privacy/retention controls, and a proper deployment secret manager. Never commit `.env` files or real applicant data.

## Suggested GitHub description

A responsive full-stack job-matching platform with role-based authentication, job listings, applications and employer dashboards, built using React, Express, Node.js and MongoDB.
