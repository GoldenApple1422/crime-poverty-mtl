import { db } from '../db/db.js';
import { readCrimeData, readPovertyData } from './filereader.mjs';

async function addCrimeData() {
  await db.connect('dev-cluster');
  await db.setCollection('crimes');
  await db.dropCollection();
  const crimeData = await readCrimeData();
  const numCrimeRecords = await db.createMany(crimeData);
  console.log(`Inserted ${numCrimeRecords} crime documents into the crimes collection`);
}

async function addPovertyData() {
  await addMPCData();
  await addPauvData();
  await addSFRData();
}

async function addMPCData() {
  await db.setCollection('mpc-data');
  await db.dropCollection();
  const MPCData = await readPovertyData('MPC');
  const numMPCRecords = await db.createMany(MPCData);
  console.log(`Inserted ${numMPCRecords} poverty documents into the mpc-data collection`);
}

async function addPauvData() {
  await db.setCollection('pauv-data');
  await db.dropCollection();
  const pauvData = await readPovertyData('Pauvreté');
  const numPauvRecords = await db.createMany(pauvData);
  console.log(`Inserted ${numPauvRecords} poverty documents into the pauv-data collection`);
}

async function addSFRData() {
  await db.setCollection('sfr-data');
  await db.dropCollection();
  const sfrData = await readPovertyData('SFR');
  const numSFRRecords = await db.createMany(sfrData);
  console.log(`Inserted ${numSFRRecords} poverty documents into the sfr-data collection`);
}

async function seedDB() {
  try {
    await addCrimeData();
    await addPovertyData();
  } catch (e) {
    console.error('An error has occurred while seeding.');
    console.dir(e.message);
  } finally {
    //clean up at the end
    if (db) {
      db.close();
    }
    process.exit();
  }
}

seedDB();