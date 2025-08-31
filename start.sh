#!/bin/bash
echo "Starting YGR Function Hall Website..."
echo "Node.js version: $(node --version)"
echo "NPM version: $(npm --version)"
echo "Environment: ${NODE_ENV:-development}"

# Set development environment
export NODE_ENV=development

# Start the application
echo "Running npm run dev..."
npm run dev