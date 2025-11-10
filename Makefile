# TrueLens Makefile
# Convenient commands for development and deployment

.PHONY: help setup dev prod clean test backup logs

# Default target
help:
	@echo "TrueLens - AI Reality Detector & Awareness System"
	@echo "=================================================="
	@echo ""
	@echo "Available commands:"
	@echo "  setup     - Initial project setup"
	@echo "  dev       - Start development environment"
	@echo "  prod      - Start production environment"
	@echo "  stop      - Stop all services"
	@echo "  clean     - Clean up containers and volumes"
	@echo "  test      - Run tests"
	@echo "  backup    - Create system backup"
	@echo "  logs      - View application logs"
	@echo "  shell     - Open shell in backend container"
	@echo "  db        - Open database shell"
	@echo "  build     - Build all images"
	@echo "  restart   - Restart all services"

# Initial setup
setup:
	@echo "🚀 Setting up TrueLens..."
	@chmod +x scripts/*.sh
	@./scripts/setup.sh

# Development environment
dev:
	@echo "🛠️ Starting development environment..."
	@docker-compose -f docker-compose.dev.yml up -d
	@echo "✅ Development environment started"
	@echo "🌐 Frontend: http://localhost:3000"
	@echo "🔧 Backend: http://localhost:8000"

# Production environment
prod:
	@echo "🚀 Starting production environment..."
	@docker-compose up -d
	@echo "✅ Production environment started"

# Stop all services
stop:
	@echo "🛑 Stopping all services..."
	@docker-compose down
	@docker-compose -f docker-compose.dev.yml down

# Clean up everything
clean:
	@echo "🧹 Cleaning up containers and volumes..."
	@docker-compose down --volumes --remove-orphans
	@docker-compose -f docker-compose.dev.yml down --volumes --remove-orphans
	@docker system prune -f

# Run tests
test:
	@echo "🧪 Running tests..."
	@docker-compose -f docker-compose.dev.yml exec backend python -m pytest
	@npm test --watchAll=false

# Create backup
backup:
	@echo "💾 Creating backup..."
	@chmod +x scripts/backup.sh
	@./scripts/backup.sh

# View logs
logs:
	@docker-compose logs -f

# Open backend shell
shell:
	@docker-compose exec backend bash

# Open database shell
db:
	@docker-compose exec mysql mysql -u root -p truelens_db

# Build all images
build:
	@echo "🏗️ Building all images..."
	@docker-compose build

# Restart services
restart:
	@echo "🔄 Restarting services..."
	@docker-compose restart

# Install frontend dependencies
install:
	@echo "📦 Installing frontend dependencies..."
	@npm install

# Start frontend development server
frontend:
	@echo "🌐 Starting frontend development server..."
	@npm start

# Database migrations
migrate:
	@echo "🗄️ Running database migrations..."
	@docker-compose exec backend python -c "from app.core.database import engine; from app.models import models; models.Base.metadata.create_all(bind=engine)"

# Generate API documentation
docs:
	@echo "📚 Generating API documentation..."
	@docker-compose exec backend python -c "import json; from main import app; print(json.dumps(app.openapi(), indent=2))" > api-docs.json

# Check system health
health:
	@echo "🏥 Checking system health..."
	@curl -f http://localhost/health || echo "❌ Frontend health check failed"
	@curl -f http://localhost:8000/health || echo "❌ Backend health check failed"
	@curl -f http://localhost:8001/health || echo "❌ ML Engine health check failed"

# Monitor resources
monitor:
	@echo "📊 System resource usage:"
	@docker stats --no-stream

# Update dependencies
update:
	@echo "🔄 Updating dependencies..."
	@npm update
	@docker-compose exec backend pip install --upgrade -r requirements.txt
