# student-records-crud-
# Project Title

> One-line description of what the project does.

## Team Members and Roles

| Name | Role |
|------|------|
| Member 1 | Project Lead / Documentation |
| Member 2 | Backend Developer |
| Member 3 | Frontend Developer |
| Member 4 | Database / QA |

Team Motto: life is short
Team Motto: "Control, Alt, Delete"

## Prerequisites

- [Docker](https://docs.docker.com/get-docker/) and Docker Compose
- Git
- VS Code (optional)

## Setup

### 1. Clone the repository and switch to the branch

```bash
git clone <repository-url>
cd <project-folder>
git checkout feature/setup-docs
```

### 2. Start Docker

```bash
docker compose up -d --build
```

Check that the containers are running:

```bash
docker compose ps
```

### 3. Import the database

Replace `db` with your database service name and the credentials with the ones in your `docker-compose.yml` or `.env`.

```bash
docker compose exec -T db mysql -u root -p<your_password> <your_database> < database/seed.sql
```

This creates the `users` table and inserts 5 sample rows for testing.

To verify:

```bash
docker compose exec db mysql -u root -p<your_password> -e "SELECT * FROM <your_database>.users;"
```

### 4. Run the app

With the containers up, open the app in your browser:

```
http://localhost:<port>
```

### Stopping the app

```bash
docker compose down
```

To also remove the database volume (a full reset):

```bash
docker compose down -v
```

## Project Structure

```
.
├── database/
│   └── seed.sql
├── docker-compose.yml
└── README.md
```

## Troubleshooting

- **Port already in use:** change the host port in `docker-compose.yml`.
- **Import fails right after startup:** the database may still be initializing. Wait a few seconds and run the import again.
- **Access denied:** confirm the username and password match your `.env` / `docker-compose.yml`.
