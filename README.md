# MemMora

MemMora is a modular full-stack application featuring a Vite-powered frontend, Node.js backend microservices, and MySQL databases. It demonstrates authentication, user management, product management, and API gateway patterns using Docker Compose.

## Architecture

- **Frontend**: Vite app served by Nginx
- **API Gateway**: Central entry for backend services
- **Auth Service**: Authentication logic
- **Users Service**: User data management (MySQL)
- **Product Service**: Product data management (MySQL)
- **Databases**: Separate MySQL containers for users and products

## Prerequisites

- [Docker](https://www.docker.com/)
- [Docker Compose](https://docs.docker.com/compose/)

## Getting Started

### 1. Clone the repository

```bash
git clone <your-repo-url>
cd memmora
```

### 2. Build and start all services

```bash
docker compose up --build
```

This will:
- Build all images for frontend, backend services, and databases
- Start all containers and link them together

### 3. Access the app

- **Frontend**: [http://localhost](http://localhost)
- **API Gateway**: [http://localhost:3000](http://localhost:3000)
- **Users Service**: [http://localhost:3002](http://localhost:3002)
- **Product Service**: [http://localhost:3003](http://localhost:3003)

### 4. Stopping the app

```bash
docker compose down
```

## Notes

- Ensure `memmora_frontend/nginx.conf` exists before starting.
- Database data is persisted in Docker volumes (`users-data`, `product-data`).
- Environment variables for database connections are set in `docker-compose.yml`.

## Troubleshooting

- If you see a **403 Forbidden** error from Nginx, check that your frontend build output exists and the `nginx.conf` file is present.
- If services cannot connect to databases, ensure the database containers are running and the connection strings in `docker-compose.yml` are correct.

---

Feel free to customize this README for your project!
