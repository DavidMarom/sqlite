# sqlite-express

A minimal Express server backed by SQLite using [better-sqlite3](https://github.com/WiseLibs/better-sqlite3).

## Setup

```bash
npm install
```

## Run

```bash
node index.js
```

The server starts on `http://localhost:3000`. On first run it creates `app.db` and seeds it with three sample users.

## Routes

### `GET /users`
Returns all users.

```bash
curl http://localhost:3000/users
```

```json
[
  { "id": 1, "name": "Alice", "email": "alice@example.com", "created_at": "..." },
  { "id": 2, "name": "Bob",   "email": "bob@example.com",   "created_at": "..." },
  { "id": 3, "name": "Carol", "email": "carol@example.com", "created_at": "..." }
]
```

### `GET /users/:id`
Returns a single user by id.

```bash
curl http://localhost:3000/users/1
```

```json
{ "id": 1, "name": "Alice", "email": "alice@example.com", "created_at": "..." }
```

Returns `404` if the id does not exist.

## Database

The SQLite file `app.db` is created automatically in the project root. To reset it, delete the file and restart the server.
