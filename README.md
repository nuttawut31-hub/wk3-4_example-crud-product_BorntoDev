# NestJS Tasks API — CRUD with PostgreSQL

A RESTful CRUD API built with **NestJS** + **Prisma** + **PostgreSQL** for managing tasks.

---

## 📋 Tech Stack

| Layer      | Technology                  |
|------------|-----------------------------|
| Framework  | NestJS (Node.js + TypeScript)|
| ORM        | Prisma                      |
| Database   | PostgreSQL 16               |
| Container  | Docker / Docker Compose     |

---

## 🗄️ Task Data Model

| Field         | Type     | Default     | Description                    |
|---------------|----------|-------------|--------------------------------|
| `id`          | Int (PK) | auto-increment | Unique identifier           |
| `title`       | String   | —           | Title of the task (required)   |
| `description` | String?  | `null`      | Optional detail                |
| `status`      | String   | `"pending"` | e.g. `pending`, `done`        |
| `createdAt`   | DateTime | `now()`     | Timestamp when created         |
| `updatedAt`   | DateTime | auto        | Timestamp of last update       |

---

## 🚀 API Endpoints

Base URL: `http://localhost:3000`

### `GET /tasks`
Get all tasks, sorted by latest first.

**Response `200`**
```json
[
  {
    "id": 1,
    "title": "Buy groceries",
    "description": "Milk, eggs, bread",
    "status": "pending",
    "createdAt": "2026-05-08T02:00:00.000Z",
    "updatedAt": "2026-05-08T02:00:00.000Z"
  }
]
```

---

### `POST /tasks`
Create a new task.

**Request Body**
```json
{
  "title": "Buy groceries",
  "description": "Milk, eggs, bread",
  "status": "pending"
}
```
> `title` is required. `description` and `status` are optional (status defaults to `"pending"`).

**Response `201`**
```json
{
  "id": 1,
  "title": "Buy groceries",
  "description": "Milk, eggs, bread",
  "status": "pending",
  "createdAt": "2026-05-08T02:00:00.000Z",
  "updatedAt": "2026-05-08T02:00:00.000Z"
}
```

---

### `PUT /tasks/:id`
Update an existing task by its `id`.

**Request Body** (all fields optional)
```json
{
  "title": "Buy groceries & snacks",
  "status": "done"
}
```

**Response `200`**
```json
{
  "id": 1,
  "title": "Buy groceries & snacks",
  "description": "Milk, eggs, bread",
  "status": "done",
  "createdAt": "2026-05-08T02:00:00.000Z",
  "updatedAt": "2026-05-08T03:00:00.000Z"
}
```

> Returns `404 Not Found` if the task does not exist.

---

### `DELETE /tasks/:id`
Delete a task by its `id`.

**Response `200`** — returns the deleted task object.

> Returns `404 Not Found` if the task does not exist.

---

## 🏃 How to Run

### Option A — Docker Compose (Recommended)

Runs both PostgreSQL and the NestJS app in containers.

```bash
# 1. Start all services (from the nestjs-tasks/ folder)
docker compose up --build -d

# 2. Run Prisma migrations inside the running container
docker compose exec nest-app npx prisma migrate deploy

# 3. The API is now live at:
#    http://localhost:3000
```

To stop:
```bash
docker compose down
```

---

### Option B — Local (Node.js + local PostgreSQL)

Prerequisites: Node.js ≥ 18, PostgreSQL running locally.

```bash
# 1. Enter the project folder
cd example-crud-product

# 2. Install dependencies
npm install

# 3. Configure the database URL
# Edit .env and set DATABASE_URL:
# DATABASE_URL="postgresql://postgres:123456@localhost:5432/userdb?schema=public"

# 4. Run Prisma migrations (creates tables in PostgreSQL)
npx prisma migrate dev --name init

# 5. Start the dev server (hot-reload)
npm run start:dev

# The API is now live at:
# http://localhost:3000
```

---

## 🔧 Environment Variables

| Variable       | Example value                                             | Description              |
|----------------|-----------------------------------------------------------|--------------------------|
| `DATABASE_URL` | `postgresql://postgres:123456@localhost:5432/userdb`      | Prisma DB connection URL |

For Docker Compose, `DATABASE_URL` is set automatically via `docker-compose.yaml`.

---

## 📁 Project Structure

```
example-crud-product/
├── prisma/
│   └── schema.prisma          # Database models (Task, Product, Category)
├── src/
│   ├── task/
│   │   ├── dto/
│   │   │   ├── create-task.dto.ts
│   │   │   └── update-task.dto.ts
│   │   ├── task.controller.ts  # Route handlers for /tasks
│   │   ├── task.service.ts     # Business logic + Prisma calls
│   │   └── task.module.ts
│   ├── prisma.service.ts       # Shared Prisma client
│   └── app.module.ts           # Root module
└── .env                        # Local environment variables
```

---

## 🧪 Quick Test with curl

```bash
# List all tasks
curl http://localhost:3000/tasks

# Create a task
curl -X POST http://localhost:3000/tasks \
  -H "Content-Type: application/json" \
  -d '{"title":"Learn NestJS","description":"Week 3 assignment","status":"pending"}'

# Update task id=1
curl -X PUT http://localhost:3000/tasks/1 \
  -H "Content-Type: application/json" \
  -d '{"status":"done"}'

# Delete task id=1
curl -X DELETE http://localhost:3000/tasks/1
```
