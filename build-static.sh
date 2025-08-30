#!/bin/bash
# Static build script for YGR Function Hall
echo "🏗️  Building YGR Function Hall for static deployment..."

# Clean previous build
rm -rf dist/

# Build static version
npx vite build --config vite.config.static.ts

# Copy redirects for SPA routing
cp _redirects dist/

echo "✅ Static build complete! Files ready in dist/"
echo "📁 Contents:"
ls -la dist/