# Node HTTP Server (no framework)

A small notes API built with Node's built-in `http` module, with no Express. I built it to understand what frameworks hide: routing, request body streaming, JSON parsing, status codes and error handling.

## Run it

```bash
node server.js
```

The server listens on `http://127.0.0.1:3000`.

## Endpoints

| Method | Path     | Description          | Success            |
|--------|----------|----------------------|--------------------|
| GET    | /health  | Health check         | 200 `{"status":"Ok"}` |
| GET    | /notes   | List all notes       | 200, array of notes |
| POST   | /notes   | Create a note        | 201, the created note |

A note looks like `{ "id": 4, "text": "hello" }`. The server assigns `id`.

### Errors

- `400` for an empty body, invalid JSON, a missing or non-string `text`, an empty `text`, or any extra fields.
- `404` for any other path.

Error responses look like `{ "Error": "<message>" }`.

## Try it

```bash
curl -i http://localhost:3000/health
curl -i http://localhost:3000/notes
curl -i -X POST http://localhost:3000/notes -H "Content-Type: application/json" -d '{"text":"hello"}'
curl -i http://localhost:3000/nope
```

On Windows PowerShell, use `curl.exe` (not `curl`) and put the JSON body in a file:

```powershell
curl.exe -i -X POST http://localhost:3000/notes -H "Content-Type: application/json" -d "@body.json"
```

## What I learned

- A request body arrives in chunks. You collect them on `data` and parse on `end`.
- `JSON.parse` can throw, so it must run inside a try/catch in the `end` handler, not outside it.
- Every code path must end the response, or the client hangs.
- `req.method` and `req.url` are plain strings, and routing is just comparing them.

## Known limitations

- Notes are stored in memory, so they are lost on restart.
- Routes match the exact URL, so query strings such as `/notes?limit=5` return 404.
- Other methods on `/notes` (PUT, DELETE) are not handled and hang. They should return 405.
- No tests yet.

## Next

Backend learning plan, one step at a time, in this repo:

1. Mini middleware chain, my own `use` and `next`
2. Express, auth, validation and error handling
3. MongoDB, then Postgres basics
4. API design, testing, Redis and queues, deployment, Node internals
