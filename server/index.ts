// For development, we just run Vite directly since this is primarily a frontend React app
// The Express server will be added later when backend functionality is needed

import { exec } from 'child_process';

console.log('Starting YGR Function Hall website...');
console.log('Running Vite development server on port 5000');

// Run Vite dev server
const viteCommand = 'npx vite --host 0.0.0.0 --port 5000';
const viteProcess = exec(viteCommand, { cwd: process.cwd() });

viteProcess.stdout?.on('data', (data) => {
  console.log(data.toString());
});

viteProcess.stderr?.on('data', (data) => {
  console.error(data.toString());
});

viteProcess.on('close', (code) => {
  console.log(`Vite process exited with code ${code}`);
});

// Handle cleanup
process.on('SIGINT', () => {
  viteProcess.kill();
  process.exit();
});