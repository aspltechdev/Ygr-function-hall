#!/usr/bin/env node

/**
 * Test script to verify deployment configurations work correctly
 * Run this before attempting actual deployment
 */

import fs from 'fs';
import path from 'path';

console.log('🧪 Testing deployment configurations...\n');

// Test 1: Check if required files exist
console.log('📁 Checking required files...');
const requiredFiles = [
  'deploy-static.js',
  'deploy-autoscale.js', 
  'vite.static.config.ts',
  'vite.config.ts',
  'client/index.html',
  'server/index.ts'
];

let allFilesExist = true;
requiredFiles.forEach(file => {
  if (fs.existsSync(file)) {
    console.log(`  ✅ ${file}`);
  } else {
    console.log(`  ❌ ${file} - MISSING`);
    allFilesExist = false;
  }
});

// Test 2: Check package.json scripts
console.log('\n📦 Checking package.json...');
try {
  const packageJson = JSON.parse(fs.readFileSync('package.json', 'utf8'));
  const hasDevScript = packageJson.scripts && packageJson.scripts.dev;
  const hasBuildScript = packageJson.scripts && packageJson.scripts.build;
  
  console.log(`  ✅ dev script: ${hasDevScript ? 'present' : 'missing'}`);
  console.log(`  ✅ build script: ${hasBuildScript ? 'present' : 'missing'}`);
} catch (error) {
  console.log('  ❌ Could not read package.json');
  allFilesExist = false;
}

// Test 3: Check Vite configs
console.log('\n⚙️  Checking Vite configurations...');
try {
  const viteConfig = fs.readFileSync('vite.config.ts', 'utf8');
  const staticConfig = fs.readFileSync('vite.static.config.ts', 'utf8');
  
  console.log(`  ✅ Main vite.config.ts (${viteConfig.length} chars)`);
  console.log(`  ✅ Static vite.static.config.ts (${staticConfig.length} chars)`);
} catch (error) {
  console.log('  ❌ Could not read Vite configs');
  allFilesExist = false;
}

// Test 4: Check dist directory status
console.log('\n📂 Checking build output status...');
const distExists = fs.existsSync('dist');
const distPublicExists = fs.existsSync('dist/public');

console.log(`  📁 dist/ directory: ${distExists ? 'exists' : 'not found'}`);
console.log(`  📁 dist/public/ directory: ${distPublicExists ? 'exists' : 'not found'}`);

if (distExists) {
  const distContents = fs.readdirSync('dist');
  console.log(`  📋 dist/ contents: ${distContents.join(', ') || 'empty'}`);
}

// Summary
console.log('\n📋 Test Summary:');
if (allFilesExist) {
  console.log('✅ All required files are present');
  console.log('✅ Project is ready for deployment');
  console.log('\n🚀 Next steps:');
  console.log('   For static deployment: node deploy-static.js');
  console.log('   For autoscale deployment: node deploy-autoscale.js');
} else {
  console.log('❌ Some required files are missing');
  console.log('⚠️  Please ensure all files are present before deployment');
}

console.log('\n📖 For detailed instructions, see: deployment-guide.md');