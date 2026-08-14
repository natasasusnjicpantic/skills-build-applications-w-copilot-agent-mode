# OctoFit Tracker API Documentation

## Base URL

- **Local Development:** `http://localhost:8000`
- **GitHub Codespaces:** `https://{CODESPACE_NAME}-8000.app.github.dev`

## Health Check

```
GET /api/health
```

Returns server status and base URL.

---

## Users API

### Get All Users
```
GET /api/users
```

### Get User by ID
```
GET /api/users/:id
```

### Create User
```
POST /api/users
Content-Type: application/json

{
  "username": "string (required, unique)",
  "email": "string (required, unique)",
  "passwordHash": "string (required)",
  "firstName": "string (optional)",
  "lastName": "string (optional)"
}
```

### Update User
```
PUT /api/users/:id
Content-Type: application/json

{
  "firstName": "string",
  "lastName": "string",
  "profilePicture": "string",
  "bio": "string",
  "teamId": "string"
}
```

### Delete User
```
DELETE /api/users/:id
```

---

## Teams API

### Get All Teams
```
GET /api/teams
```

### Get Team by ID
```
GET /api/teams/:id
```

### Create Team
```
POST /api/teams
Content-Type: application/json

{
  "name": "string (required, unique)",
  "description": "string (optional)",
  "leaderId": "string (required)"
}
```

### Update Team
```
PUT /api/teams/:id
Content-Type: application/json

{
  "name": "string",
  "description": "string",
  "logo": "string"
}
```

### Add Team Member
```
POST /api/teams/:id/members
Content-Type: application/json

{
  "memberId": "string (required)"
}
```

### Delete Team
```
DELETE /api/teams/:id
```

---

## Activities API

### Get All Activities
```
GET /api/activities
```

### Get Activities by User
```
GET /api/activities/user/:userId
```

### Get Activity by ID
```
GET /api/activities/:id
```

### Create Activity
```
POST /api/activities
Content-Type: application/json

{
  "userId": "string (required)",
  "type": "run|walk|bike|swim|gym|other (required)",
  "duration": "number (minutes, required)",
  "intensity": "low|moderate|high (required)",
  "date": "ISO 8601 date string (required)",
  "distance": "number (km, optional)",
  "caloriesBurned": "number (optional)",
  "notes": "string (optional)",
  "teamId": "string (optional)"
}
```

### Update Activity
```
PUT /api/activities/:id
Content-Type: application/json
```

### Delete Activity
```
DELETE /api/activities/:id
```

---

## Workouts API

### Get All Workouts
```
GET /api/workouts
```

### Get Workouts by User
```
GET /api/workouts/user/:userId
```

### Get Workout by ID
```
GET /api/workouts/:id
```

### Create Workout
```
POST /api/workouts
Content-Type: application/json

{
  "userId": "string (required)",
  "title": "string (required)",
  "description": "string (required)",
  "type": "cardio|strength|flexibility|mixed (required)",
  "duration": "number (minutes, required)",
  "difficulty": "beginner|intermediate|advanced (required)",
  "exercises": [
    {
      "name": "string (required)",
      "sets": "number (required)",
      "reps": "number (optional)",
      "duration": "number (optional)"
    }
  ]
}
```

### Update Workout
```
PUT /api/workouts/:id
Content-Type: application/json
```

### Delete Workout
```
DELETE /api/workouts/:id
```

---

## Leaderboard API

### Get Global Leaderboard
```
GET /api/leaderboard
```

Returns top 100 ranked users globally.

### Get Team Leaderboard
```
GET /api/leaderboard/team/:teamId
```

### Get User Leaderboard Entry
```
GET /api/leaderboard/user/:userId
```

### Create Leaderboard Entry
```
POST /api/leaderboard
Content-Type: application/json

{
  "userId": "string (required)"
}
```

### Update Leaderboard Entry
```
PUT /api/leaderboard/:id
Content-Type: application/json

{
  "totalActivities": "number",
  "totalDuration": "number",
  "totalDistance": "number",
  "totalCalories": "number",
  "rank": "number"
}
```

### Delete Leaderboard Entry
```
DELETE /api/leaderboard/:id
```

---

## Testing with cURL

### Example: Create a User
```bash
curl -X POST http://localhost:8000/api/users \
  -H "Content-Type: application/json" \
  -d '{
    "username": "johndoe",
    "email": "john@example.com",
    "passwordHash": "hashedpassword123"
  }'
```

### Example: Check Server Health
```bash
curl http://localhost:8000/api/health
```

### Example: Get All Teams
```bash
curl http://localhost:8000/api/teams
```
