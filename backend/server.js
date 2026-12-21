import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { APP_CONFIG } from './config/appConfig.js';
import { apiRouter } from './routes/api.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const DIST_DIR = path.join(ROOT_DIR, 'dist');
const PUBLIC_DIR = path.join(ROOT_DIR, 'public');

const app = express();

app.disable('x-powered-by');
app.use(express.json({ limit: '100kb' }));

// Baseline security headers
app.use((_req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  next();
});

// Force attachment download headers for PDF (?download=1) and project ZIP
app.use((req, res, next) => {
  if (!req.url) return next();
  const parsed = new URL(req.url, 'http://localhost');
  if (parsed.pathname === '/Fit_Buddy_Project.zip') {
    res.setHeader('Content-Type', 'application/zip');
    res.setHeader('Content-Disposition', 'attachment; filename="Fit_Buddy_Project.zip"');
    res.setHeader('Cache-Control', 'no-store');
  } else if (
    parsed.pathname === '/Fit_Buddy_Project_Report.pdf' &&
    parsed.searchParams.get('download') === '1'
  ) {
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', 'attachment; filename="Fit_Buddy_Project_Report.pdf"');
    res.setHeader('Cache-Control', 'no-store');
  }
  next();
});

// Backend REST API routes
app.use('/api', apiRouter);

async function startServer() {
  if (!APP_CONFIG.isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      root: ROOT_DIR,
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    if (fs.existsSync(DIST_DIR)) {
      app.use(express.static(DIST_DIR));
    } else if (fs.existsSync(PUBLIC_DIR)) {
      app.use(express.static(PUBLIC_DIR));
    }
    app.get('*', (_req, res) => {
      const indexHtml = path.join(DIST_DIR, 'index.html');
      if (fs.existsSync(indexHtml)) {
        return res.sendFile(indexHtml);
      }
      return res.sendFile(path.join(ROOT_DIR, 'index.html'));
    });
  }

  // Centralized error handler
  app.use((err, _req, res, _next) => {
    console.error('Server error:', err);
    res.status(500).json({ error: 'Internal server error.' });
  });

  app.listen(APP_CONFIG.port, APP_CONFIG.host, () => {
    console.log(`Fit Buddy server running on http://localhost:${APP_CONFIG.port} (${APP_CONFIG.nodeEnv})`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start Fit Buddy server:', err);
  process.exit(1);
});
