import 'dotenv/config';
import express from 'express';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import helmet from 'helmet';
import mongoose from 'mongoose';
import authRoutes from './routes/auth.routes.js';
import leadRoutes from './routes/lead.routes.js';

const app = express();

app.use(helmet());
app.use(express.json());
app.use(cookieParser());

// CORS with credentials (replace with your Vercel frontend URL)
console.log(process.env.CLIENT_ORIGIN)
app.use(cors({
  origin: process.env.CLIENT_ORIGIN, // e.g. https://erino-lms.vercel.app
  credentials: true
}));

// DB
mongoose.connect(process.env.MONGODB_URI, { dbName: process.env.DB_NAME || 'erino_lms' })
  .then(() => console.log('Mongo connected'))
  .catch((e) => { console.error(e); process.exit(1); });

// Routes
app.use('/auth', authRoutes);
app.use('/leads', leadRoutes);

// Health
app.get('/', (_req, res) => res.json({ ok: true }));

// 404 + error handler
app.use((req, res) => res.status(404).json({ message: 'Not Found' }));
app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(err.status || 500).json({ message: err.message || 'Server Error' });
});

const port = process.env.PORT || 8080;
app.listen(port, () => console.log('Server on :', port));
