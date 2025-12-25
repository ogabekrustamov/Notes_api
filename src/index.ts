
import express, { Application } from 'express';
import path from 'path';
import noteRoutes from './routes/noteRoutes';
import { notFoundHandler, globalErrorHandler } from './middleware/errorHandler';

const app: Application = express();
const PORT = 3000;

// Middleware to parse JSON bodies 
app.use(express.json());

// Serve static files from public folder
app.use(express.static(path.join(__dirname, '../public')));

// API Welcome route
app.get('/api', (req, res) => {
  res.json({ 
    message: 'Welcome to Notes API!',
    version: '1.0.0',
    endpoints: {
      getAllNotes: 'GET /notes',
      getNoteById: 'GET /notes/:id',
      createNote: 'POST /notes',
      updateNote: 'PUT /notes/:id',
      deleteNote: 'DELETE /notes/:id'
    },
    features: {
      pagination: 'GET /notes?page=1&limit=10',
      search: 'GET /notes?search=keyword',
      combined: 'GET /notes?search=keyword&page=1&limit=5'
    }
  });
});


app.use('/notes', noteRoutes);


app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/index.html'));
});

// 404 handler 
app.use(notFoundHandler);

// Global error handler 
app.use(globalErrorHandler);

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
  console.log(`API available at http://localhost:${PORT}/api`);
  console.log(`Frontend available at http://localhost:${PORT}`);
});