#!/usr/bin/env node

/**
 * Static deployment script for Replit
 * This script prepares the build for static deployment by:
 * 1. Building the client-side application
 * 2. Moving files from dist/public to dist/ 
 * 3. Creating necessary rewrite rules for SPA routing
 */

import { execSync } from 'child_process';
import fs from 'fs';
import path from 'path';

console.log('🚀 Preparing static deployment...');

try {
  const distPublicPath = path.resolve('dist', 'public');
  const distPath = path.resolve('dist');
  
  // Clean any existing dist files first
  if (fs.existsSync(distPath)) {
    console.log('🧹 Cleaning existing dist directory...');
    fs.rmSync(distPath, { recursive: true, force: true });
  }
  
  // Try building with static-optimized config first
  try {
    console.log('📦 Building application with static configuration...');
    execSync('vite build --config vite.static.config.ts', { stdio: 'inherit' });
  } catch (error) {
    // Fallback to default build if static config fails
    console.log('⚠️  Static config failed, using default build...');
    execSync('vite build', { stdio: 'inherit' });
    
    // Check if dist/public exists and move files if needed
    if (fs.existsSync(distPublicPath)) {
      console.log('📁 Moving files from dist/public to dist/...');
      
      // Read all files from dist/public
      const files = fs.readdirSync(distPublicPath);
      
      // Move each file to dist/
      files.forEach(file => {
        const sourcePath = path.join(distPublicPath, file);
        const destPath = path.join(distPath, file);
        
        if (fs.existsSync(destPath)) {
          fs.rmSync(destPath, { recursive: true, force: true });
        }
        
        if (fs.statSync(sourcePath).isDirectory()) {
          fs.cpSync(sourcePath, destPath, { recursive: true });
        } else {
          fs.copyFileSync(sourcePath, destPath);
        }
        
        console.log(`  ✅ Moved ${file}`);
      });
      
      // Remove the now-empty dist/public directory
      fs.rmSync(distPublicPath, { recursive: true, force: true });
      console.log('🗑️  Removed dist/public directory');
    }
  }
  
  // Create _redirects file for SPA routing
  const redirectsContent = `/*    /index.html   200`;
  fs.writeFileSync(path.join(distPath, '_redirects'), redirectsContent);
  console.log('🔀 Created _redirects file for SPA routing');
  
  // Verify index.html exists in dist/
  const indexPath = path.join(distPath, 'index.html');
  if (fs.existsSync(indexPath)) {
    console.log('✅ Static deployment ready! index.html is in dist/');
    console.log('📋 Deployment summary:');
    console.log('   - Client files: dist/');
    console.log('   - SPA routing: _redirects file created');
    console.log('   - Ready for static deployment');
  } else {
    throw new Error('index.html not found in dist/ after build');
  }
  
} catch (error) {
  console.error('❌ Static deployment preparation failed:', error.message);
  process.exit(1);
}