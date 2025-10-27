import { db } from '../db/db.js';
import { readCrimeData, readPovertyData } from './filereader.mjs';

/**
 * Seeds the crime data into the crimes collection
 * @param database The database object
 * @returns The number of records
 */
async function addCrimeData(database) {
  await database.setCollection('crimes');
  await database.dropCollection();
  const crimeData = await readCrimeData();
  const numCrimeRecords = await database.createMany(crimeData);
  return numCrimeRecords;
}

/**
 * Seeds all the poverty data into the mpc-data, pauv-data, and sfr-data collections
 * @param database The database object
 */
async function addPovertyData(database) {
  const numMPCRecords = await addMPCData(database);
  console.log(`Inserted ${numMPCRecords} poverty documents into the mpc-data collection`);
  const numPauvRecords = await addPauvData(database);
  console.log(`Inserted ${numPauvRecords} poverty documents into the pauv-data collection`);
  const numSFRRecords = await addSFRData(database);
  console.log(`Inserted ${numSFRRecords} poverty documents into the sfr-data collection`);
}

/**
 * Seeds the MPC data into the mpc-data collection
 * @param database The database object
 * @returns The number of records
 */
async function addMPCData(database) {
  await database.setCollection('mpc-data');
  await database.dropCollection();
  const MPCData = await readPovertyData('MPC');
  const numMPCRecords = await database.createMany(MPCData);
  return numMPCRecords;
}

/**
 * Seeds the Pauvreté data into the pauv-data collection
 * @param database The database object
 * @returns The number of records
 */
async function addPauvData(database) {
  await database.setCollection('pauv-data');
  await database.dropCollection();
  const pauvData = await readPovertyData('Pauvreté');
  const numPauvRecords = await database.createMany(pauvData);
  return numPauvRecords;
}

/**
 * Seeds the SFR data into the sfr-data collection
 * @param database The database object
 * @returns The number of records
 */
async function addSFRData(database) {
  await database.setCollection('sfr-data');
  await database.dropCollection();
  const sfrData = await readPovertyData('SFR');
  const numSFRRecords = await database.createMany(sfrData);
  return numSFRRecords;
}

/**
 * Sets up the entire database by seeding the crime and poverty data
 * into their respective collections
 * @param database The database object
 */
async function seedDB(database) {
  try {
    await database.connect('dev');
    const numCrimeRecords = await addCrimeData(database);
    console.log(`Inserted ${numCrimeRecords} crime documents into the crimes collection`);
    await addPovertyData(database);
  } catch (e) {
    console.error('An error has occurred while seeding.');
    console.dir(e.message);
  } finally {
    //clean up at the end
    if (database) {
      database.close();
    }
    process.exit();
  }
}

seedDB(db);