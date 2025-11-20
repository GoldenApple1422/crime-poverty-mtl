/* eslint-disable max-len */
import express from 'express';
const crimeRouter = express.Router();
import { db } from '../db/db.js';

const crimeCache = new Map();
crimeRouter.cache = crimeCache;


/**
 * @swagger
 * /api/crimes:
 *   get:
 *     summary: Retrieve all crimes in Montreal from 2021 for selected categories
 *     description: Returns a list of crime records matching the filter for selected categories.
 *     responses:
 *       200:
 *         description: A JSON array of crime records
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   _id:
 *                     type: string
 *                     description: Unique identifier for the crime
 *                   type:
 *                     type: string
 *                     description: Type/category of the crime
 *                   date:
 *                     type: string
 *                     format: date
 *                     description: Date of the crime
 *                   address:
 *                     type: string
 *                     description: Address or location of the crime
 *                   district:
 *                     type: string
 *                     description: District or neighborhood where the crime occurred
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
crimeRouter.get('/', async (req, res, next) => {
  if (crimeCache.has('crimes')){
    return res.json(crimeCache.get('crimes'));
  }
  try {
    const crimes = await db.get2021Crimes();
    crimeCache.set('crimes', crimes);
    res.json(crimes);
  } catch (err) {
    console.error('Error in /api/crimes/' + err); 
    next(err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

/**
 * @swagger
 * /api/crimes/{crime}:
 *   get:
 *     summary: Retrieve crimes in Montreal from 2021 for a specific category
 *     description: Returns a list of crime records for the specified crime category.
 *     parameters:
 *       - in: path
 *         name: crime
 *         required: true
 *         schema:
 *           type: string
 *         description: The crime category to filter by (e.g., "Infractions entrainant la mort", "Vol de véhicule à moteur", "Méfait")
 *     responses:
 *       200:
 *         description: A JSON array of crime records matching the specified category
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   _id:
 *                     type: string
 *                     description: Unique identifier for the crime
 *                   type:
 *                     type: string
 *                     description: Type/category of the crime
 *                   date:
 *                     type: string
 *                     format: date
 *                     description: Date of the crime
 *                   address:
 *                     type: string
 *                     description: Address or location of the crime
 *                   district:
 *                     type: string
 *                     description: District or neighborhood where the crime occurred
 *       404:
 *         description: Crime category not found
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 *                   example: The crime you are looking for does not exist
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
crimeRouter.get('/:crime', async (req, res, next) => {
  if (crimeCache.has(req.params.crime + '-crimes')){
    return res.json(crimeCache.get(req.params.crime + '-crimes'));
  }
  try {
    const crimeTypes = ['Infractions entrainant la mort', 'Vol de véhicule à moteur', 'Méfait'];
    let crime = req.params.crime;
    const isCrimeInList = crimeTypes.find((c) => {
      const crimeInList = c.toLowerCase() === crime.toLowerCase();
      // normalize crime name, or else db query will fail
      if(crimeInList) {
        crime = c;
        return true;
      }
    });
    if (isCrimeInList) {
      const crimes = await db.getFiltered2021Crimes(crime);
      crimeCache.set(req.params.crime + '-crimes', crimes);
      res.json(crimes);
    } else {
      res.status(404).json({error: 'The crime you are looking for does not exitst'});
    }
  } catch (err) {
    console.error('Error in /api/crimes/:crime' + err); 
    next(err);
  }
});


export default crimeRouter;