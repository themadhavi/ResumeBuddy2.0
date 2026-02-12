#!/bin/bash

echo "================================================"
echo "  ResumeTailor - Setup Script                  "
echo "================================================"
echo ""

# Check Node.js
if ! command -v node &> /dev/null; then
    echo "❌ Node.js not found. Please install Node.js from https://nodejs.org/"
    exit 1
fi

echo "✅ Node.js found: $(node --version)"
echo "✅ npm found: $(npm --version)"
echo ""

# Setup Server
echo "📦 Setting up server..."
cd server || exit

if [ ! -f .env ]; then
    cp .env.example .env
    echo "⚠️  Created .env file. Please add your ANTHROPIC_API_KEY"
fi

npm install
echo "✅ Server dependencies installed"
echo ""

# Setup Client
echo "📦 Setting up client..."
cd ../client || exit
npm install
echo "✅ Client dependencies installed"
echo ""

echo "================================================"
echo "  Setup Complete! 🎉                           "
echo "================================================"
echo ""
echo "Next steps:"
echo "  1. Edit server/.env and add your Anthropic API key"
echo "     Get one from: https://console.anthropic.com/"
echo ""
echo "  2. Start the backend server:"
echo "     cd server && npm start"
echo ""
echo "  3. In a new terminal, start the frontend:"
echo "     cd client && npm start"
echo ""
echo "  4. Open http://localhost:3000 in your browser"
echo ""
