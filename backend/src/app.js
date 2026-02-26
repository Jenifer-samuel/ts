import express from 'express';
import cors from 'cors';
import authRoutes from './routes/authRoutes.js';
import memoryRoutes from './routes/memoryRoutes.js';

export function createApp() {
  const app = express();
  app.use(cors());
  app.use(express.json({ limit: '2mb' }));

  app.get('/health', (_req, res) => res.json({ ok: true }));
  app.use('/api/auth', authRoutes);
  app.use('/api/memories', memoryRoutes);

  app.use((err, _req, res, _next) => {
    console.error(err);
    res.status(500).json({ message: 'Internal server error', detail: err.message });
  });

  return app;
}
