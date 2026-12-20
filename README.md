
# TaskFlow - Full Stack Task Management System

## Introduction

TaskFlow is a full-stack task management application developed
using React, Node.js, Express.js, MongoDB and JWT authentication.

Users can register, log in, create tasks, update task information,
mark tasks as completed and delete tasks.

## Technologies Used

- React
- Vite
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token
- bcryptjs
- Axios
- React Router

## Project Structure

- frontend/: React user interface
- backend/: Express REST API
- backend/models/: MongoDB database models
- backend/controllers/: Application logic
- backend/routes/: API endpoints
- backend/middleware/: JWT authentication

## Prerequisites

- Node.js and npm
- MongoDB Community Server
- Visual Studio Code
- Git

## Backend Installation

1. Open the backend directory.
2. Run npm install.
3. Create a .env file.
4. Configure MongoDB and JWT_SECRET.
5. Run npm run dev.

## Environment Variables

PORT=5000

MONGO_URI=mongodb://127.0.0.1:27017/todo_database

JWT_SECRET=your_random_secret

CLIENT_URL=http://localhost:5173

## Frontend Installation

1. Open the frontend directory.
2. Run npm install.
3. Run npm run dev.
4. Open http://localhost:5173.

## Database Initialization

Start the MongoDB service.

MongoDB automatically creates the todo_database database
and the users and tasks collections when data is first inserted.

## Authentication

The backend uses JSON Web Tokens to authenticate users.

Passwords are hashed using bcryptjs before database storage.

Protected API endpoints require a Bearer token.

## CRUD Operations

- Create: POST /api/tasks
- Read: GET /api/tasks
- Update: PUT /api/tasks/:id
- Delete: DELETE /api/tasks/:id

## Application URLs

Frontend: http://localhost:5173

Backend: http://localhost:5000

## GitHub Repository

Add your public GitHub repository URL here.
