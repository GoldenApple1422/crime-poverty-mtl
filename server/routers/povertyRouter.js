import express from 'express';
const povertyRouter = express.Router();
import { db } from '../db/db.js';




/**
 * @route GET /poverty/income
 * @description Retrieves income related poverty data for all neighborhoods.
 * @returns List of poverty records with data including 2021.
 */
povertyRouter.get('/income', async (req, res, next) => {
  try {
    const poverty = await db.getPovertyIncomeData();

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
povertyRouter.get('/income/:neighborhood', async (req, res, next) => {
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
povertyRouter.get('/household', async (req, res, next) => {
  try {
    const poverty = await db.getPovertyHouseholdData();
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
povertyRouter.get('/age', async (req, res, next) => {
  try {
    const poverty = await db.getPovertyAgeData();
    res.json(poverty);
  } catch (err) {
    console.error('Error in /poverty/age:', err);
    next(err);
  }
});

/**
 * @route GET /poverty/age/:neighborhood
 * @param {string} neighborhood - Name of the neighborhood to filter by.
 * @description Retrieves age-related poverty data from a specific neigbourhood
 * @returns List of age based poverty records for the specific neighborhood
 */
povertyRouter.get('/age/:neighborhood', async (req, res, next) => {
  try{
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
      res.json(result);
    } else{
      res.status(404).json({error: 'The neighbourhood does not exist'});
    }
  }catch (err) {
    console.error('Error in /poverty/age/:neighborhood', err);
    next(err);
  }
}
);

export default povertyRouter;