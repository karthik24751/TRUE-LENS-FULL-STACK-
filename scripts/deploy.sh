#!/bin/bash

# TrueLens Production Deployment Script
# This script deploys TrueLens to production environment

set -e

echo "🚀 Deploying TrueLens to Production"
echo "===================================="

# Check if running as root or with sudo
if [[ $EUID -eq 0 ]]; then
   echo "⚠️ This script should not be run as root for security reasons."
   exit 1
fi

# Verify environment
if [ "$NODE_ENV" != "production" ]; then
    echo "⚠️ NODE_ENV is not set to 'production'. Are you sure you want to deploy?"
    read -p "Continue? (y/N): " -n 1 -r
    echo
    if [[ ! $REPLY =~ ^[Yy]$ ]]; then
        exit 1
    fi
fi

# Check required files
required_files=("docker-compose.yml" "nginx/nginx.conf" "backend/.env")
for file in "${required_files[@]}"; do
    if [ ! -f "$file" ]; then
        echo "❌ Required file missing: $file"
        exit 1
    fi
done

# Backup database
echo "💾 Creating database backup..."
timestamp=$(date +%Y%m%d_%H%M%S)
mkdir -p database/backups
docker-compose exec mysql mysqldump -u root -p truelens_db > "database/backups/backup_${timestamp}.sql" || true

# Pull latest images
echo "📥 Pulling latest Docker images..."
docker-compose pull

# Build updated images
echo "🏗️ Building application images..."
docker-compose build --no-cache

# Stop services gracefully
echo "🛑 Stopping current services..."
docker-compose down --timeout 30

# Start services
echo "🚀 Starting updated services..."
docker-compose up -d

# Wait for services to be ready
echo "⏳ Waiting for services to start..."
sleep 60

# Health checks
echo "🏥 Running health checks..."
services=("mysql" "redis" "backend" "ml_engine" "frontend" "nginx")
failed_services=()

for service in "${services[@]}"; do
    if docker-compose ps | grep -q "${service}.*Up"; then
        echo "✅ $service is healthy"
    else
        echo "❌ $service failed health check"
        failed_services+=("$service")
    fi
done

# Check application endpoints
echo "🌐 Testing application endpoints..."
endpoints=(
    "http://localhost/health"
    "http://localhost:8000/health"
    "http://localhost:8001/health"
)

for endpoint in "${endpoints[@]}"; do
    if curl -f -s "$endpoint" > /dev/null; then
        echo "✅ $endpoint is responding"
    else
        echo "❌ $endpoint is not responding"
        failed_services+=("endpoint-$endpoint")
    fi
done

# Report results
if [ ${#failed_services[@]} -eq 0 ]; then
    echo ""
    echo "🎉 Deployment successful!"
    echo ""
    echo "🌐 Application is available at:"
    echo "   Frontend:           http://localhost"
    echo "   Backend API:        http://localhost:8000"
    echo "   API Documentation:  http://localhost:8000/docs"
    echo ""
    echo "📊 Monitor with:"
    echo "   docker-compose logs -f"
    echo "   docker-compose ps"
else
    echo ""
    echo "⚠️ Deployment completed with issues:"
    for service in "${failed_services[@]}"; do
        echo "   - $service"
    done
    echo ""
    echo "🔍 Check logs with: docker-compose logs [service-name]"
    exit 1
fi

# Cleanup old images
echo "🧹 Cleaning up old Docker images..."
docker image prune -f

echo ""
echo "✅ Production deployment complete!"
