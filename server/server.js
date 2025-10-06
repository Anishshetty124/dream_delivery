import dotenv from 'dotenv';
import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';

import authRoutes from './routes/auth.js';
import dreamRequestRoutes from './routes/dreamRequests.js';
import processDreams from './engine/dreamProcessor.js';

dotenv.config();
const app = express();
const PORT = process.env.PORT || 5001;

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB connected successfully.'))
  .catch(err => console.error('MongoDB connection error:', err));

app.use('/api/auth', authRoutes);
app.use('/api/dream-requests', dreamRequestRoutes);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  processDreams();
});