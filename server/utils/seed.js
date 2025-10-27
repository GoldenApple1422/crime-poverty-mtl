import { db } from '../db/db.js';
import { readCrimeData, readPovertyData } from './filereader.mjs';

async function addCrimeData() {
  await db.setCollection('crimes');
  await db.dropCollection();
  const crimeData = await readCrimeData();
  const numCrimeRecords = await db.createMany(crimeData);
  return numCrimeRecords;
}

async function addPovertyData() {
  const numMPCRecords = await addMPCData();
  console.log(`Inserted ${numMPCRecords} poverty documents into the mpc-data collection`);
  const numPauvRecords = await addPauvData();
  console.log(`Inserted ${numPauvRecords} poverty documents into the pauv-data collection`);
  const numSFRRecords = await addSFRData();
  console.log(`Inserted ${numSFRRecords} poverty documents into the sfr-data collection`);
}

async function addMPCData() {
  await db.setCollection('mpc-data');
  await db.dropCollection();
  const MPCData = await readPovertyData('MPC');
  const numMPCRecords = await db.createMany(MPCData);
  return numMPCRecords;
}

async function addPauvData() {
  await db.setCollection('pauv-data');
  await db.dropCollection();
  const pauvData = await readPovertyData('Pauvreté');
  const numPauvRecords = await db.createMany(pauvData);
  return numPauvRecords;
}

async function addSFRData() {
  await db.setCollection('sfr-data');
  await db.dropCollection();
  const sfrData = await readPovertyData('SFR');
  const numSFRRecords = await db.createMany(sfrData);
  return numSFRRecords;
}

async function seedDB() {
  try {
    await db.connect('dev');
    const numCrimeRecords = await addCrimeData();
    console.log(`Inserted ${numCrimeRecords} crime documents into the crimes collection`);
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