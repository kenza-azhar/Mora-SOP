import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { initNeonDatabase } from './src/server/db.js';
import { createApiApp } from './src/server/app.js';

const app = createApiApp();
const PORT = 3000;

async function startServer() {
  await initNeonDatabase();

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[Server] Aplikasi MORA & SOP Full-Stack berjalan di port ${PORT}`);
  });
}

startServer();
