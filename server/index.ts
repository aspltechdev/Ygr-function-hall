// Simple static development server
import { spawn } from "child_process";

console.log("🚀 Starting YGR Function Hall static development...");

// Start Vite dev server directly
const viteProcess = spawn('npx', ['vite', '--config', 'vite.config.static.ts', '--host', '0.0.0.0', '--port', '5000'], {
  cwd: process.cwd(),
  stdio: 'inherit'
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