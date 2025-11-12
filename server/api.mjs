import express from 'express';
import crimeRouter from './routers/crimeRouter.js';
import povertyRouter from './routers/povertyRouter.js';
import swaggerUi from 'swagger-ui-express';
import swaggerJSDoc from 'swagger-jsdoc';
import path from 'path';
import { fileURLToPath } from 'url';
const app = express();

// app.js
const swaggerDefinition = {
  openapi: '3.0.0',
  info: {
    title: '520 Web Project',
    version: '1.0.0',
    description:
      'Backend API for a web application that explores the correlation between crime and poverty in Montreal.',
    license: {
      name: 'Licensed Under MIT',
      url: 'https://spdx.org/licenses/MIT.html',
    },
  },
  servers: [
    {
      url: 'http://localhost:3000',
      description: 'Development server',
    },
  ],
};
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const options = {
  swaggerDefinition,
  apis: [
    path.join(__dirname, 'routers', '*.js'),
    path.join(__dirname, 'api.mjs')
  ],
};

const swaggerSpec = swaggerJSDoc(options);

app.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Serve static files from the public directory
app.use(express.static('../client/dist'));

// Mount all API routes under /api
app.use('/api/crimes', crimeRouter);
app.use('/api/poverty', povertyRouter);

/**
 * @swagger
 * /coords/{address}:
 *   get:
 *     summary: Get geographic coordinates for a given address
 *     description: >
 *       Uses the [Nominatim OpenStreetMap API](https://nominatim.org/release-docs/develop/api/Search/)
 *       to fetch the coordinates of a given address in Montreal, Canada.  
 *       Coordinates are returned in `[latitude, longitude]` format (as required by Leaflet).
 *     parameters:
 *       - in: path
 *         name: address
 *         required: true
 *         description: Street address to geocode (e.g., "17 Strada Pictor Alexandru Romano, Bukarest")
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Coordinates successfully retrieved
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: number
 *               example: [45.508888, -73.561668]
 *       500:
 *         description: Failed to fetch coordinates from the Nominatim API
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 *                   example: Failed to fetch coordinates
 */
app.get('/coords/:address', async (req, res) => {
  try {
    const address = req.params.address;
    // Set to app.getCoordinates so it can be mocked for testing
    const coords = await app.getCoordinates(address);
    // Coordinates are in [longitude, latitude] format by default
    // Reverse to [latitude, longitude] because Leaflet expects that format
    res.json(coords.reverse());
  } catch (error) {
    console.error('Error fetching coordinates:', error);
    res.status(500).json({ error: 'Failed to fetch coordinates' });
  }
});

/**
 * Does a fetch request to the Nominatim API to get the coordinates for a given address
 * @param {string} address - The address to get the coordinates for
 * @returns The coordinates as [longitude, latitude]
 */
async function getCoordinates(address) {
  // https://developer.mozilla.org/
  // en-US/docs/Web/JavaScript/Reference/Global_Objects/encodeURIComponent
  const encodedAddress = encodeURIComponent(address);
  // https://stackoverflow.com/
  // questions/8180623/which-are-the-best-geo-coding-apis-available-for-free
  const baseUrl = 'https://nominatim.openstreetmap.org/search?country=Canada&city=Montreal';
  // https://nominatim.org/release-docs/develop/api/Search/#endpoint
  const additionalParams = `&format=geocodejson&street=${encodedAddress}&limit=1`;
  const response =
        await fetch(`${baseUrl}${additionalParams}`, {
          // https://operations.osmfoundation.org/policies/nominatim
          headers: {
            'User-Agent': '520-project-khayer-mian-tran/1.0'
          }
        });
  if(!response.ok) {
    throw new Error(`Nominatim API request failed with status ${response.status}`);
  }
  const results = await response.json();
  const coords = results['features'][0]['geometry']['coordinates'];
  return coords;
}

// Set for testing purposes
app.getCoordinates = getCoordinates;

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


export default app;