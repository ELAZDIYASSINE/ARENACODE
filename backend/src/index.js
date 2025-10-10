import 'dotenv/config';
import express from 'express';
import http from 'http';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import mongoose from 'mongoose';
import { Server } from 'socket.io';
import swaggerUi from 'swagger-ui-express';
import YAML from 'yamljs';
import authRoutes from './routes/auth.js';
import { requireAuth } from './middleware/auth.js';
import challengesRoutes from './routes/challenges.js';
import submissionsRoutes from './routes/submissions.js';
import leaderboardRoutes from './routes/leaderboard.js';
import messagesRoutes from './routes/messages.js';
import { registerSocketHandlers } from './realtime/socket.js';

const PORT = process.env.PORT || 4000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/codearena';
const CORS_ORIGIN = process.env.CORS_ORIGIN || 'http://localhost:5173';

// DB
mongoose.set('strictQuery', true);
mongoose
  .connect(MONGO_URI)
  .then(() => console.log('[backend] MongoDB connected'))
  .catch((err) => console.error('[backend] MongoDB error:', err.message));

// App
const app = express();
// Relax CSP for Swagger UI assets
app.use(helmet({ contentSecurityPolicy: false, crossOriginResourcePolicy: false }));
app.use(cors({ origin: CORS_ORIGIN, credentials: true }));
app.use(express.json({ limit: '1mb' }));
app.use(morgan('dev'));

// Swagger
const swaggerDocument = YAML.load('./openapi.yaml');
app.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

// Health
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', time: new Date().toISOString() });
});

// Placeholder routes root
app.get('/api', (_req, res) => res.json({ message: 'CodeArena API' }));

// Auth routes
app.use('/api/auth', authRoutes);

// Protected example
app.get('/api/me', requireAuth, (req, res) => {
  res.json({ user: req.user });
});

// Domain routes
app.use('/api/challenges', challengesRoutes);
app.use('/api/submissions', submissionsRoutes);
app.use('/api/leaderboard', leaderboardRoutes);
app.use('/api/messages', messagesRoutes);

// Server + Socket.io
const server = http.createServer(app);
const io = new Server(server, { cors: { origin: CORS_ORIGIN } });
app.set('io', io);

io.on('connection', (socket) => {
  registerSocketHandlers(io, socket);
});

server.listen(PORT, () => {
  console.log(`[backend] listening on http://0.0.0.0:${PORT}`);
});
