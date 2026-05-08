#!/bin/bash

# GSA Master - Startup Script
# This script starts the GSA Master application

set -e

echo "🚀 Starting GSA Master..."

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Error: Node.js is not installed"
    echo "Please install Node.js 14.0.0 or higher"
    exit 1
fi

# Check Node.js version
NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 14 ]; then
    echo "❌ Error: Node.js version must be 14.0.0 or higher"
    echo "Current version: $(node -v)"
    exit 1
fi

# Check if .env file exists
if [ ! -f .env ]; then
    echo "⚠️  Warning: .env file not found"
    echo "Creating .env from .env.example..."
    if [ -f .env.example ]; then
        cp .env.example .env
        echo "✅ Created .env file"
        echo "⚠️  Please update .env with your configuration"
    else
        echo "❌ Error: .env.example not found"
        exit 1
    fi
fi

# Create data directories if they don't exist
echo "📁 Checking data directories..."
mkdir -p data/video-library/uploaded
mkdir -p data/video-library/dubbed
mkdir -p data/video-library/dubbed-backup
mkdir -p logs
echo "✅ Data directories ready"

# Check if PM2 is installed
if command -v pm2 &> /dev/null; then
    echo "🔄 Starting with PM2..."
    pm2 start server.js --name gsa-master
    pm2 save
    echo "✅ Application started with PM2"
    echo "📊 View status: pm2 status"
    echo "📝 View logs: pm2 logs gsa-master"
else
    echo "⚠️  PM2 not found, starting with Node.js..."
    echo "💡 Tip: Install PM2 for production: npm install -g pm2"
    node server.js
fi
