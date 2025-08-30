#!/usr/bin/env node

import { spawn } from 'child_process';

console.log('🚀 Starting YGR Function Hall development servers...');

// Start backend API server
const backend = spawn('tsx', ['server/index.ts'], {
  env: { ...process.env, NODE_ENV: 'development' },
  stdio: 'inherit'
});

// Start frontend Vite dev server  
const frontend = spawn('vite', [], {
  cwd: './client',
  stdio: 'inherit'
});

console.log('📍 Backend API: http://localhost:5000/api');
console.log('🌐 Frontend: http://localhost:5173');

// Handle cleanup
process.on('SIGINT', () => {
  console.log('\n🛑 Shutting down servers...');
  backend.kill();
  frontend.kill();
  process.exit();
});

backend.on('exit', () => {
  console.log('❌ Backend server stopped');
  frontend.kill();
  process.exit();
});

frontend.on('exit', () => {
  console.log('❌ Frontend server stopped');
  backend.kill();
  process.exit();
});