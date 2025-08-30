import express, { Request, Response } from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// API routes for development/production
app.get('/api/health', (req: Request, res: Response) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Booking inquiry endpoint (placeholder)
app.post('/api/booking-inquiries', (req: Request, res: Response) => {
  console.log('Booking inquiry received:', req.body);
  res.json({ 
    success: true, 
    message: 'Booking inquiry received',
    id: Date.now().toString()
  });
});

// In development, serve a simple message and redirect to Vite dev server
if (process.env.NODE_ENV === 'development') {
  app.get('/', (req: Request, res: Response) => {
    res.send(`
      <!DOCTYPE html>
      <html>
      <head>
        <title>YGR Function Hall - Starting...</title>
        <meta http-equiv="refresh" content="3;url=http://localhost:3000">
      </head>
      <body style="font-family: Arial; text-align: center; padding: 50px;">
        <h1>🏛️ YGR Function Hall</h1>
        <p>Frontend is starting... You will be redirected automatically.</p>
        <p>If not redirected, <a href="http://localhost:3000">click here</a></p>
        <script>
          setTimeout(() => {
            window.location.href = 'http://localhost:3000';
          }, 2000);
        </script>
      </body>
      </html>
    `);
  });
  
  // Start Vite dev server on port 3000
  import('vite').then(async ({ createServer }) => {
    const vite = await createServer({
      configFile: path.resolve(__dirname, '../vite.config.ts'),
      server: { port: 3000, host: '0.0.0.0' },
    });
    await vite.listen();
    console.log('🎨 Frontend running on http://0.0.0.0:3000');
  });
  
  console.log('Development mode: API on port 5000, Frontend on port 3000');
} else {
  // In production, serve static files
  const distPath = path.resolve(__dirname, '../dist/public');
  app.use(express.static(distPath));
  
  // Serve index.html for all other routes (SPA)
  app.get('*', (req: Request, res: Response) => {
    res.sendFile(path.join(distPath, 'index.html'));
  });
}

app.listen(PORT, '0.0.0.0', () => {
  console.log(`🚀 Server running on http://0.0.0.0:${PORT}`);
  console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
});