✨ Features
🐳 Docker Features
✅ Multi-stage Dockerfile for optimized production builds

✅ Docker Compose for multi-service orchestration

✅ Environment variables with .env file support

✅ Health checks for both application and database

✅ Non-root user for enhanced security

✅ Volume persistence for database and logs

🚀 Application Features
✅ RESTful API with CRUD operations

✅ MongoDB integration with Mongoose ODM

✅ Comprehensive logging using Winston

✅ Security middleware with Helmet.js

✅ CORS support for cross-origin requests

✅ Error handling middleware

✅ Request validation and sanitization

✅ Production-ready configuration

📊 Monitoring & Management
✅ Health check endpoint (/health)

✅ Mongo Express GUI for database management

✅ Log aggregation with file and console outputs

✅ Service health monitoring in Docker

📁 Project Structure
text
docker-express-app/
├── src/
│   ├── config/          # Database configuration
│   ├── controllers/     # Route controllers
│   ├── models/         # Mongoose models
│   ├── routes/         # API routes
│   ├── middleware/     # Custom middleware
│   └── server.js       # Application entry point
├── docker/             # Docker configurations
├── logs/              # Application logs
├── .env               # Environment variables
├── .env.example       # Environment template
├── .dockerignore      # Docker ignore file
├── Dockerfile         # Multi-stage Docker build
├── docker-compose.yml # Service orchestration
├── mongo-init.js      # MongoDB initialization
└── README.md          # This file
🚀 Quick Start
Prerequisites
Docker 20.10+ and Docker Compose 2.0+

Git (optional for cloning)

One-Command Deployment
bash
# Clone the repository
git clone <repository-url>
cd docker-express-app

# Copy environment file
cp .env.example .env

# Start all services with ONE command
docker compose up --build
That's it! Your application is now running with:

🌐 API Server: http://localhost:3000

🗃️ Database GUI: http://localhost:8081

📊 Health Check: http://localhost:3000/health

🛠️ Configuration
Environment Variables
Create a .env file based on .env.example:

env
# Application
NODE_ENV=development
APP_PORT=3000
HOST=0.0.0.0

# MongoDB
MONGO_PORT=27017
MONGODB_URI=mongodb://app_user:app_password@mongodb:27017/docker_app_db?authSource=admin
MONGO_INITDB_ROOT_USERNAME=admin
MONGO_INITDB_ROOT_PASSWORD=admin123
MONGO_INITDB_DATABASE=docker_app_db

# Mongo Express (GUI)
MONGO_EXPRESS_PORT=8081
MONGO_EXPRESS_USERNAME=admin
MONGO_EXPRESS_PASSWORD=admin123

# Docker Build
BUILD_TARGET=production  # or 'development' for hot reload
Development vs Production
Development Mode:

env
BUILD_TARGET=development
NODE_ENV=development
Production Mode:

env
BUILD_TARGET=production
NODE_ENV=production
📡 API Endpoints
Health Check
http
GET /health
Returns application and database status.

User Management
http
GET    /api/users          # List all users
GET    /api/users/:id      # Get specific user
POST   /api/users          # Create new user
PUT    /api/users/:id      # Update user
DELETE /api/users/:id      # Delete user
Example API Usage
bash
# Create a user
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "age": 30
  }'

# Get all users
curl http://localhost:3000/api/users

# Health check
curl http://localhost:3000/health
🐳 Docker Commands
Basic Operations
bash
# Start services
docker compose up

# Start in background
docker compose up -d

# Stop services
docker compose down

# Stop and remove volumes
docker compose down -v

# View logs
docker compose logs -f

# View specific service logs
docker compose logs -f app
docker compose logs -f mongodb
Development
bash
# Rebuild specific service
docker compose build app

# Execute commands in container
docker compose exec app sh
docker compose exec app npm test

# Check container status
docker compose ps

# View resource usage
docker compose stats
Maintenance
bash
# Remove all unused data
docker system prune -a

# List all images
docker images

# List all containers
docker ps -a

# Clean build cache
docker builder prune
🔧 Docker Configuration Details
Multi-stage Dockerfile
The Dockerfile uses three stages:

Builder: Installs production dependencies

Development: Full dependencies with hot reload

Production: Optimized final image with security

Docker Compose Services
app: Node.js Express application

mongodb: MongoDB database with authentication

mongo-express: Web-based MongoDB admin interface