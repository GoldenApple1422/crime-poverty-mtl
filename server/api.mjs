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
    console.error(err); 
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
    console.error(err); 
    next(err);
  }
});

app.get('/api/poverty/household', async (req, res, next) => {
  try {
    await db.setCollection('mpc-data');
    const poverty = await db.readAll();
    res.json(poverty);
  } catch (err) {
    console.error(err); 
    next(err);
  }
});

app.get('/api/poverty/income', async (req, res, next) => {
  try {
    await db.setCollection('sfr-data');
    const poverty = await db.readMany();
    res.json(poverty);
  } catch (err) {
    console.error(err); 
    next(err);
  }
});


app.get('/api/poverty/age', async (req, res, next) => {
  try {
    await db.setCollection('mpc-data');
    const poverty = await db.readMany();
    res.json(poverty);
  } catch (err) {
    console.error(err); 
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


