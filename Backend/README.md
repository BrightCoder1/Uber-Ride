# Smart Tracking Backend

## Overview

Smart Tracking Backend is a Node.js + Express application that manages two user types:
- regular `users`
- `captains`

It supports the following flows:
- Registration and login
- Profile retrieval
- Logout
- JWT authentication and token blacklist for users

## Project Structure

```text
Backend/
  app.js
  server.js
  db/
    db.js
  controllers/
    captain.controller.js
    user.controller.js
  middlewares/
    auth.middleware.js
    captain.middleware.js
  models/
    blacklist.model.js
    captain.model.js
    user.model.js
  routes/
    captain.routes.js
    user.routes.js
  services/
    captain.services.js
    user.service.js
  README.md
```

## Setup

1. Install dependencies:

```bash
npm install
```

2. Create a `.env` file in the `Backend` folder with the following values:

```text
PORT=3000
URL=<your-mongodb-connection-string>
JWT_SECRET=<your-jwt-secret>
```

> Keep your `.env` file secret. Do not commit real credentials or private data to source control.

3. Start the server:

```bash
npm start
```

4. Open the app in your browser or test using an API client:

```text
http://localhost:3000
```

## Dependencies

Important packages used by this app:
- `express` — HTTP server and routing
- `mongoose` — MongoDB object modeling
- `dotenv` — environment variable loader
- `jsonwebtoken` — JWT creation and verification
- `bcrypt` — password hashing
- `cookie-parser` — cookie parsing middleware
- `express-validator` — request validation
- `cors` — cross-origin resource sharing

## Route Groups

The API exposes these top-level route groups:
- `/users`
- `/captains`

Each route group has registration, login, and profile routes. Users additionally have logout.

---

## Users

### `POST /users/register`

Create a new user account.

Request Body:

```json
{
  "fullname": {
    "firstname": "John",
    "lastname": "Doe"
  },
  "email": "john@example.com",
  "password": "password123"
}
```

Validations:
- `fullname.firstname` is required and must be at least 3 characters.
- `email` is required and must be a valid email address.
- `password` is required and must be at least 6 characters.

Behavior:
- Checks if the email is already registered.
- Hashes the password before storing.
- Returns a JWT token and user data.

Success Response:

```json
{
  "message": "User registered successfully",
  "user": {
    "_id": "<user-id>",
    "fullname": {
      "firstname": "John",
      "lastname": "Doe"
    },
    "email": "john@example.com"
  },
  "token": "<jwt-token>"
}
```

Possible Error Responses:
- `400 Bad Request` with validation errors
- `400 Bad Request` if email is already registered

---

### `POST /users/login`

Authenticate a user and issue a JWT token.

Request Body:

```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

Validations:
- `email` must be a valid email address.
- `password` must be at least 6 characters.

Behavior:
- Finds the user by email and selects the hidden password field.
- Compares the provided password to the stored hashed password.
- Sets a `token` cookie on success.

Success Response:

```json
{
  "message": "User logged in successfully",
  "user": {
    "_id": "<user-id>",
    "fullname": {
      "firstname": "John",
      "lastname": "Doe"
    },
    "email": "john@example.com"
  },
  "token": "<jwt-token>"
}
```

Possible Error Responses:
- `400 Bad Request` if credentials are invalid
- `400 Bad Request` with validation errors

---

### `GET /users/profile`

Retrieve the authenticated user's profile.

Authentication:
- Accepts a JWT token via the `token` cookie
- Or via the `Authorization` header: `Bearer <token>`

Behavior:
- Verifies the token using `JWT_SECRET`.
- Loads the user from the database using the token payload.
- Returns `401 Unauthorized` for invalid or missing token.

Success Response:

```json
{
  "message": "User profile fetched successfully",
  "user": {
    "_id": "<user-id>",
    "fullname": {
      "firstname": "John",
      "lastname": "Doe"
    },
    "email": "john@example.com"
  }
}
```

Possible Error Responses:
- `401 Unauthorized` if the token is missing, invalid, or user no longer exists

---

### `POST /users/logout`

Invalidate the current user session.

Authentication:
- Requires a valid JWT token in the `token` cookie or `Authorization` header.

Behavior:
- Adds the token to the blacklist collection.
- Clears the cookie on the response.
- Prevents the same token from being reused for further requests.

Success Response:

```json
{
  "message": "User logged out successfully"
}
```

Possible Error Responses:
- `401 Unauthorized` if the token is invalid or missing

---

## Captains

### `POST /captains/register`

Create a new captain account.

Request Body:

```json
{
  "fullname": {
    "firstname": "Jane",
    "lastname": "Smith"
  },
  "email": "jane@example.com",
  "password": "password123",
  "vehicle": {
    "color": "white",
    "plate": "ABC123",
    "capacity": 4,
    "vehicleType": "car"
  }
}
```

Validations:
- `fullname.firstname` is required and must be at least 3 characters.
- `email` is required and must be a valid email address.
- `password` is required and must be at least 6 characters.
- `vehicle.color` is required and must be at least 3 characters.
- `vehicle.plate` is required and must be at least 3 characters.
- `vehicle.capacity` is required and must be an integer of at least 1.
- `vehicle.vehicleType` is required and must be one of: `car`, `bike`, `auto`.

Behavior:
- Checks if the email is already registered.
- Hashes the password before storing.
- Saves captain profile with vehicle details.
- Returns a JWT token and captain data.

Success Response:

```json
{
  "message": "Captain registered successfully",
  "captain": {
    "_id": "<captain-id>",
    "fullname": {
      "firstname": "Jane",
      "lastname": "Smith"
    },
    "email": "jane@example.com",
    "vehicle": {
      "color": "white",
      "plate": "ABC123",
      "capacity": 4,
      "vehicleType": "car"
    }
  },
  "token": "<jwt-token>"
}
```

Possible Error Responses:
- `400 Bad Request` if validation fails
- `400 Bad Request` if email is already registered

---

### `POST /captains/login`

Authenticate a captain and issue a JWT token.

Request Body:

```json
{
  "email": "jane@example.com",
  "password": "password123"
}
```

Validations:
- `email` must be a valid email address.
- `password` must be at least 6 characters.

Behavior:
- Finds the captain by email and selects the hidden password.
- Compares the provided password with the stored hash.
- Issues a JWT token and sets the `token` cookie.

Success Response:

```json
{
  "message": "Captain logged in successfully",
  "captain": {
    "_id": "<captain-id>",
    "fullname": {
      "firstname": "Jane",
      "lastname": "Smith"
    },
    "email": "jane@example.com"
  },
  "token": "<jwt-token>"
}
```

Possible Error Responses:
- `400 Bad Request` if credentials are invalid
- `400 Bad Request` with validation errors

---

### `GET /captains/profile`

Retrieve the authenticated captain's profile.

Authentication:
- Accepts a valid JWT token in the `token` cookie
- Or `Authorization: Bearer <token>` header

Behavior:
- Verifies the token with `JWT_SECRET`.
- Loads the captain from the database.
- Returns captain profile details and vehicle information.

Success Response:

```json
{
  "message": "Captain profile fetched successfully",
  "captain": {
    "_id": "<captain-id>",
    "fullname": {
      "firstname": "Jane",
      "lastname": "Smith"
    },
    "email": "jane@example.com",
    "vehicle": {
      "color": "white",
      "plate": "ABC123",
      "capacity": 4,
      "vehicleType": "car"
    }
  }
}
```

Possible Error Responses:
- `401 Unauthorized` if the token is missing or invalid

---

## Authentication Details

### JWT tokens

- Users receive tokens valid for `1d`.
- Captains receive tokens valid for `7d`.
- Tokens are signed using `process.env.JWT_SECRET`.

### Token delivery

- On login, the app sends the token in the JSON response.
- The same token is also stored in a `token` cookie.
- For protected routes, the app checks both cookie and `Authorization` header.

### Token blacklist (users only)

- The `/users/logout` route stores the token in `blacklist.model.js`.
- Tokens in the blacklist are rejected when calling protected routes.

---

## Model Summary

### User model

Fields:
- `fullname.firstname` (required, min 3)
- `fullname.lastname`
- `email` (required, unique)
- `password` (required, hidden in queries)
- `socketId`

### Captain model

Fields:
- `fullname.firstname` (required, min 3)
- `fullname.lastname`
- `email` (required, unique)
- `password` (required, hidden in queries)
- `socketId`
- `status` (`active` or `inactive`, default `inactive`)
- `vehicle.color` (required)
- `vehicle.plate` (required)
- `vehicle.capacity` (required, min 1)
- `vehicle.vehicleType` (required, `car|bike|auto`)
- `location.lat`
- `location.lng`

---

## Environment Variables

Required:
- `PORT` — application port (default `3000` if missing)
- `URL` — MongoDB connection string
- `JWT_SECRET` — secret key for signing JWTs

Example `.env`:

```text
PORT=3000
URL=mongodb+srv://<username>:<password>@cluster0.example.mongodb.net/smart-tracking
JWT_SECRET=replace-with-a-strong-secret
```

---

## Testing the API

Use tools such as Postman or Insomnia.

1. Register a user or captain.
2. Login to receive `token`.
3. Use `GET /users/profile` or `GET /captains/profile` with:
   - cookie: `token` or
   - header: `Authorization: Bearer <token>`
4. Call `/users/logout` to blacklist the token.

---

## Notes

- Do not store actual private data in this file.
- Use placeholders for secrets and sensitive values.
- The backend does not currently provide a captain logout endpoint.
- If a requested route is not defined, Express returns a standard 404 response.
