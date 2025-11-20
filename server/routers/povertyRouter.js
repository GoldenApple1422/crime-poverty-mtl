/* eslint-disable max-len */
import express from 'express';
const povertyRouter = express.Router();
import { db } from '../db/db.js';


const povertyCache = new Map();
povertyRouter.cache = povertyCache;

/**
 * @swagger
 * /income:
 *   get:
 *     summary: Retrieve income-related poverty data for all neighborhoods
 *     description: Returns a list of poverty records including 2021 data.
 *     responses:
 *       200:
 *         description: A JSON array of poverty records
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   Quart:
 *                     type: string
 *                     description: Name of the neighborhood
 *                   Population totale sous le SFR-ApI:
 *                     type: number
 *                     description: Total population under the SFR-ApI
 *       500:
 *         description: Internal server error
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 */
povertyRouter.get('/income', async (req, res, next) => {
  if (povertyCache.has('income')){
    return res.json(povertyCache.get('income'));
  }

  try {
    const poverty = await db.getPovertyIncomeData();
    const result = poverty.map(item => ({
      Quart: item.Quart,
      'Population totale sous le SFR-ApI': 
      item['Population totale sous le SFR-ApI'],
    }));
    povertyCache.set('income', result);
    res.json(result);
  } catch (err) {
    console.error('Error in /api/poverty/income:', err);
    next(err);
  }
});

/**
 * @swagger
 * /income/{neighborhood}:
 *   get:
 *     summary: Retrieve income-related poverty data for a specific neighborhood
 *     description: Returns poverty indicators for the selected neighborhood, including recent immigrants and Indigenous populations under SFR-ApI.
 *     parameters:
 *       - in: path
 *         name: neighborhood
 *         required: true
 *         schema:
 *           type: string
 *         description: Name of the neighborhood to filter by (e.g., "Ville-Marie", "Outremont")
 *     responses:
 *       200:
 *         description: A JSON object with poverty indicators for the specified neighborhood
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 Quart:
 *                   type: string
 *                   description: Name of the neighborhood
 *                 PB - Immigrantes récentes (2016 à 2021) sous le SFR-ApI:
 *                   type: number
 *                   description: Population of recent female immigrants under SFR-ApI
 *                 PR - Immigrantes récentes (2016 à 2021) sous le SFR-ApI:
 *                   type: number
 *                   description: Population of recent male immigrants under SFR-ApI
 *                 Personnes autochtones sous le SFR-ApI:
 *                   type: number
 *                   description: Indigenous population under SFR-ApI
 *       404:
 *         description: Neighborhood not found
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 *                   example: The neighbourhood does not exist
 *       500:
 *         description: Internal server error
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 */
povertyRouter.get('/income/:neighborhood', async (req, res, next) => {
  if (povertyCache.has(req.params.neighborhood + '-income')){
    return res.json(povertyCache.get(req.params.neighborhood + '-income'));
  }
  try {
    const neighborhoods = ['Anjou', 'Outremont', 'Pierrefonds-Roxboro',
      'Rivière-des-Prairies-Pointe-aux-Trembles', 'Rosemont-La Petite-Patrie',
      'Saint-Laurent', 'Saint-Léonard', 'Verdun', 'Ville-Marie',
      'Villeray-Saint-Michel-Parc-Extension', 'Côte-des-Neiges-Notre-Dame-de-Grâce',
      'Lachine', 'LaSalle', 'Le Plateau-Mont-Royal', 'Le Sud-Ouest',
      'L\'Île-Bizard-Sainte-Geneviève', 'Mercier-Hochelaga-Maisonneuve', 'Montréal-Nord',
      'Ahuntsic-Cartierville', 'Agglomération de Montréal', 'Ville de Montréal'];

    let neighborhood = req.params.neighborhood;
    const isNeighborhoodInList = neighborhoods.find((n) => {
      const isInList = n.toLowerCase() === neighborhood.toLowerCase();
      // normalize neighborhood name, or else db query will fail
      if(isInList) {
        neighborhood = n;
        return true;
      }
    });

    if (isNeighborhoodInList) {
      const item = await db.getPovertyIncomeDataByNeighborhood(neighborhood);

      const result = {
        Quart: item.Quart,
        'PB - Immigrantes récentes (2016 à 2021) sous le SFR-ApI': 
        item['PB - Immigrantes récentes (2016 à 2021) sous le SFR-ApI'],
        'PR - Immigrantes récentes (2016 à 2021) sous le SFR-ApI': 
        item['PR - Immigrantes récentes (2016 à 2021) sous le SFR-ApI'],
        'Personnes autochtones sous le SFR-ApI': item['Personnes autochtones sous le SFR-ApI']
      };
      povertyCache.set(req.params.neighborhood + '-income', result);
      res.json(result);
    }else{
      res.status(404).json({error: 'The neighbourhood does not exist'});
    }
  } catch (err) {
    console.error('Error in /api/poverty/income/:neighbourhood', err);
    next(err);
  }
});

/**
 * @swagger
 * /household:
 *   get:
 *     summary: Retrieve household poverty data
 *     description: Returns a list of household poverty records from the mpc-data collection.
 *     responses:
 *       200:
 *         description: A JSON array of household poverty records
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   Quart:
 *                     type: string
 *                     description: Name of the neighborhood
 *                   'Population totale sous le SFR-ApI':
 *                     type: number
 *                     description: Total population under the poverty threshold
 *                   'Nombre de ménages':
 *                     type: number
 *                     description: Number of households in poverty
 *                   'Taux de pauvreté des ménages (%)':
 *                     type: number
 *                     description: Percentage of households under the poverty threshold
 *       500:
 *         description: Internal server error
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 */
povertyRouter.get('/household', async (req, res, next) => {
  if(povertyCache.has('household')){
    return res.json(povertyCache.get('household'));
  }
  try {
    const poverty = await db.getPovertyHouseholdData();
    povertyCache.set('household', poverty);
    res.json(poverty);
  } catch (err) {
    console.error('Error in /api/poverty/household' + err); 
    next(err);
  }
});

/**
 * @swagger
 * /age:
 *   get:
 *     summary: Retrieve age-related poverty data
 *     description: Returns a list of age-based poverty records from the mpc-data collection.
 *     responses:
 *       200:
 *         description: A JSON array of age-based poverty records
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   Quart:
 *                     type: string
 *                     description: Name of the neighborhood
 *                   '0-17 ans sous le SFR-ApI':
 *                     type: number
 *                     description: Number of children under the poverty threshold
 *                   '18-64 ans sous le SFR-ApI':
 *                     type: number
 *                     description: Number of adults under the poverty threshold
 *                   '65 ans et plus sous le SFR-ApI':
 *                     type: number
 *                     description: Number of seniors under the poverty threshold
 *       500:
 *         description: Internal server error
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 */
povertyRouter.get('/age', async (req, res, next) => {
  if(povertyCache.has('age')){
    return res.json(povertyCache.get('age'));
  }
  try {
    const poverty = await db.getPovertyAgeData();
    povertyCache.set('age', poverty);
    res.json(poverty);
  } catch (err) {
    console.error('Error in /poverty/age:', err);
    next(err);
  }
});

/**
 * @swagger
 * /age/{neighborhood}:
 *   get:
 *     summary: Retrieve age-related poverty data for a specific neighborhood
 *     description: Returns a list of age-based poverty records for the specified neighborhood.
 *     parameters:
 *       - in: path
 *         name: neighborhood
 *         required: true
 *         schema:
 *           type: string
 *         description: Name of the neighborhood to filter by
 *     responses:
 *       200:
 *         description: A JSON object with age-based poverty data for the neighborhood
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 Quart:
 *                   type: string
 *                   description: Name of the neighborhood
 *                 'MPC population totale':
 *                   type: number
 *                   description: Total population
 *                 'MPC 12 à 18 ans':
 *                   type: number
 *                   description: Population aged 12 to 18 under poverty threshold
 *                 'MPC 18 à 24 ans':
 *                   type: number
 *                   description: Population aged 18 to 24 under poverty threshold
 *                 'MPC 24 à 44 ans':
 *                   type: number
 *                   description: Population aged 24 to 44 under poverty threshold
 *                 'MPC 45 à 64 ans':
 *                   type: number
 *                   description: Population aged 45 to 64 under poverty threshold
 *                 'MPC 65 à 84 ans':
 *                   type: number
 *                   description: Population aged 65 to 84 under poverty threshold
 *                 'MPC 85 ans et plus':
 *                   type: number
 *                   description: Population aged 85 and over under poverty threshold
 *       404:
 *         description: Neighborhood not found
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 *                   example: The neighbourhood does not exist
 *       500:
 *         description: Internal server error
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 */
povertyRouter.get('/age/:neighborhood', async (req, res, next) => {
  if (povertyCache.has(req.params.neighborhood + '-age')){
    return res.json(povertyCache.get(req.params.neighborhood + '-age'));
  }
  try{
    const neighborhoods = ['Anjou', 'Outremont', 'Pierrefonds-Roxboro',
      'Rivière-des-Prairies-Pointe-aux-Trembles', 'Rosemont-La Petite-Patrie',
      'Saint-Laurent', 'Saint-Léonard', 'Verdun', 'Ville-Marie',
      'Villeray-Saint-Michel-Parc-Extension', 'Côte-des-Neiges-Notre-Dame-de-Grâce',
      'Lachine', 'LaSalle', 'Le Plateau-Mont-Royal', 'Le Sud-Ouest',
      'L\'Île-Bizard–Sainte-Geneviève', 'Mercier-Hochelaga-Maisonneuve', 'Montréal-Nord',
      'Ahuntsic-Cartierville', 'Agglomération de Montréal', 'Ville de Montréal'];
    let neighborhood = decodeURIComponent(req.params.neighborhood);

    const matchedNeighborhood = neighborhoods.find(n => n.toLowerCase() === neighborhood.toLowerCase());

    if (!matchedNeighborhood) {
      res.status(404).json({error: 'The neighbourhood does not exist'});

    } else{
      neighborhood = matchedNeighborhood;
      const item = await db.getPovertyAgeDataByNeighborhood(neighborhood);
      const result = {
        Quart: item.Quart,
        'MPC population totale': item['MPC population totale'],
        'MPC 12 à 18 ans': item['MPC 12 à 18 ans'],
        'MPC 18 à 24 ans': item['MPC 18 à 24 ans'],
        'MPC 24 à 44 ans': item['MPC 24 à 44 ans'],
        'MPC 45 à 64 ans': item['MPC 45 à 64 ans'],
        'MPC 65 à 84 ans': item['MPC 65 à 84 ans'],
        'MPC 85 ans et plus': item['MPC 85 ans et plus']
      };
      povertyCache.set(req.params.neighborhood + '-age', result);
      res.json(result);
    }
  }catch (err) {
    console.error('Error in /poverty/age/:neighborhood', err);
    next(err);
  }
}
);

export default povertyRouter;