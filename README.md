# CodeArena - Real-time Coding Competition Platform

This repository contains a full-stack React + Node.js application with Dockerized services:

- backend: Node.js/Express API with JWT auth, MongoDB (Mongoose), Socket.io, Swagger
- frontend: React (Vite) SPA with Monaco editor and real-time features
- sandbox: Isolated execution microservice (stubbed to be extended) for Python/JS
- MongoDB: Database

## Quick Start (Docker)

1. Copy env example and adjust values
```
cp .env.example .env
```

2. Build and start all services
```
docker compose up --build
```

3. Access services
- API: http://localhost:4000/api
- Swagger: http://localhost:4000/docs
- Frontend: http://localhost:5173
- Socket.io: ws://localhost:4000

## Services

- backend (`backend/`):
  - Express REST API, JWT auth, Mongoose models
  - Socket.io for rooms, leaderboard, and chat
  - Swagger/OpenAPI at `/docs`
- frontend (`frontend/`):
  - React + Vite, routing, auth pages, lobby, room, editor (Monaco planned)
- sandbox (`sandbox/`):
  - Node service to execute code with time/memory limits (to be extended)

## CI/CD

- GitHub Actions workflow at `.github/workflows/ci.yml`
- Designed to run on a self-hosted runner labeled `self-hosted`
- On push to `main`: install, lint, test, build, and build Docker images

## Environment

See `.env.example` for all variables. Important ones:
- `MONGO_URI=mongodb://mongo:27017/codearena`
- `JWT_SECRET=change_me`
- `PORT=4000`

## Development

- Backend dev: map port 4000 and auto-reload with `nodemon` in dev container
- Frontend dev: Vite dev server on port 5173

## TODO

- Implement sandbox secure Docker execution (5s timeout, 128MB)
- Seed 10+ algorithmic challenges with tests
- Add unit/integration tests to reach 60%+ coverage
- Kubernetes manifests (optional bonus)

## CI/CD Trigger

This line is added to trigger the Docker Publish workflow via a commit to main.
