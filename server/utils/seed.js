import { db } from '../db/db.js';
import { readCrimeData, readPovertyData } from './filereader.mjs';

/**
 * Seeds the crime data into the crimes collection
 * @returns The number of records
 */
async function addCrimeData() {
  await db.setCollection('crimes');
  await db.dropCollection();
  const crimeData = await readCrimeData();
  const numCrimeRecords = await db.createMany(crimeData);
  return numCrimeRecords;
}

/**
 * Seeds all the poverty data into the mpc-data, pauv-data, and sfr-data collections
 */
async function addPovertyData() {
  const numMPCRecords = await addMPCData();
  console.log(`Inserted ${numMPCRecords} poverty documents into the mpc-data collection`);
  const numPauvRecords = await addPauvData();
  console.log(`Inserted ${numPauvRecords} poverty documents into the pauv-data collection`);
  const numSFRRecords = await addSFRData();
  console.log(`Inserted ${numSFRRecords} poverty documents into the sfr-data collection`);
}

/**
 * Seeds the MPC data into the mpc-data collection
 * @returns The number of records
 */
async function addMPCData() {
  await db.setCollection('mpc-data');
  await db.dropCollection();
  const MPCData = await readPovertyData('MPC');
  const numMPCRecords = await db.createMany(MPCData);
  return numMPCRecords;
}

/**
 * Seeds the Pauvreté data into the pauv-data collection
 * @returns The number of records
 */
async function addPauvData() {
  await db.setCollection('pauv-data');
  await db.dropCollection();
  const pauvData = await readPovertyData('Pauvreté');
  const numPauvRecords = await db.createMany(pauvData);
  return numPauvRecords;
}

/**
 * Seeds the SFR data into the sfr-data collection
 * @returns The number of records
 */
async function addSFRData() {
  await db.setCollection('sfr-data');
  await db.dropCollection();
  const sfrData = await readPovertyData('SFR');
  const numSFRRecords = await db.createMany(sfrData);
  return numSFRRecords;
}

/**
 * Sets up the entire database by seeding the crime and poverty data
 * into their respective collections
 */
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