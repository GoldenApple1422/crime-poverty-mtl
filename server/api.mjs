import express from 'express';
import { db } from './db/db.js';


const app = express();
const port = 3000;
await db.connect('dev');


app.use(express.static('../public'));

app.get('/api/allCrimes', async (req, res, next) => {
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
    console.error('Error in /api/allCrimes/' + err); 
    next(err);
  }
});

app.get('/api/allCrimes/:crime', async (req, res, next) => {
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
    }
    
  } catch (err) {
    console.error('Error in /api/allCrimes/:crime' + err); 
    next(err);
  }
});


app.get('/api/poverty/income', async (req, res, next) => {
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
    console.error('Error in /api/poverty/household:', err);
    next(err);
  }
});

app.get('/api/poverty/income/:neighborhood', async (req, res, next) => {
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
    }
    
  } catch (err) {
    console.error('Error in /api/poverty/household:', err);
    next(err);
  }
});

app.get('/api/poverty/household', async (req, res, next) => {
  try {
    await db.setCollection('mpc-data');
    const poverty = await db.readMany();
    res.json(poverty);
  } catch (err) {
    console.error('Error in /api/poverty/income' + err); 
    next(err);
  }
});


app.get('/api/poverty/age', async (req, res, next) => {
  try {
    await db.setCollection('mpc-data');
    const poverty = await db.readMany();
    res.json(poverty);
  } catch (err) {
    console.error('Error in /api/poverty/age' + err); 
    next(err);
  }
});

app.listen(port, () => {
  console.log(`Example app app listening at http://localhost:${port}`);
});
app.use(function (req, res) {
  res.status(404).send(`Sorry can't find that!`);
});
// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});
process.on('SIGTERM', () => app.close(() => {}));


