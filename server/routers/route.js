import express from 'express';
const router = express.Router();
import { db } from '../db/db.js';

// Connect to the MongoDB database named 'dev'
await db.connect('dev');

/**
 * @route GET /crimes
 * @description Retrieves all crimes in Montreal from 2021 for selected categories.
 * @returns List of crime records matching the filter.
 */
router.get('/crimes', async (req, res, next) => {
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
    console.log(crimes);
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
router.get('/crimes/:crime', async (req, res, next) => {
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

/**
 * @route GET /poverty/income
 * @description Retrieves income related poverty data for all neighborhoods.
 * @returns List of poverty records with data including 2021.
 */
router.get('/poverty/income', async (req, res, next) => {
  try {
    await db.setCollection('sfr-data');
    const poverty = await db.readAll();

    const result = poverty.map(item => ({
      Quart: item.Quart,
      'PB - Immigrantes récentes (2016 à 2021) sous le SFR-ApI': 
      item['PB - Immigrantes récentes (2016 à 2021) sous le SFR-ApI'],
      'PR - Immigrantes récentes (2016 à 2021) sous le SFR-ApI': 
      item['PR - Immigrantes récentes (2016 à 2021) sous le SFR-ApI'],
      'Personnes autochtones sous le SFR-ApI': item['Personnes autochtones sous le SFR-ApI']
    }));

    res.json(result);
  } catch (err) {
    console.error('Error in /api/poverty/income:', err);
    next(err);
  }
});

/**
 * @route GET /poverty/income/:neighborhood
 * @param {string} neighborhood - Name of the neighborhood to filter by.
 * @description Retrieves income after tax poverty data for a specific neighborhood.
 * @returns Poverty indicators for the selected neighborhood.
 */
router.get('/poverty/income/:neighborhood', async (req, res, next) => {
  try {
    const neighborhoods = ['Anjou', 'Outremont', 'Pierrefonds-Roxboro',
      'Rivière-des-Prairies-Pointe-aux-Trembles', 'Rosemont-La Petite-Patrie',
      'Saint-Laurent', 'Saint-Léonard', 'Verdun', 'Ville-Marie',
      'Villeray-Saint-Michel-Parc-Extension', 'Côte-des-Neiges-Notre-Dame-de-Grâce',
      'Lachine', 'LaSalle', 'Le Plateau-Mont-Royal', 'Le Sud-Ouest',
      'L\'Île-Bizard-Sainte-Geneviève', 'Mercier-Hochelaga-Maisonneuve', 'Montréal-Nord',
      'Ahuntsic-Cartierville', 'Agglomération de Montréal', 'Ville de Montréal'];

    const neighborhood = req.params.neighborhood;
    if (neighborhoods.includes(neighborhood)) {
      await db.setCollection('sfr-data');
      const item = await db.readOne({ Quart: neighborhood });

      const result = {
        Quart: item.Quart,
        'PB - Immigrantes récentes (2016 à 2021) sous le SFR-ApI': 
        item['PB - Immigrantes récentes (2016 à 2021) sous le SFR-ApI'],
        'PR - Immigrantes récentes (2016 à 2021) sous le SFR-ApI': 
        item['PR - Immigrantes récentes (2016 à 2021) sous le SFR-ApI'],
        'Personnes autochtones sous le SFR-ApI': item['Personnes autochtones sous le SFR-ApI']
      };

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
 * @route GET /poverty/household
 * @description Retrieves household poverty data from the mpc-data collection.
 * @returns List of household poverty records.
 */
router.get('/poverty/household', async (req, res, next) => {
  try {
    await db.setCollection('mpc-data');
    const poverty = await db.readMany();
    res.json(poverty);
  } catch (err) {
    console.error('Error in /api/poverty/household' + err); 
    next(err);
  }
});

/**
 * @route GET /poverty/age
 * @description Retrieves age-related poverty data from the mpc-data collection.
 * @returns List of age based poverty records.
 */
router.get('/poverty/age', async (req, res, next) => {
  try {
    await db.setCollection('mpc-data');
    const poverty = await db.readMany();
    res.json(poverty);
  } catch (err) {
    console.error('Error in /poverty/age:', err);
    next(err);
  }
});

export default router;