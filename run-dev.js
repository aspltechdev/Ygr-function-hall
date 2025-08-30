import { spawn } from 'child_process';
import path from 'path';

console.log('🚀 Starting YGR Function Hall full-stack application...');

// Start both servers using concurrently
const proc = spawn('npx', [
  'concurrently',
  '-n', 'API,Frontend',
  '-c', 'blue,green',
  'NODE_ENV=development tsx server/index.ts',
  'vite --config vite.config.ts'
], {
  stdio: 'inherit',
  shell: true
});

proc.on('exit', (code) => {
  console.log(`Development servers exited with code ${code}`);
  process.exit(code);
});

process.on('SIGINT', () => {
  console.log('\n🛑 Shutting down development servers...');
  proc.kill('SIGINT');
});