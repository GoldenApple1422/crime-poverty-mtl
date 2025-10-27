import { db } from '../db/db.js';
import { readCrimeData } from './filereader.mjs';

const crimeData = await readCrimeData();

try {
  // TODO replace cluster0 with your db name
  await db.connect('Web Dev 4');
  // TODO set the collection
  await db.setCollection('crimes');
  // uses the method that you wrote
  const num = await db.createMany(crimeData);
  console.log(`Inserted ${num} documents into the collection`);
} catch (e) {
  console.error('could not seed');
  console.dir(e);
} finally {
  //clean up at the end
  if (db) {
    db.close();
  }
  process.exit();
}
