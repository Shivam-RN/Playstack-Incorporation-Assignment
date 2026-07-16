# 🏆 Tournament Registration & Leaderboard System

A RESTful backend application built with **Node.js**, **Express.js**, and **MongoDB (Mongoose)** that allows players to register, join tournaments, submit scores, and view tournament leaderboards.

This project was developed as part of a **Node.js Internship Assignment**.

---

# 🚀 Features

- Create Players
- Create Tournaments
- Register Players for Tournaments
- Submit & Update Player Scores
- Tournament Leaderboard
- Player Rank
- Input Validation
- Centralized Error Handling
- MongoDB Atlas Integration

---

# 🛠️ Tech Stack

- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- Express Validator
- Dotenv
- Nodemon

---

# 📁 Project Structure

```
tournament-leaderboard-api/
│
├── src/
│   ├── config/
│   │   └── db.js
│   │
│   ├── controllers/
│   │   ├── player.controller.js
│   │   ├── tournament.controller.js
│   │   └── leaderboard.controller.js
│   │
│   ├── middlewares/
│   │   ├── errorHandler.js
│   │   └── validateRequest.js
│   │
│   ├── models/
│   │   ├── Player.model.js
│   │   ├── Tournament.model.js
│   │   ├── Registration.model.js
│   │   └── Score.model.js
│   │
│   ├── routes/
│   │   ├── player.routes.js
│   │   ├── tournament.routes.js
│   │   ├── leaderboard.routes.js
│   │   └── index.js
│   │
│   ├── utils/
│   │   ├── ApiError.js
│   │   └── ApiResponse.js
│   │
│   ├── app.js
│   └── server.js
│
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

---

# ⚙️ Installation

### Clone Repository

```bash
git clone https://github.com/Shivam-RN/Playstack-Incorporation-Assignment
cd tournament-leaderboard-api
```

### Install Dependencies

```bash
npm install
```

### Configure Environment Variables

Create a `.env` file.

```env
PORT=3000
MONGO_URI=your_mongodb_connection_string
```

---

# ▶️ Run the Project

Development

```bash
npm run dev
```

Production

```bash
npm start
```

Server

```
http://localhost:3000
```

Health Check

```
GET /health
```

---

# 🗄 Database Schema

## Player

| Field | Type | Validation |
|-------|------|------------|
| name | String | Required |
| email | String | Required, Unique |
| country | String | Required |

---

## Tournament

| Field | Type | Validation |
|-------|------|------------|
| name | String | Required |
| maxPlayers | Number | Required, Minimum 1 |
| createdAt | Date | Auto Generated |

---

## Registration

| Field | Type |
|-------|------|
| tournamentId | ObjectId |
| playerId | ObjectId |
| registeredAt | Date |

**Compound Unique Index**

```
tournamentId + playerId
```

Prevents duplicate player registrations.

---

## Score

| Field | Type |
|-------|------|
| tournamentId | ObjectId |
| playerId | ObjectId |
| score | Number |
| updatedAt | Date |

**Compound Unique Index**

```
tournamentId + playerId
```

Allows score updates instead of creating duplicate records.

---

# 📌 API Endpoints

## Health Check

```
GET /health
```

---

## Create Player

```
POST /api/players
```

```json
{
  "name": "Shivam Rana",
  "email": "shivam@gmail.com",
  "country": "India"
}
```

---

## Create Tournament

```
POST /api/tournaments
```

```json
{
  "name": "Winter Championship",
  "maxPlayers": 10
}
```

---

## Register Player

```
POST /api/tournaments/:id/register
```

```json
{
  "playerId": "PLAYER_ID"
}
```

---

## Submit Score

```
POST /api/tournaments/:id/score
```

```json
{
  "playerId": "PLAYER_ID",
  "score": 95
}
```

Submitting a score again updates the existing score.

---

## Get Leaderboard

```
GET /api/tournaments/:id/leaderboard
```

Returns all players ranked by score in descending order.

Players with the same score share the same rank.

---

## Get Player Rank

```
GET /api/tournaments/:id/player/:playerId
```

Returns:

- Player Details
- Score
- Rank

---

# ✅ Validation

The application validates:

- Required fields
- Email format
- Unique email
- Tournament existence
- Player existence
- Tournament capacity
- Duplicate registration
- Registered player before score submission
- Score must be greater than or equal to 0

---

# ⚠️ Error Handling

Consistent JSON responses.

Example

```json
{
    "success": false,
    "message": "Tournament not found"
}
```

Handled Errors

- Invalid request data
- Player not found
- Tournament not found
- Tournament full
- Duplicate registration
- Player not registered
- Invalid score
- Duplicate email

---

# 👨‍💻 Author

**Shivam Rana**

Node.js • Express.js • MongoDB • REST API
