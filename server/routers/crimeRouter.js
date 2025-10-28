import express from 'express';
const crimeRouter = express.Router();
import { db } from '../db/db.js';


/**
 * @route GET /crimes
 * @description Retrieves all crimes in Montreal from 2021 for selected categories.
 * @returns List of crime records matching the filter.
 */
crimeRouter.get('/crimes', async (req, res, next) => {
  try {
    await db.setCollection('crimes');
    const crimes = await db.readMany({
      DATE: {
        $gte: new Date('2021-01-01T00:00:00Z'),
        $lte: new Date('2021-12-31T23:59:59Z')
      },
      CATEGORIE: {
        $in: [
          'Infractions entrainant la mort',
          'Vol de véhicule à moteur',
          'Méfait'
        ]
      }
    });
    res.json(crimes);
  } catch (err) {
    console.error('Error in /api/crimes/' + err); 
    next(err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

/**
 * @route GET /crimes/:crime
 * @param {string} crime - Crime category to filter by.
 * @description Retrieves crimes in Montreal from 2021 for a specific category.
 * @returns List of crime records for the specific category.
 */
crimeRouter.get('/crimes/:crime', async (req, res, next) => {
  try {
    const crimeTypes = ['Infractions entrainant la mort', 'Vol de véhicule à moteur', 'Méfait'];
    const crime = req.params.crime;
    if (crimeTypes.includes(crime)) {
      await db.setCollection('crimes');
      const crimes = await db.readMany({
        DATE: {
          $gte: new Date('2021-01-01T00:00:00Z'),
          $lte: new Date('2021-12-31T23:59:59Z')
        },
        CATEGORIE: crime
      });
      res.json(crimes);
    }else{
      res.status(404).json({error: 'The crime you are looking for does not exitst'});
    }
  } catch (err) {
    console.error('Error in /api/crimes/:crime' + err); 
    next(err);
  }
});


export default crimeRouter;