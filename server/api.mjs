import express from 'express';
import crimeRouter from './routers/crimeRouter.js';
import povertyRouter from './routers/povertyRouter.js';
import swaggerUi from 'swagger-ui-express';
import swaggerJSDoc from 'swagger-jsdoc';
import path from 'path';
import { fileURLToPath } from 'url';
import compression from 'compression';
const app = express();

app.use(compression());
const cache = new Map();

// Set app.cache so it can be mocked for testing
app.cache = cache;
app.povertyCache = povertyRouter.cache;
app.crimeCache = crimeRouter.cache;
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
// https://web.dev/articles/codelab-http-cache
app.use(express.static('../client/dist', {
  etag: true,
  lastModified: true,
  setHeaders: (res, path) => {
    // No real need for regex since we only have a single HTML file
    if (path.endsWith('.html')) {
      res.setHeader('Cache-Control', 'no-cache');
    } else if (path.includes('/assets/') || path.includes('.png')) {
      res.setHeader('Cache-Control', 'max-age=31536000');
    }
  },
}));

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
  // Check if the coordinates are already in the cache
  if(cache.has(req.params.address)) {
    return res.json(cache.get(req.params.address));
  }
  try {
    const address = req.params.address;
    // Set to app.getCoordinates so it can be mocked for testing
    const coords = await app.getCoordinates(address);
    // Coordinates are in [longitude, latitude] format by default
    // Reverse to [latitude, longitude] because Leaflet expects that format
    const reversedCoords = coords.reverse();
    cache.set(address, reversedCoords);
    res.json(reversedCoords);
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

// Boroughs that are included in the analysis
const boroughNames = [
  'Ahuntsic-Cartierville',
  'Anjou',
  'Côte-des-Neiges—Notre-Dame-de-Grâce',
  'Lachine',
  'LaSalle',
  'Plateau-Mont-Royal',
  'Sud-Ouest',
  'L\'Île-Bizard—Sainte-Geneviève',
  'Mercier—Hochelaga-Maisonneuve',
  'Montréal-Nord',
  'Outremont',
  'Pierrefonds-Roxboro',
  'Rivière-des-Prairies—Pointe-aux-Trembles',
  'Rosemont—La Petite-Patrie',
  'Saint-Laurent',
  'Saint-Léonard',
  'Verdun',
  'Ville-Marie',
  'Villeray—Saint-Michel—Parc-Extension'
];

/**
 * @swagger
 * /boroughs:
 *  get:
 *     summary: Get Montreal borough boundaries
 *     description: >
 *       Uses the [Open North Represent Civic Information API](https://represent.opennorth.ca)
 *       and returns a list of Montreal boroughs with their `simple_shape` geometry.
 *     responses:
 *       200:
 *         description: Successfully retrieved filtered borough boundaries
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   name:
 *                     type: string
 *                     description: Name of the borough
 *                   simple_shape:
 *                     type: object
 *                     description: GeoJSON geometry of the borough
 *                     example:
 *                       type: "MultiPolygon"
 *                       coordinates:
 *                         - - - [ -73.567, 45.501 ]
 *                           - [ -73.566, 45.502 ]
 *       500:
 *         description: Failed to fetch boundaries
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 *                   example: Failed to fetch boundaries
 */
app.get('/boundaries', async (req, res) => {
  if(cache.has('boundaries')) {
    return res.json(cache.get('boundaries'));
  }
  try {
    // Set to app.getBoundaries so it can be mocked for testing
    const filteredBoroughs = await app.getBoundaries();
    if(filteredBoroughs.length === 0) {
      throw new Error('No boroughs found');
    }
    if(filteredBoroughs.length !== boroughNames.length) {
      throw new Error('Not all boroughs found');
    }
    cache.set('boundaries', filteredBoroughs);
    res.json(filteredBoroughs);
  } catch (error) {
    console.error('Error fetching boundaries:', error);
    res.status(500).json({ error: error.message });
  }
});

/**
 * This function fetches the boroughs from the Open North Represent Civic Information API
 * @returns The list of filtered boroughs with their `simple_shape` geometry
 */
async function getBoundaries() {
  const response = await fetch('https://represent.opennorth.ca/boundaries/montreal-boroughs-and-districts/simple_shape');
  if(!response.ok) {
    throw new Error(`Open North Represent Civic API request failed with status ${response.status}`);
  }
  const data = await response.json();
  const boroughs = data['objects'];
  const filteredBoroughs = boroughs.filter((b) => boroughNames.includes(b.name));
  return filteredBoroughs;
}

// Set for testing purposes
app.getBoundaries = getBoundaries;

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