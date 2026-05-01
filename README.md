# CS348 Recipe Manager

Full-stack CS348 project for managing recipes and generating database-backed recipe reports.

## Tech Stack

- **Backend**: FastAPI, Python 3.11, psycopg 3
- **Frontend**: Vite, React, TypeScript, Tailwind CSS
- **Database**: PostgreSQL 16
- **Deployment target**: Google Cloud Run + Cloud SQL for PostgreSQL

## Local Setup

### 1. Create and activate the Python environment

```bash
conda env create -f environment.yml
conda activate cs348
pip install -r backend/requirements.txt
```

### 2. Start PostgreSQL

```bash
docker compose up -d
```

Local database connection details:

- Host: `localhost`
- Port: `5432`
- Database: `cs348`
- Username: `cs348`
- Password: `cs348`

### 3. Initialize the database

```bash
psql "host=localhost port=5432 dbname=cs348 user=cs348 password=cs348" -f backend/schema.sql
psql "host=localhost port=5432 dbname=cs348 user=cs348 password=cs348" -f backend/seed.sql
```

### 4. Start the backend

```bash
cd backend
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

- API root: http://localhost:8000
- API docs: http://localhost:8000/docs
- Health check: http://localhost:8000/health

### 5. Start the frontend

```bash
cd frontend
npm install
VITE_API_BASE_URL=http://localhost:8000 npm run dev -- --host 0.0.0.0 --port 5173
```

Frontend URL: http://localhost:5173

## Production Build

The production Docker image builds the React frontend and serves it from FastAPI. In production, frontend API calls use relative paths, so the deployed app only needs one public URL.

```bash
docker build -t cs348-recipe-manager .
docker run --rm -p 8080:8080 \
  -e DB_HOST=host.docker.internal \
  -e DB_PORT=5432 \
  -e DB_NAME=cs348 \
  -e DB_USER=cs348 \
  -e DB_PASS=cs348 \
  cs348-recipe-manager
```

Open http://localhost:8080.

## Stage 3 Database Concepts

### SQL injection protection

The backend uses psycopg parameterized statements. User-provided values are passed separately from SQL text using `%s` placeholders and parameter arrays, for example in the recipe create/update routes and report filters.

The report endpoint builds a dynamic `WHERE` clause only from fixed server-side condition strings. User inputs such as cuisine, difficulty, time ranges, and ingredient id are still passed as query parameters, not interpolated directly into SQL values.

### Indexes

`backend/schema.sql` includes indexes for frequent report filters:

| Index | Supports |
|-------|----------|
| `idx_recipes_cuisine_id` | Filtering and joining recipes by cuisine |
| `idx_recipes_difficulty` | Filtering reports by difficulty |
| `idx_recipes_prep_time` | Prep-time range filters |
| `idx_recipes_cook_time` | Cook-time range filters |
| `idx_recipes_cuisine_difficulty` | Combined cuisine + difficulty report filters |
| `idx_recipe_ingredients_ingredient_id` | Ingredient-based report filtering |

Primary keys and unique constraints also create indexes for ids and unique names.

### Transactions and isolation

Recipe creation and update use `with conn.transaction()` so the recipe row and its ingredient rows are written atomically. If any ingredient insert fails, the whole recipe operation rolls back.

The application uses PostgreSQL's default `READ COMMITTED` isolation level. That is appropriate for this CRUD/report project because each statement sees committed data, avoids dirty reads, and keeps normal multi-user recipe edits simple.

## GCP Extra Credit Deployment

Target architecture:

- Cloud Run service for the FastAPI app and built React frontend
- Cloud SQL PostgreSQL instance for the database
- One public Cloud Run URL for grading

### 1. Create GCP resources

Replace placeholders with your values.

```bash
gcloud config set project PROJECT_ID
gcloud services enable run.googleapis.com sqladmin.googleapis.com cloudbuild.googleapis.com artifactregistry.googleapis.com

gcloud sql instances create cs348-postgres \
  --database-version=POSTGRES_16 \
  --tier=db-f1-micro \
  --region=REGION

gcloud sql databases create cs348 --instance=cs348-postgres
gcloud sql users create cs348 --instance=cs348-postgres --password=STRONG_PASSWORD
```

### 2. Initialize Cloud SQL

Use Cloud Shell or a local machine with Cloud SQL access:

```bash
gcloud sql connect cs348-postgres --user=cs348 --database=cs348
```

Then run the contents of:

- `backend/schema.sql`
- `backend/seed.sql`

### 3. Build and deploy to Cloud Run

```bash
gcloud run deploy cs348-recipe-manager \
  --source . \
  --region REGION \
  --allow-unauthenticated \
  --add-cloudsql-instances PROJECT_ID:REGION:cs348-postgres \
  --set-env-vars DB_HOST=/cloudsql/PROJECT_ID:REGION:cs348-postgres,DB_PORT=5432,DB_NAME=cs348,DB_USER=cs348,DB_PASS=STRONG_PASSWORD
```

After deployment, open the Cloud Run URL and verify that recipes can be inserted, updated, deleted, and included in reports.

Delete the Cloud Run service and Cloud SQL instance after the grading window to avoid ongoing charges.

## Stage 3 Demo Checklist

1. Show the deployed Cloud Run URL.
2. Insert a recipe, update it, delete it, and show the report reflects the data change.
3. Show parameterized SQL code in the backend routes for SQL injection protection.
4. Show the indexes in `backend/schema.sql` and explain which report filters each one supports.
5. Show transaction usage in create/update recipe routes and explain PostgreSQL `READ COMMITTED`.
6. Show this README's AI Usage section.

## AI Usage

AI tools were used to assist with planning Stage 3 work, reviewing the project requirements, identifying missing rubric items, drafting deployment steps, and generating implementation suggestions for indexes, Cloud Run packaging, and documentation.

All AI-assisted output was reviewed against the project code and instructions. The final code and documentation were checked for consistency with the FastAPI, React, PostgreSQL, Docker, and GCP deployment approach used in this project.

## Useful Commands

| Action | Command |
|--------|---------|
| Start Postgres | `docker compose up -d` |
| Stop Postgres | `docker compose down` |
| Rebuild schema | `psql "host=localhost port=5432 dbname=cs348 user=cs348 password=cs348" -f backend/schema.sql` |
| Load seed data | `psql "host=localhost port=5432 dbname=cs348 user=cs348 password=cs348" -f backend/seed.sql` |
| Start backend | `cd backend && uvicorn app.main:app --reload --host 0.0.0.0 --port 8000` |
| Start frontend | `cd frontend && VITE_API_BASE_URL=http://localhost:8000 npm run dev -- --host 0.0.0.0 --port 5173` |
| Build frontend | `cd frontend && npm run build` |
| Build Docker image | `docker build -t cs348-recipe-manager .` |
