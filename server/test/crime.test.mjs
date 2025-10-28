import { expect } from 'chai';
import request from 'supertest';
import sinon from 'sinon';
import { db } from '../db/db.js';
import app from '../api.mjs';
let stubSetCollection;
let stubReadMany;
let stubConnect;

/**
 * Testing the all crime api
 */
describe('GET api/crimes', () => {
  let mockData;
  before(() => {
    mockData = [{
      categorie: 'Infractions entrainant la mort',
      date: '2021-11-11T00:00:00.000Z',
      quart: 'jour',
      pdq: '30',
      X: '50.0',
      Y: '50.0',
      type: 'Point',
      coordinates: [
        50.0, 50.0
      ]
    },
    {
      categorie: 'Infractions entrainant la mort',
      date: '2021-11-11T00:00:00.000Z',
      quart: 'jour',
      pdq: '30',
      X: '50.0',
      Y: '50.0',
      type: 'Point',
      coordinates: [
        50.0, 50.0
      ]
    }];
  });
  beforeEach(() => {
    stubConnect = sinon.stub(db, 'connect').resolves();
    stubSetCollection = sinon.stub(db, 'setCollection');
    stubSetCollection.resolves();

    stubReadMany = sinon.stub(db, 'readMany');
    stubReadMany.resolves(mockData);
  });
  afterEach(() => {
    stubSetCollection.restore();
    stubReadMany.restore();
    stubConnect.restore();
  });

  it('should respond with the json array', async () => {
    const resp = await request(app).get('/api/crimes');
    expect(stubSetCollection.calledOnce).to.be.true;
    expect(stubReadMany.calledOnce).to.be.true;
    expect(resp.body).to.deep.equal(mockData);
  });
  
  it('should respond with status code 200', async () => {
    const resp = await request(app).get('/api/crimes');
    expect(resp.statusCode).to.equal(200);

  });
});


/**
 * Testing a specific crime
 */
describe('GET api/crimes/crime', () => {
  let mockData;
  before(()=>{
    mockData = [{
      categorie: 'Méfait',
      date: '2021-11-11T00:00:00.000Z',
      quart: 'jour',
      pdq: '30',
      X: '50.0',
      Y: '50.0',
      type: 'Point',
      coordinates: [
        50.0, 50.0
      ]
    }];
  });
  beforeEach(() => {
    stubConnect = sinon.stub(db, 'connect').resolves();
    stubSetCollection = sinon.stub(db, 'setCollection');
    stubSetCollection.resolves();

    stubReadMany = sinon.stub(db, 'readMany');
    stubReadMany.resolves(mockData);
  });
  afterEach(() => {
    stubSetCollection.restore();
    stubReadMany.restore();
    stubConnect.restore();
  });

  it('should respond with the json array', async () => {
    const resp = await request(app).get('/api/crimes/Méfait');
    expect(stubSetCollection.calledOnce).to.be.true;
    expect(stubReadMany.calledOnce).to.be.true;
    expect(resp.body).to.deep.equal(mockData);
  });
  
  it('should respond with status code 200', async () => {
    const resp = await request(app).get('/api/crimes/Méfait');
    expect(resp.statusCode).to.equal(200);

  });
  it('should respond with status code 404', async () => {
    const resp = await request(app).get('/api/crimes/INVALID');
    expect(resp.statusCode).to.equal(404);
  });
});