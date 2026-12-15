# RIM-Universe-API

REST API for Rick and Morty characters, built with **Express 5** and **TypeScript**.
Data is kept in memory and resets to the initial set on every restart.

## Requirements

- **Node.js 24.x**

```bash
nvm install
nvm use
```

## Installation

```bash
npm install
```

## Running

Development mode

```bash
npm run dev
```

Production mode

```bash
npm start
```

The server listens on `http://localhost:3000` by default. Set the `PORT`
environment variable to change the port.

## Formatting

Code is formatted with [Prettier](https://prettier.io) (config in `.prettierrc`).

```bash
npm run format        # format all files
npm run format:check  # check formatting without writing
```

## Project structure

```
src/
├── server.ts       # Entry point: starts the HTTP server
├── app.ts          # Creates the Express app, connects middleware and routes
├── routes/         # Maps URLs and HTTP methods to controllers
├── controllers/    # Reads the request, calls a service, sends the response
├── services/       # Business logic: CRUD, filtering, statistics
├── middleware/     # Request logger, 404 handler, error handler
├── lib/            # HttpError class and request body validation
└── data/           # Character types and in-memory data
```

## API

### Endpoints

| Method   | Path                | Description                            | Success          |
| -------- | ------------------- | -------------------------------------- | ---------------- |
| `GET`    | `/health`           | Health check                           | `200 OK`         |
| `GET`    | `/characters`       | List characters, with optional filters | `200 OK`         |
| `GET`    | `/characters/stats` | Get character statistics               | `200 OK`         |
| `POST`   | `/characters`       | Create a character                     | `201 Created`    |
| `GET`    | `/characters/:id`   | Get one character                      | `200 OK`         |
| `PUT`    | `/characters/:id`   | Replace a character (all fields)       | `200 OK`         |
| `PATCH`  | `/characters/:id`   | Partially update a character           | `200 OK`         |
| `DELETE` | `/characters/:id`   | Delete a character                     | `204 No Content` |

Error responses have the shape `{ "error": "<message>" }` with an appropriate
status code (`400`, `404`, `405`, `500`).

### `GET /characters`

Returns an array of characters. Optional query parameters:

| Parameter | Description                                      | Example          |
| --------- | ------------------------------------------------ | ---------------- |
| `status`  | Exact match, one of `alive`, `dead`, `unknown`   | `?status=alive`  |
| `species` | Match on the full species name, case-insensitive | `?species=human` |

When both are given, a character must match both:

```bash
curl "http://localhost:3000/characters?status=alive&species=human"
```

An unsupported `status` returns `400 Bad Request`:

```json
{
  "error": "Invalid status filter"
}
```

### `GET /characters/stats`

Returns the total number of characters and the count for each status.

```json
{
  "total": 2,
  "byStatus": {
    "alive": 1,
    "dead": 1,
    "unknown": 0
  }
}
```

### `POST /characters`

Creates a character

```json
{
  "name": "Summer Smith",
  "status": "alive",
  "species": "Human",
  "location": "Earth (Replacement Dimension)",
  "gender": "female",
  "age": 17
}
```

Response `201 Created`:

```json
{
  "id": "550e8400-e29b-41d4-a716-446655440003",
  "name": "Summer Smith",
  "status": "alive",
  "species": "Human",
  "location": "Earth (Replacement Dimension)",
  "gender": "female",
  "age": 17
}
```

### `PUT /characters/:id`

Replaces every field of an existing character.

```json
{
  "name": "Rick Sanchez",
  "status": "alive",
  "species": "Human",
  "location": "Citadel of Ricks",
  "gender": "male",
  "age": 70
}
```

### `PATCH /characters/:id`

Updates only the provided fields.

```json
{
  "status": "dead",
  "location": "Unknown"
}
```
