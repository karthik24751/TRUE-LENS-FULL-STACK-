#!/bin/bash

# TrueLens Backup Script
# Creates backups of database and important files

set -e

echo "💾 TrueLens Backup Script"
echo "========================="

# Configuration
BACKUP_DIR="./backups/$(date +%Y%m%d_%H%M%S)"
RETENTION_DAYS=30

# Create backup directory
mkdir -p "$BACKUP_DIR"

echo "📁 Backup directory: $BACKUP_DIR"

# Database backup
echo "🗄️ Backing up database..."
if docker-compose ps mysql | grep -q "Up"; then
    docker-compose exec -T mysql mysqldump \
        -u root \
        --password=truelens_root_password \
        --single-transaction \
        --routines \
        --triggers \
        truelens_db > "$BACKUP_DIR/database.sql"
    echo "✅ Database backup completed"
else
    echo "⚠️ MySQL container not running, skipping database backup"
fi

# Configuration backup
echo "⚙️ Backing up configuration files..."
config_files=(
    "docker-compose.yml"
    "nginx/nginx.conf"
    "backend/.env"
    ".env"
)

for file in "${config_files[@]}"; do
    if [ -f "$file" ]; then
        cp "$file" "$BACKUP_DIR/"
        echo "✅ Backed up $file"
    else
        echo "⚠️ Configuration file not found: $file"
    fi
done

# SSL certificates backup
if [ -d "nginx/ssl" ]; then
    cp -r nginx/ssl "$BACKUP_DIR/"
    echo "✅ Backed up SSL certificates"
fi

# Application logs backup
echo "📋 Backing up application logs..."
if docker-compose ps | grep -q "Up"; then
    docker-compose logs --no-color > "$BACKUP_DIR/application.log" 2>&1
    echo "✅ Application logs backed up"
fi

# Create backup archive
echo "📦 Creating backup archive..."
cd "$(dirname "$BACKUP_DIR")"
tar -czf "$(basename "$BACKUP_DIR").tar.gz" "$(basename "$BACKUP_DIR")"
rm -rf "$(basename "$BACKUP_DIR")"
echo "✅ Backup archive created: $(basename "$BACKUP_DIR").tar.gz"

# Cleanup old backups
echo "🧹 Cleaning up old backups (older than $RETENTION_DAYS days)..."
find ./backups -name "*.tar.gz" -type f -mtime +$RETENTION_DAYS -delete
echo "✅ Old backups cleaned up"

# Backup verification
archive_path="./backups/$(basename "$BACKUP_DIR").tar.gz"
if [ -f "$archive_path" ]; then
    size=$(du -h "$archive_path" | cut -f1)
    echo ""
    echo "🎉 Backup completed successfully!"
    echo "📁 Archive: $archive_path"
    echo "📏 Size: $size"
    echo ""
    echo "🔄 To restore from this backup:"
    echo "   1. Extract: tar -xzf $archive_path"
    echo "   2. Restore database: mysql < database.sql"
    echo "   3. Copy configuration files back to their locations"
else
    echo "❌ Backup failed - archive not created"
    exit 1
fi
