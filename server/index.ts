// Static development server - runs Vite dev server for client-side only
import { spawn } from "child_process";

console.log("🚀 Starting YGR Function Hall static development server...");

// Start Vite dev server with development config that allows all hosts
const viteProcess = spawn('npx', ['vite', '--config', 'vite.config.dev.ts', '--host', '0.0.0.0', '--port', '5000', '--strictPort'], {
  cwd: process.cwd(),
  stdio: 'inherit',
  env: {
    ...process.env,
    VITE_HOST: '0.0.0.0'
  }
});

viteProcess.on('error', (error) => {
  console.error('❌ Failed to start development server:', error);
  process.exit(1);
});

// Handle graceful shutdown
process.on('SIGINT', () => {
  console.log('\n🛑 Shutting down development server...');
  viteProcess.kill();
  process.exit(0);
});

process.on('SIGTERM', () => {
  viteProcess.kill();
  process.exit(0);
});