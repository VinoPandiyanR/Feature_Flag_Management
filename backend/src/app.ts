import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import authRoutes from './routes/auth.routes';
import organizationRoutes from './routes/organization.routes';
import featureRoutes from './routes/feature.routes';
import { errorHandler } from './utils/response';

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.get('/health', (_req, res) => {
  res.json({ success: true, message: 'API is running' });
});

app.use('/auth', authRoutes);
app.use('/organizations', organizationRoutes);
app.use('/features', featureRoutes);

app.use(errorHandler);

export default app;
