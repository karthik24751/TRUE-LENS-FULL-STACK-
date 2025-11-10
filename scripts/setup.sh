#!/bin/bash

# TrueLens Setup Script
# This script sets up the TrueLens development environment

set -e

echo "🚀 Setting up TrueLens - AI Reality Detector"
echo "=============================================="

# Check if Docker is installed
if ! command -v docker &> /dev/null; then
    echo "❌ Docker is not installed. Please install Docker first."
    exit 1
fi

# Check if Docker Compose is installed
if ! command -v docker-compose &> /dev/null; then
    echo "❌ Docker Compose is not installed. Please install Docker Compose first."
    exit 1
fi

# Create necessary directories
echo "📁 Creating directories..."
mkdir -p backend/uploads
mkdir -p ml_engine/models
mkdir -p nginx/ssl
mkdir -p database/backups

# Copy environment files if they don't exist
echo "⚙️ Setting up environment files..."
if [ ! -f backend/.env ]; then
    cp backend/.env.example backend/.env
    echo "✅ Created backend/.env from example"
fi

if [ ! -f .env ]; then
    cp .env.example .env
    echo "✅ Created .env from example"
fi

# Generate SSL certificates for development (self-signed)
echo "🔒 Generating SSL certificates..."
if [ ! -f nginx/ssl/cert.pem ]; then
    openssl req -x509 -newkey rsa:4096 -keyout nginx/ssl/key.pem -out nginx/ssl/cert.pem -days 365 -nodes -subj "/C=US/ST=State/L=City/O=TrueLens/CN=localhost"
    echo "✅ Generated self-signed SSL certificates"
fi

# Set permissions
echo "🔧 Setting permissions..."
chmod +x scripts/*.sh
chmod 600 nginx/ssl/key.pem 2>/dev/null || true

# Build and start services
echo "🏗️ Building and starting services..."
docker-compose -f docker-compose.dev.yml down --remove-orphans
docker-compose -f docker-compose.dev.yml build
docker-compose -f docker-compose.dev.yml up -d

# Wait for services to be ready
echo "⏳ Waiting for services to start..."
sleep 30

# Check service health
echo "🏥 Checking service health..."
services=("mysql" "redis" "backend" "ml_engine")
for service in "${services[@]}"; do
    if docker-compose -f docker-compose.dev.yml ps | grep -q "${service}.*Up"; then
        echo "✅ $service is running"
    else
        echo "❌ $service failed to start"
    fi
done

# Install frontend dependencies and start development server
echo "📦 Installing frontend dependencies..."
if command -v npm &> /dev/null; then
    npm install
    echo "✅ Frontend dependencies installed"
    echo "🌐 Starting frontend development server..."
    echo "   You can start the frontend with: npm start"
else
    echo "⚠️ npm not found. Please install Node.js to run the frontend."
fi

echo ""
echo "🎉 TrueLens setup complete!"
echo ""
echo "🌐 Access points:"
echo "   Frontend (dev):     http://localhost:3000"
echo "   Backend API:        http://localhost:8000"
echo "   API Documentation:  http://localhost:8000/docs"
echo "   ML Engine:          http://localhost:8001"
echo ""
echo "👤 Default accounts:"
echo "   Admin:  admin@truelens.ai / admin123"
echo "   User:   user@truelens.ai / password123"
echo "   Expert: expert@truelens.ai / expert123"
echo ""
echo "🛠️ Development commands:"
echo "   Start all services:     docker-compose -f docker-compose.dev.yml up -d"
echo "   Stop all services:      docker-compose -f docker-compose.dev.yml down"
echo "   View logs:              docker-compose -f docker-compose.dev.yml logs -f"
echo "   Start frontend:         npm start"
echo ""
echo "📚 For more information, see README.md"
