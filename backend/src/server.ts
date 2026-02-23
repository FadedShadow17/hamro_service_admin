import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import { connectMongoDB, disconnectMongoDB } from './database/mongodb';
import { env } from './config/env';
import './models';
import adminRoutes from './routes/admin.routes';
import { errorHandler } from './middlewares/error-handler';

const app = express();

app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3001',
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
  allowedHeaders: ['Content-Type', 'Authorization'],
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.use('/api/admin', adminRoutes);

app.get('/', (req, res) => {
  res.json({ status: 'ok', service: 'hamro-service-admin-backend' });
});

app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok', message: 'Server is running' });
});

app.use(errorHandler);

async function startServer() {
  try {
    await connectMongoDB();
    app.listen(env.port, '0.0.0.0', () => {
      console.log(`Admin server is running on port ${env.port}`);
      console.log(`MongoDB connected to: ${env.mongodbUri}`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
}

process.on('SIGINT', async () => {
  console.log('\nShutting down gracefully...');
  await disconnectMongoDB();
  process.exit(0);
});

process.on('SIGTERM', async () => {
  console.log('\nShutting down gracefully...');
  await disconnectMongoDB();
  process.exit(0);
});

startServer();
