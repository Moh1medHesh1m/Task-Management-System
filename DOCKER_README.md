# Docker Setup for Task Management Application

This guide explains how to run the full-stack Task Management application using Docker.

## Prerequisites

- Docker Desktop installed (Windows/Mac) or Docker Engine (Linux)
- Docker Compose (included with Docker Desktop)
- At least 4GB of available RAM

## Project Structure

```
syslimit/
├── task-managment-api/          # Backend (NestJS)
│   ├── Dockerfile
│   └── .dockerignore
├── task-managment-fe/           # Frontend (React)
│   ├── Dockerfile
│   ├── nginx.conf
│   └── .dockerignore
└── docker-compose.yml           # Orchestration file
```

## Services

The application consists of 3 Docker services:

1. **mongodb** - MongoDB 7 database
   - Port: 27017
   - Credentials: admin/admin123
   - Volume: Persistent data storage

2. **backend** - NestJS API
   - Port: 3000
   - Environment: Production
   - Depends on: MongoDB

3. **frontend** - React SPA with Nginx
   - Port: 80
   - Serves static files
   - Depends on: Backend

## Quick Start

### 1. Build and Start All Services

```bash
# From the syslimit directory
docker-compose up --build
```

This command will:
- Build Docker images for frontend and backend
- Pull MongoDB image
- Start all services
- Create a bridge network
- Create volumes for persistent data

### 2. Access the Application

- **Frontend**: http://localhost
- **Backend API**: http://localhost:3000
- **API Documentation**: http://localhost:3000/api (Swagger UI)
- **MongoDB**: mongodb://localhost:27017

### 3. Stop All Services

```bash
# Stop and remove containers
docker-compose down

# Stop and remove containers + volumes (deletes database)
docker-compose down -v
```

## Development vs Production

### Development Mode

For development, it's recommended to run services locally (not in Docker) to enable hot-reload:

```bash
# Terminal 1: Start MongoDB with Docker
docker-compose up mongodb

# Terminal 2: Run backend locally
cd task-managment-api
npm run start:dev

# Terminal 3: Run frontend locally
cd task-managment-fe
npm run dev
```

### Production Mode

Use Docker Compose for production deployment:

```bash
docker-compose up -d
```

The `-d` flag runs containers in detached mode (background).

## Docker Commands

### View Running Containers
```bash
docker-compose ps
```

### View Logs
```bash
# All services
docker-compose logs

# Specific service
docker-compose logs backend
docker-compose logs frontend

# Follow logs in real-time
docker-compose logs -f backend
```

### Restart a Service
```bash
docker-compose restart backend
```

### Rebuild a Specific Service
```bash
docker-compose up --build --no-deps backend
```

### Execute Commands in Container
```bash
# Access backend container shell
docker-compose exec backend sh

# Access MongoDB shell
docker-compose exec mongodb mongosh -u admin -p admin123
```

## Environment Variables

### Backend (.env)
```env
NODE_ENV=production
PORT=3000
MONGODB_URI=mongodb://admin:admin123@mongodb:27017/task-management?authSource=admin
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_EXPIRATION=7d
```

### Frontend (.env)
```env
VITE_API_BASE_URL=http://localhost:3000
```

## Troubleshooting

### Port Already in Use

If ports 80, 3000, or 27017 are already in use, modify the port mappings in `docker-compose.yml`:

```yaml
ports:
  - "8080:80"    # Frontend on port 8080
  - "3001:3000"  # Backend on port 3001
  - "27018:27017" # MongoDB on port 27018
```

### Container Won't Start

Check logs:
```bash
docker-compose logs [service-name]
```

### Database Connection Issues

Ensure MongoDB is fully started before backend:
```bash
docker-compose up mongodb
# Wait 10 seconds
docker-compose up backend frontend
```

### Clear Everything and Start Fresh

```bash
# Stop all containers
docker-compose down -v

# Remove all images
docker-compose rm -f

# Rebuild from scratch
docker-compose up --build
```

## Performance Optimization

### Multi-stage Builds

Both Dockerfiles use multi-stage builds to:
- Reduce final image size
- Separate build dependencies from runtime
- Improve security by not including dev dependencies

### Nginx Caching

Frontend uses Nginx with:
- Gzip compression
- Static asset caching (1 year)
- Security headers

### Volume Persistence

MongoDB data persists across container restarts using Docker volumes.

## Security Considerations

⚠️ **IMPORTANT**: Before deploying to production:

1. **Change MongoDB Credentials**
   ```yaml
   MONGO_INITDB_ROOT_USERNAME: your-username
   MONGO_INITDB_ROOT_PASSWORD: strong-password
   ```

2. **Change JWT Secret**
   ```yaml
   JWT_SECRET: generate-a-strong-random-secret
   ```

3. **Use HTTPS** - Configure SSL/TLS certificates

4. **Restrict Network Access** - Use firewall rules

5. **Enable MongoDB Authentication**

## CI/CD Integration

### GitHub Actions Example

```yaml
name: Docker Build

on:
  push:
    branches: [main]

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Build images
        run: docker-compose build
      - name: Push to registry
        run: |
          docker tag task-management-backend registry.example.com/backend:latest
          docker push registry.example.com/backend:latest
```

## Health Checks

Add health checks to `docker-compose.yml`:

```yaml
backend:
  healthcheck:
    test: ["CMD", "curl", "-f", "http://localhost:3000/health"]
    interval: 30s
    timeout: 10s
    retries: 3
```

## Backup MongoDB

```bash
# Create backup
docker-compose exec mongodb mongodump --out /backup

# Copy backup to host
docker cp task-management-mongodb:/backup ./mongodb-backup

# Restore backup
docker-compose exec mongodb mongorestore /backup
```

## License

This project is part of a coding challenge.
