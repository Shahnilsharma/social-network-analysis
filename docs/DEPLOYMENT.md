# Deployment Guide

This guide covers deploying the Social Network Analysis application to production environments.

## Table of Contents

- [Pre-Deployment Checklist](#pre-deployment-checklist)
- [Production Build](#production-build)
- [Docker Deployment](#docker-deployment)
- [Cloud Deployment](#cloud-deployment)
  - [Heroku](#heroku)
  - [AWS](#aws)
  - [DigitalOcean](#digitalocean)
- [Environment Configuration](#environment-configuration)
- [Security Considerations](#security-considerations)
- [Monitoring and Logging](#monitoring-and-logging)
- [Scaling](#scaling)

---

## Pre-Deployment Checklist

Before deploying to production:

- [ ] All tests passing (`pytest` for backend, `npm test` for frontend)
- [ ] Environment variables configured
- [ ] CORS settings updated for production domain
- [ ] Database backup strategy in place (if using persistent storage)
- [ ] SSL/TLS certificates obtained
- [ ] Monitoring tools configured
- [ ] Error tracking set up (e.g., Sentry)
- [ ] Performance testing completed
- [ ] Security audit performed
- [ ] Documentation updated

---

## Production Build

### Backend Production Setup

1. **Create production requirements:**

```bash
cd backend
pip freeze > requirements-prod.txt
```

2. **Configure production settings:**

Create `backend/config.py`:

```python
import os

class Settings:
    # API Configuration
    API_HOST = os.getenv("API_HOST", "0.0.0.0")
    API_PORT = int(os.getenv("API_PORT", 8000))
    
    # CORS
    ALLOWED_ORIGINS = os.getenv(
        "ALLOWED_ORIGINS",
        "https://yourdomain.com"
    ).split(",")
    
    # Logging
    LOG_LEVEL = os.getenv("LOG_LEVEL", "INFO")
    
    # Performance
    WORKERS = int(os.getenv("WORKERS", 4))

settings = Settings()
```

3. **Update `main.py` for production:**

```python
from config import settings

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.ALLOWED_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
```

4. **Run with Gunicorn:**

```bash
pip install gunicorn
gunicorn main:app \
    --workers 4 \
    --worker-class uvicorn.workers.UvicornWorker \
    --bind 0.0.0.0:8000
```

### Frontend Production Build

1. **Update environment variables:**

Create `frontend/.env.production`:

```env
VITE_API_URL=https://api.yourdomain.com
```

2. **Build for production:**

```bash
cd frontend
npm run build
```

This creates an optimized build in `frontend/dist/`.

3. **Serve the build:**

```bash
npm install -g serve
serve -s dist -l 5173
```

Or use a web server like Nginx.

---

## Docker Deployment

### Complete Docker Setup

**1. Create `docker-compose.prod.yml`:**

```yaml
version: '3.8'

services:
  backend:
    build:
      context: ./backend
      dockerfile: Dockerfile.prod
    ports:
      - "8000:8000"
    environment:
      - API_HOST=0.0.0.0
      - API_PORT=8000
      - ALLOWED_ORIGINS=https://yourdomain.com
      - LOG_LEVEL=INFO
    restart: unless-stopped
    healthcheck:
      test: ["CMD", "curl", "-f", "http://localhost:8000/"]
      interval: 30s
      timeout: 10s
      retries: 3

  frontend:
    build:
      context: ./frontend
      dockerfile: Dockerfile.prod
    ports:
      - "80:80"
      - "443:443"
    depends_on:
      - backend
    restart: unless-stopped
    volumes:
      - ./ssl:/etc/nginx/ssl:ro

  nginx:
    image: nginx:alpine
    ports:
      - "80:80"
      - "443:443"
    volumes:
      - ./nginx.conf:/etc/nginx/nginx.conf:ro
      - ./ssl:/etc/nginx/ssl:ro
    depends_on:
      - backend
      - frontend
    restart: unless-stopped
```

**2. Create `backend/Dockerfile.prod`:**

```dockerfile
FROM python:3.12-slim

WORKDIR /app

# Install dependencies
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt gunicorn

# Copy application
COPY . .

# Create non-root user
RUN useradd -m -u 1000 appuser && chown -R appuser:appuser /app
USER appuser

EXPOSE 8000

CMD ["gunicorn", "main:app", \
     "--workers", "4", \
     "--worker-class", "uvicorn.workers.UvicornWorker", \
     "--bind", "0.0.0.0:8000"]
```

**3. Create `frontend/Dockerfile.prod`:**

```dockerfile
# Build stage
FROM node:18-alpine AS build

WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production

COPY . .
RUN npm run build

# Production stage
FROM nginx:alpine

COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
```

**4. Create `nginx.conf`:**

```nginx
server {
    listen 80;
    server_name yourdomain.com;

    # Redirect to HTTPS
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl http2;
    server_name yourdomain.com;

    ssl_certificate /etc/nginx/ssl/cert.pem;
    ssl_certificate_key /etc/nginx/ssl/key.pem;

    # Frontend
    location / {
        root /usr/share/nginx/html;
        try_files $uri $uri/ /index.html;
    }

    # Backend API
    location /api/ {
        proxy_pass http://backend:8000/;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

**5. Deploy:**

```bash
docker-compose -f docker-compose.prod.yml up -d
```

---

## Cloud Deployment

### Heroku

**1. Install Heroku CLI:**

```bash
# macOS
brew install heroku/brew/heroku

# Windows
# Download from https://devcenter.heroku.com/articles/heroku-cli
```

**2. Create Heroku apps:**

```bash
# Backend
heroku create your-app-backend
cd backend
echo "web: gunicorn main:app --workers 4 --worker-class uvicorn.workers.UvicornWorker --bind 0.0.0.0:\$PORT" > Procfile
git init
git add .
git commit -m "Initial commit"
heroku git:remote -a your-app-backend
git push heroku main

# Frontend
cd ../frontend
heroku create your-app-frontend
heroku buildpacks:set heroku/nodejs
echo '{"scripts": {"start": "serve -s dist -l $PORT"}}' > package.json
git init
git add .
git commit -m "Initial commit"
heroku git:remote -a your-app-frontend
git push heroku main
```

**3. Configure environment:**

```bash
heroku config:set ALLOWED_ORIGINS=https://your-app-frontend.herokuapp.com -a your-app-backend
heroku config:set VITE_API_URL=https://your-app-backend.herokuapp.com -a your-app-frontend
```

### AWS

**Using AWS Elastic Beanstalk:**

**1. Install EB CLI:**

```bash
pip install awsebcli
```

**2. Initialize:**

```bash
cd backend
eb init -p python-3.12 social-network-backend
```

**3. Create environment:**

```bash
eb create production-env
```

**4. Deploy:**

```bash
eb deploy
```

**5. Configure environment variables:**

```bash
eb setenv ALLOWED_ORIGINS=https://yourdomain.com
```

**For frontend (S3 + CloudFront):**

```bash
cd frontend
npm run build

# Upload to S3
aws s3 sync dist/ s3://your-bucket-name --delete

# Invalidate CloudFront cache
aws cloudfront create-invalidation --distribution-id YOUR_DIST_ID --paths "/*"
```

### DigitalOcean

**Using App Platform:**

**1. Create `app.yaml`:**

```yaml
name: social-network-analysis
services:
  - name: backend
    github:
      repo: yourusername/social-network-analysis
      branch: main
      deploy_on_push: true
    source_dir: /backend
    run_command: gunicorn main:app --workers 4 --worker-class uvicorn.workers.UvicornWorker --bind 0.0.0.0:8000
    envs:
      - key: ALLOWED_ORIGINS
        value: ${frontend.PUBLIC_URL}
    
  - name: frontend
    github:
      repo: yourusername/social-network-analysis
      branch: main
      deploy_on_push: true
    source_dir: /frontend
    build_command: npm run build
    run_command: serve -s dist
    envs:
      - key: VITE_API_URL
        value: ${backend.PUBLIC_URL}
```

**2. Deploy:**

```bash
doctl apps create --spec app.yaml
```

---

## Environment Configuration

### Backend Environment Variables

Create `.env` file:

```env
# API Configuration
API_HOST=0.0.0.0
API_PORT=8000

# CORS
ALLOWED_ORIGINS=https://yourdomain.com,https://www.yourdomain.com

# Logging
LOG_LEVEL=INFO

# Performance
WORKERS=4

# Security
SECRET_KEY=your-secret-key-here
```

### Frontend Environment Variables

Create `.env.production`:

```env
VITE_API_URL=https://api.yourdomain.com
VITE_APP_NAME=Social Network Analysis
VITE_APP_VERSION=1.0.0
```

---

## Security Considerations

### 1. HTTPS/SSL

Always use HTTPS in production:

```bash
# Using Let's Encrypt with Certbot
sudo certbot --nginx -d yourdomain.com -d www.yourdomain.com
```

### 2. CORS Configuration

Restrict CORS to your domain:

```python
app.add_middleware(
    CORSMiddleware,
    allow_origins=["https://yourdomain.com"],
    allow_credentials=True,
    allow_methods=["GET", "POST"],
    allow_headers=["*"],
)
```

### 3. Rate Limiting

Add rate limiting:

```bash
pip install slowapi
```

```python
from slowapi import Limiter, _rate_limit_exceeded_handler
from slowapi.util import get_remote_address

limiter = Limiter(key_func=get_remote_address)
app.state.limiter = limiter
app.add_exception_handler(RateLimitExceeded, _rate_limit_exceeded_handler)

@app.get("/analyze")
@limiter.limit("10/minute")
async def analyze_graph(request: Request, algorithm: str = "louvain"):
    # ...
```

### 4. Input Validation

Already implemented via Pydantic and FastAPI.

### 5. Security Headers

Add security headers:

```python
from fastapi.middleware.trustedhost import TrustedHostMiddleware

app.add_middleware(
    TrustedHostMiddleware,
    allowed_hosts=["yourdomain.com", "*.yourdomain.com"]
)
```

---

## Monitoring and Logging

### 1. Application Monitoring

**Using Sentry:**

```bash
pip install sentry-sdk
```

```python
import sentry_sdk

sentry_sdk.init(
    dsn="your-sentry-dsn",
    traces_sample_rate=1.0,
)
```

### 2. Logging

Configure structured logging:

```python
import logging
from pythonjsonlogger import jsonlogger

logger = logging.getLogger()
logHandler = logging.StreamHandler()
formatter = jsonlogger.JsonFormatter()
logHandler.setFormatter(formatter)
logger.addHandler(logHandler)
logger.setLevel(logging.INFO)
```

### 3. Health Checks

Add health check endpoint:

```python
@app.get("/health")
async def health_check():
    return {
        "status": "healthy",
        "timestamp": datetime.now().isoformat()
    }
```

---

## Scaling

### Horizontal Scaling

**Docker Swarm:**

```bash
docker swarm init
docker stack deploy -c docker-compose.prod.yml sna
docker service scale sna_backend=4
```

**Kubernetes:**

Create `k8s/deployment.yaml`:

```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: backend
spec:
  replicas: 4
  selector:
    matchLabels:
      app: backend
  template:
    metadata:
      labels:
        app: backend
    spec:
      containers:
      - name: backend
        image: your-registry/backend:latest
        ports:
        - containerPort: 8000
```

### Vertical Scaling

Increase resources in `docker-compose.yml`:

```yaml
services:
  backend:
    deploy:
      resources:
        limits:
          cpus: '2'
          memory: 4G
        reservations:
          cpus: '1'
          memory: 2G
```

---

## Backup and Recovery

### Database Backup (if using persistent storage)

```bash
# Automated daily backups
0 2 * * * /usr/bin/docker exec backend python backup.py
```

### Configuration Backup

Store all configuration in version control (Git).

---

## Rollback Strategy

### Docker

```bash
# List previous images
docker images

# Rollback to previous version
docker-compose down
docker-compose up -d --force-recreate --build
```

### Heroku

```bash
heroku releases
heroku rollback v123
```

---

## Performance Optimization

### 1. Caching

Add Redis caching:

```python
from fastapi_cache import FastAPICache
from fastapi_cache.backends.redis import RedisBackend
from redis import asyncio as aioredis

@app.on_event("startup")
async def startup():
    redis = aioredis.from_url("redis://localhost")
    FastAPICache.init(RedisBackend(redis), prefix="fastapi-cache")
```

### 2. CDN

Use CDN for frontend assets (CloudFlare, AWS CloudFront).

### 3. Database Optimization

If adding database:
- Use connection pooling
- Add indexes
- Implement query caching

---

## Troubleshooting

### Common Issues

**Backend not starting:**
```bash
docker logs backend
# Check for port conflicts, missing env vars
```

**Frontend can't connect to backend:**
- Verify CORS settings
- Check API_URL environment variable
- Ensure backend is accessible

**High memory usage:**
- Reduce number of workers
- Implement pagination for large graphs
- Add memory limits in Docker

---

## Post-Deployment

After deployment:

1. **Test all endpoints**
2. **Monitor logs** for errors
3. **Check performance** metrics
4. **Set up alerts** for downtime
5. **Document** the deployment process
6. **Train team** on monitoring tools

---

**Deployment checklist complete! 🚀**

For issues, see [Troubleshooting](INSTALLATION.md#troubleshooting) or contact support.
