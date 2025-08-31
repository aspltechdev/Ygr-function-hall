import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import { spawn } from 'child_process';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'YGR Function Hall API is running' });
});

// API routes placeholder
app.get('/api/bookings', (req, res) => {
  res.json({ bookings: [] });
});

// In development, let Vite handle the frontend
if (process.env.NODE_ENV === 'production') {
  // Serve static files from the client build
  app.use(express.static(path.join(__dirname, '../dist/public')));
  
  // Handle React routing - send all non-API requests to index.html
  app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, '../dist/public/index.html'));
  });
}

app.listen(PORT, () => {
  console.log(`YGR Function Hall server running on port ${PORT}`);
  
  if (process.env.NODE_ENV === 'development') {
    console.log('Starting Vite dev server...');
    
    // Start Vite dev server on port 5000 with allowed hosts
    const viteProcess = spawn('npx', ['vite', '--host', '0.0.0.0', '--port', '5000', '--config', 'vite.dev.config.ts'], {
      cwd: path.join(__dirname, '..'),
      stdio: 'inherit',
      env: { 
        ...process.env, 
        VITE_ALLOWED_HOSTS: 'all'
      }
    });
    
    viteProcess.on('error', (err) => {
      console.error('Failed to start Vite dev server:', err);
    });
    
    // Handle cleanup
    process.on('SIGINT', () => {
      viteProcess.kill();
      process.exit();
    });
    
    console.log('Frontend will be available at http://localhost:5000');
  }
});