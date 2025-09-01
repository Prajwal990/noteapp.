import express from 'express';
import bodyParser from 'body-parser';
import cors from 'cors';
import { createConnection } from 'mysql2/promise';
import authRoutes from './routes/authRoutes';
import notesRoutes from './routes/notesRoutes';
import sequelize from './database';

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Database connection and model sync
sequelize.authenticate()
  .then(() => {
    console.log('Database connected successfully');
    return sequelize.sync(); // Sync all models
  })
  .then(() => {
    // Start the server
    app.listen(PORT, () => {
      console.log(`Server is running on http://localhost:${PORT}`);
    });
  })
  .catch((error) => {
    console.error('Database connection failed:', error);
  });

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/notes', notesRoutes);