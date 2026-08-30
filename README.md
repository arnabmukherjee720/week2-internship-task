# Week 2 Internship — Backend Development (MERN)

Implements the supplied Week 2 requirements: Node.js/NPM, Express routing, MongoDB/Mongoose, REST APIs, bcrypt password hashing, JWT authentication, To-Do CRUD, and a Notes App Backend CRUD mini project.

## Setup
1. Install Node.js and MongoDB (local or Atlas).
2. Open this folder in VS Code.
3. Run `npm install`.
4. Copy `.env.example` to `.env`.
5. Set `MONGO_URI` and a strong `JWT_SECRET`.
6. Run `npm run dev`.

Server: `http://localhost:5000`

## Auth
POST `/api/auth/register`
```json
{"name":"Arnab","email":"arnab@example.com","password":"123456"}
```
POST `/api/auth/login`
```json
{"email":"arnab@example.com","password":"123456"}
```
Use the returned token as `Authorization: Bearer YOUR_TOKEN`.

## To-Do
GET `/api/todos`
POST `/api/todos` with `{"title":"Complete Week 2 assignment"}`
PUT `/api/todos/:id` with `{"completed":true}`
DELETE `/api/todos/:id`

## Notes
GET `/api/notes`
POST `/api/notes` with `{"title":"Internship Notes","content":"Learn Express, MongoDB and JWT."}`
PUT `/api/notes/:id`
DELETE `/api/notes/:id`

Test all endpoints with Postman.