#!/usr/bin/env node

/**
 * Autoscale deployment script for Replit
 * This script prepares the build for autoscale deployment by:
 * 1. Building both client and server code
 * 2. Ensuring proper file structure for Express server
 * 3. Verifying all dependencies are in place
 */

import { execSync } from 'child_process';
import fs from 'fs';
import path from 'path';

console.log('🚀 Preparing autoscale deployment...');

try {
  // Build the client application
  console.log('📦 Building client application...');
  execSync('vite build', { stdio: 'inherit' });
  
  // Build the server application
  console.log('🖥️  Building server application...');
  execSync('esbuild server/index.ts --platform=node --packages=external --bundle --format=esm --outdir=dist', { stdio: 'inherit' });
  
  const distPath = path.resolve('dist');
  const distPublicPath = path.resolve('dist', 'public');
  const serverPath = path.join(distPath, 'index.js');
  
  // Verify server bundle exists
  if (!fs.existsSync(serverPath)) {
    throw new Error('Server bundle not found at dist/index.js');
  }
  
  // Verify client files exist
  if (!fs.existsSync(distPublicPath)) {
    throw new Error('Client files not found at dist/public/');
  }
  
  const indexHtmlPath = path.join(distPublicPath, 'index.html');
  if (!fs.existsSync(indexHtmlPath)) {
    throw new Error('index.html not found in dist/public/');
  }
  
  console.log('✅ Autoscale deployment ready!');
  console.log('📋 Deployment summary:');
  console.log('   - Server bundle: dist/index.js');
  console.log('   - Client files: dist/public/');
  console.log('   - Entry point: dist/index.js');
  console.log('   - Ready for autoscale deployment');
  
} catch (error) {
  console.error('❌ Autoscale deployment preparation failed:', error.message);
  process.exit(1);
}