#!/bin/bash
# ============================================
# MongoDB Atlas API Showcase — Quick Start
# ============================================
# This script installs dependencies and starts the application.
# Your credentials are NEVER stored in this project or sent anywhere
# other than directly to the MongoDB Atlas API (cloud.mongodb.com).

set -e

echo ""
echo "╔══════════════════════════════════════════════════════════╗"
echo "║      MongoDB Atlas API Showcase — Starting Up...        ║"
echo "╠══════════════════════════════════════════════════════════╣"
echo "║  🔒 Security: All credentials stay on YOUR machine.     ║"
echo "║  No data is sent to any third party — only to Atlas.    ║"
echo "╚══════════════════════════════════════════════════════════╝"
echo ""

# Check Node.js
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 18+ from https://nodejs.org"
    exit 1
fi

NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 18 ]; then
    echo "❌ Node.js 18+ is required. You have $(node -v). Please upgrade from https://nodejs.org"
    exit 1
fi

echo "✅ Node.js $(node -v) detected"
echo ""

# Install dependencies
echo "📦 Installing dependencies..."
npm install --silent 2>/dev/null
cd backend && npm install --silent 2>/dev/null && cd ..
cd frontend && npm install --silent 2>/dev/null && cd ..
echo "✅ Dependencies installed"
echo ""

# Start the application
echo "🚀 Starting the application..."
echo ""
echo "   Frontend: http://localhost:5173"
echo "   Backend:  http://localhost:3001"
echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "  Open http://localhost:5173 in your browser to get started"
echo "  Press Ctrl+C to stop the application"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""

npm run dev
