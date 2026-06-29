# MockEyo

Realistic mock data, generated in seconds. Define a schema field by field, preview the output, and download as JSON or CSV — including datasets large enough to stream rather than hold in memory.

🔗 **Live app:** [mockeyo-frontend.vercel.app](https://mockeyo-frontend.vercel.app)
🔗 **API:** [mockeyo-app.onrender.com](https://mockeyo-app.onrender.com)

> Note: the backend runs on Render's free tier and spins down after inactivity, so the first request after a while may take ~30–60 seconds to wake up.

## Features

- **18+ field types** — name, email, phone, address, UUID, boolean, date, company, currency, and more
- **Configurable options** per field — number ranges & subtypes, date ranges & formats, and custom value lists
- **Drag & drop** field reordering (column order is preserved in CSV output)
- **Live preview** (capped at 20 records) with JSON syntax highlighting
- **Streaming downloads** — JSON and CSV are streamed directly from the backend, so exports of up to 1,000,000 records never load the full dataset into memory
- **Validation** on both ends — inline frontend checks (blank/duplicate field names, count bounds) plus structured backend validation
- **State persistence** — your schema and record count survive a page refresh

## Tech Stack

**Backend**
- Java 21, Spring Boot 4.0.6 (Spring Web MVC)
- [Datafaker](https://www.datafaker.net/) 2.5.4 for data generation
- Bean Validation with a custom `@ValidFieldOptions` constraint
- Lombok
- Packaged with a multi-stage Docker build

**Frontend**
- React 19 + TypeScript, built with Vite
- Axios for API calls
- dnd-kit for drag & drop
- react-syntax-highlighter for the preview

**Deployment**
- Frontend → Vercel
- Backend → Render (Docker)

## Architecture Highlights

- **Strategy pattern** — each field type has its own self-registering `FieldGenerator`, collected into a `Map<FieldType, FieldGenerator>`. Adding a new type means adding one class, no switch statements to update.
- **`prepare`/`Supplier` optimization** — field options are parsed once per request inside `prepare()`, which returns a `Supplier<Object>` closure. The generation loop then calls the supplier N times without re-parsing options on every record.
- **Single generation point** — `RecordGenerator` builds records the same way whether they feed the preview or a streaming download.
- **Streaming exports** — `StreamingResponseBody` writes records straight to the HTTP response, keeping memory flat regardless of dataset size.

## API

Base URL: `https://mockeyo-app.onrender.com`

| Method | Endpoint               | Description                                  |
|--------|------------------------|----------------------------------------------|
| POST   | `/generate/preview`    | Returns up to 20 generated records as JSON   |
| POST   | `/generate/download/json` | Streams the full dataset as a JSON file   |
| POST   | `/generate/download/csv`  | Streams the full dataset as a CSV file    |

**Request body**

```json
{
  "count": 100,
  "fields": [
    { "name": "id", "type": "UUID" },
    { "name": "full_name", "type": "NAME" },
    { "name": "role", "type": "LIST", "options": { "values": ["admin", "user", "guest"] } },
    { "name": "age", "type": "NUMBER", "options": { "min": 18, "max": 65, "subtype": "INT" } }
  ]
}
```

## Running Locally

**Backend** (requires JDK 21)

```bash
cd mockeyo
./mvnw spring-boot:run
```

Runs on `http://localhost:8080`.

**Frontend** (requires Node.js)

```bash
cd mockeyo-frontend
npm install
npm run dev
```

Runs on `http://localhost:5173`. The API URL is read from `VITE_API_URL` (see `.env.example`) and falls back to `http://localhost:8080`.

**Backend via Docker**

```bash
cd mockeyo
docker build -t mockeyo-backend .
docker run -p 8080:8080 mockeyo-backend
```

## Configuration

| Variable | Where | Purpose |
|----------|-------|---------|
| `VITE_API_URL` | Frontend | Backend base URL (defaults to `http://localhost:8080`) |
| `CORS_ALLOWED_ORIGINS` | Backend | Comma-separated allowed origins (defaults to `http://localhost:5173`) |

## Project Structure

```
mockeyo-app/
├── mockeyo/             # Spring Boot backend
│   ├── src/
│   └── Dockerfile
└── mockeyo-frontend/    # React + TypeScript frontend
    └── src/
```
