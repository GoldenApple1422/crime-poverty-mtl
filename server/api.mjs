import express from 'express';
import route from './routers/route.js';

const app = express();
const port = 3000;

// Serve static files from the public directory
app.use(express.static('../public'));

// Mount all API routes under /api
app.use('/api', route);

// 404 handler for unmatched routes
app.use((req, res) => {
  res.status(404).send(`Sorry, can't find that!`);
});

// Error handler for unexpected issues
// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  console.error('Unhandled error:', err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

// Start the server
const server = app.listen(port, () => {
  console.log(`Server listening at http://localhost:${port}`);
});

// Graceful shutdown on SIGTERM
process.on('SIGTERM', () => {
  server.close(() => {
    console.log('Server closed gracefully.');
  });
});

export default app;