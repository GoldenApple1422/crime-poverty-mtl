import { MongoClient, ServerApiVersion } from 'mongodb';
import process from 'node:process';
if (process.env.NODE_ENV !== 'test') {
  try{
    process.loadEnvFile('../.env');
  } catch (err){
    // eslint-disable-next-line no-console
    console.warn(`No env found: ${err.status}`);
  }
    
}
const dbUrl = process.env.ATLAS_URI;
let instance = null;

/**
 * Singleton class which manages the db connection throughout the app
 */
class DB {
  constructor() {
    //instance is the singleton, defined in outer scope
    if (!instance) {
      instance = this;
      this.mongoClient = null;
      this.db = null;
      this.collection = null;
    }
    return instance;
  }

  /**
   * Connects to the database if the connection is not already established
   * @param dbName The name of the database 
   */
  async connect(dbName) {
    if (instance.db) {
      return;
    }
    this.mongoClient = new MongoClient(dbUrl, {
      serverApi: {
        version: ServerApiVersion.v1,
        strict: true,
        deprecationErrors: true,
      },
    });
    await instance.mongoClient.connect();
    instance.db = await instance.mongoClient.db(dbName);
    // Send a ping to confirm a successful connection
    await instance.mongoClient.db(dbName).command({ ping: 1 });
    console.log('Successfully connected to MongoDB database ' + dbName);
  }

  /**
   * Sets the current collection that will be managed
   * @param collectionName The name of the collection
   */
  async setCollection(collectionName) {
    instance.collection = await instance.db.collection(collectionName);
  }

  /**
   * Closes the connection to the database
   */
  async close() {
    await instance.mongoClient.close();
    this.db = null;
    this.collection = null;
  }

  /**
   * Drops the current collection
   */
  async dropCollection() {
    // https://www.mongodb.com/docs/manual/reference/method/db.collection.drop
    await instance.collection.drop();
  }

  /**
   * Takes a query and returns many records
   * @param query The query that will be used to filter the records
   * @returns Returns an array of records
   */
  async readMany(query) {
    return instance.collection.find(query).project({ _id: 0 }).toArray();
  }

  /**
   * Returns all the records in the current collection
   * @returns Returns an array of records
   */
  readAll() {
    return instance.collection.find().project({ _id: 0 }).toArray();
  }

  /**
   * Returns a single record from the current collection
   * @param query The query that will be used to filter the records
   * @returns A single record
   */
  readOne(query) {
    return instance.collection.findOne(query);
  }

  /**
   * Inserts a record into the current collection
   * @param record The record to be inserted 
   * @returns The inserted record
   */
  create(record) {
    return instance.collection.insertOne(record);
  }

  /**
   * Inserts many records into the current collection
   * @param records The records to be inserted 
   * @returns The number of records inserted
   */
  async createMany(records) {
    const result = await instance.collection.insertMany(records);
    return result.insertedCount;
  }

  /**
   * Deletes many records from the current collection
   * @param query The query that will be used to filter the records 
   * @returns The number of records deleted
   */
  async deleteMany(query) {
    const result = await instance.collection.deleteMany(query);
    return result.deletedCount;
  }

  /**
   * Deletes a single record from the current collection
   * @param query The query that will be used to filter the record 
   * @returns The number of records deleted
   */
  async deleteOne(query) {
    const result = await instance.collection.deleteOne(query);
    return result.deletedCount;
  }

  /**
   * Updates a single record from the current collection
   * @param query The query that will be used to filter the record
   * @param update The new values
   * @returns The number of records updated
   */
  async updateOne(query, update) {
    const result = await instance.collection.updateOne(query, update);
    return result.modifiedCount;
  }

  /**
   * Updates many records from the current collection
   * @param query The query that will be used to filter the record
   * @param update The new values
   * @returns The number of records updated
   */
  async updateMany(query, update) {
    const result = await instance.collection.updateMany(query, update);
    return result.modifiedCount;
  }
}

export const db = new DB();
