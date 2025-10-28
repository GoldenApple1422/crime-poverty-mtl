import express from 'express';
import crimeRouter from './routers/crimeRouter.js';
import povertyRouter from './routers/povertyRouter.js';

const app = express();

// Serve static files from the public directory
app.use(express.static('../client/dist'));

// Mount all API routes under /api
app.use('/api/crimes', crimeRouter);
app.use('/api/poverty', povertyRouter);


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


// Graceful shutdown on SIGTERM
process.on('SIGTERM', () => {
  server.close(() => {
    console.log('Server closed gracefully.');
  });
});

export default app;