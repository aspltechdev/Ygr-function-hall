// Static server - serves pre-built files directly without host restrictions
import http from 'http';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = 5000;

console.log("🚀 Starting YGR Function Hall static server...");

const server = http.createServer((req, res) => {
  // Handle CORS and allow all hosts
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  let filePath = req.url === '/' ? '/index.html' : req.url;
  let extname = path.extname(filePath);
  let contentType = 'text/html';
  
  switch (extname) {
    case '.js': contentType = 'text/javascript'; break;
    case '.css': contentType = 'text/css'; break;
    case '.json': contentType = 'application/json'; break;
    case '.png': contentType = 'image/png'; break;
    case '.jpg': contentType = 'image/jpg'; break;
    case '.jpeg': contentType = 'image/jpeg'; break;
    case '.webp': contentType = 'image/webp'; break;
    case '.ico': contentType = 'image/x-icon'; break;
    case '.svg': contentType = 'image/svg+xml'; break;
  }
  
  const staticPath = path.join(__dirname, "../dist");
  const fullPath = path.join(staticPath, filePath);
  
  fs.readFile(fullPath, (err, content) => {
    if (err) {
      if (err.code === 'ENOENT' && !extname) {
        // SPA routing - serve index.html for routes
        fs.readFile(path.join(staticPath, 'index.html'), (err, content) => {
          if (err) {
            res.writeHead(500);
            res.end('Server error');
          } else {
            res.writeHead(200, { 'Content-Type': 'text/html' });
            res.end(content, 'utf-8');
          }
        });
      } else {
        res.writeHead(404);
        res.end('File not found');
      }
    } else {
      res.writeHead(200, { 'Content-Type': contentType });
      res.end(content, 'utf-8');
    }
  });
});

server.listen(PORT, '0.0.0.0', () => {
  console.log('🎉 YGR Function Hall website is live!');
  console.log(`🌐 Website: http://localhost:${PORT}`);
  console.log('✨ All venue photos and galleries included');
  console.log('🔓 No host restrictions - accessible from any domain');
});