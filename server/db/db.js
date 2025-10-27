import { MongoClient, ServerApiVersion } from 'mongodb';
import process from 'node:process';
process.loadEnvFile('../../.env');
const dbUrl = process.env.ATLAS_URI;

let instance = null;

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
  //Only connect to database if not already connected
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
  //set the collection desired
  async setCollection(collectionName) {
    instance.collection = await instance.db.collection(collectionName);
  }
  //close the connection when gracefully shutting down
  async close() {
    await instance.mongoClient.close();
    this.db = null;
    this.collection = null;
  }
  async dropCollection() {
    // https://www.mongodb.com/docs/manual/reference/method/db.collection.drop
    await instance.collection.drop();
  }
  //your additional queries here
  async readAll() {
    const cursor = await instance.collection.find().project({ _id: 0 });
    return cursor;
  }
  async readMany(query) {
    const cursor = await instance.collection.find(query);
    return cursor;
  }
  readOne(query) {
    return instance.collection.findOne(query);
  }
  create(record) {
    return instance.collection.insertOne(record);
  }
  async createMany(records) {
    const result = await instance.collection.insertMany(records);
    return result.insertedCount;
  }
  async deleteMany(query) {
    const result = await instance.collection.deleteMany(query);
    return result.deletedCount;
  }
  async deleteOne(query) {
    const result = await instance.collection.deleteOne(query);
    return result.deletedCount;
  }
  async updateOne(query, update) {
    const result = await instance.collection.updateOne(query, update);
    return result.modifiedCount;
  }
  async updateMany(query, update) {
    const result = await instance.collection.updateMany(query, update);
    return result.modifiedCount;
  }
}

export const db = new DB();
