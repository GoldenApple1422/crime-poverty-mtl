import express from 'express';
const router = express.Router();
import { db } from '../db/db.js';

router.get('/crimes', async (req, res, next) => {
  try {
    await db.setCollection('crimes');
    const crimes = await db.readMany({
      DATE: {
        //within the year 2021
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
  }
});

router.get('/crimes/:crime', async (req, res, next) => {
  try {
    const crimeTypes = ['Infractions entrainant la mort', 'Vol de véhicule à moteur', 'Méfait'];
    const crime = req.params.crime;
    if(crimeTypes.includes(crime)){
      await db.setCollection('crimes');
      const crimes = await db.readMany({
        DATE: {
        //within the year 2021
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
      'Personnes autochtones sous le SFR-ApI':
      item['Personnes autochtones sous le SFR-ApI']
    }));

    res.json(result);
  } catch (err) {
    console.error('Error in /api/poverty/income:', err);
    next(err);
  }
});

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
    if(neighborhoods.includes(neighborhood)){
      await db.setCollection('sfr-data');
      const item = await db.readOne({Quart : neighborhood});

      const result = {
        Quart: item.Quart,
        'PB - Immigrantes récentes (2016 à 2021) sous le SFR-ApI': 
      item['PB - Immigrantes récentes (2016 à 2021) sous le SFR-ApI'],
        'PR - Immigrantes récentes (2016 à 2021) sous le SFR-ApI': 
      item['PR - Immigrantes récentes (2016 à 2021) sous le SFR-ApI'], 
        'Personnes autochtones sous le SFR-ApI':
      item['Personnes autochtones sous le SFR-ApI']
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


router.get('/poverty/age', async (req, res, next) => {
  try {
    await db.setCollection('mpc-data');
    const poverty = await db.readMany();
    res.json(poverty);
  } catch (err) {
    console.error('Error in /api/poverty/age' + err); 
    next(err);
  }
});

export default  router;
