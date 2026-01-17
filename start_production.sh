#!/bin/bash

# Ensure we are in the script's directory
cd "$(dirname "$0")"

echo "Checking for frontend build..."
if [ ! -d "frontend/build" ]; then
    echo "Frontend build not found. Building..."
    cd frontend
    npm install
    npm run build
    cd ..
fi

echo "Starting Backend in Production Mode..."
export NODE_ENV=production
# Use existing .env values if needed, but NODE_ENV must be production to serve static files
cd backend
npm install
npm start
