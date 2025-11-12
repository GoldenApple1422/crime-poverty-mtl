import { expect } from 'chai';
import request from 'supertest';
import sinon from 'sinon';
import { db } from '../db/db.js';
import app from '../api.mjs';

let stubSetCollection;
let stubReadMany;
let stubConnect;
let stubReadOne;
let stubReadAll;
let stubGetPovertyAgeDataByNeighborhood;
describe('GET api/poverty/income', () => {
  beforeEach(() => {
    setStub();
  });
  afterEach(() => {
    restoreStub();
  });

  it('should respond with a json array', async () => {
    const resp = await request(app).get('/api/poverty/income');
    expect(stubSetCollection.calledOnce).to.be.true;
    expect(stubReadAll.calledOnce).to.be.true;
    // Expected to return [{Quart: Anjou}]
    expect(resp.body[0]['Quart']).to.equal(getMockData()['Quart']);
  });
  it('should respond with a status code 200', async () => {
    const resp = await request(app).get('/api/poverty/income');
    expect(resp.statusCode).to.equal(200);
  });
  it('should respond with a json array using a name', async () => {
    const resp = await request(app).get('/api/poverty/income/Anjou');
    expect(resp.body).to.deep.equal(getMockData());
  });
  it('should respond with a status code 404', async () => {
    const resp = await request(app).get('/api/poverty/income/INVALID');
    expect(resp.statusCode).to.equal(404);
  });
});

describe('GET api/poverty/household', () => {
  beforeEach(() => {
    setStub();
  });
  afterEach(() => {
    restoreStub();
  });

  it('should respond with a json array', async () => {
    const resp = await request(app).get('/api/poverty/household');
    expect(stubSetCollection.calledOnce).to.be.true;
    expect(stubReadAll.calledOnce).to.be.true;
    expect(resp.body).to.deep.equal([getMockData()]);
  });
  it('should respond with a status code 200', async () => {
    const resp = await request(app).get('/api/poverty/household');
    expect(resp.statusCode).to.equal(200);
  });  
});



describe('GET api/poverty/age', () => {
  beforeEach(() => {
    setStub();
  });
  afterEach(() => {
    restoreStub();
  });

  it('should respond with a json array', async () => {
    const resp = await request(app).get('/api/poverty/age');
    expect(stubSetCollection.calledOnce).to.be.true;
    expect(stubReadAll.calledOnce).to.be.true;
    expect(resp.body).to.deep.equal([getMockData()]);
  });
  it('should respond with a status code 200', async () => {
    const resp = await request(app).get('/api/poverty/age');
    expect(resp.statusCode).to.equal(200);
  });  
});

describe('GET /api/poverty/age/:neighborhood', () => {
  beforeEach(() => {
    setStub();
  });
  afterEach(() => {
    restoreStub();
  });

  it('should respond with JSON data for a valid neighborhood', async () => {
    stubGetPovertyAgeDataByNeighborhood.resolves(getMockAgeData());    
    const resp = await request(app).get('/api/poverty/age/anjou');
    expect(stubSetCollection.calledOnce).to.be.true;
    expect(resp.statusCode).to.equal(200);
    expect(resp.body).to.deep.equal(getMockAgeData());
  });

  it('should return 404 for an invalid neighborhood', async () => {
    const resp = await request(app).get('/api/poverty/age/InvalidName');
    expect(resp.statusCode).to.equal(404);
    expect(resp.body.error).to.equal('The neighbourhood does not exist');
  });
});



function getMockData() {
  return {
    Quart: 'Anjou',
    'PB - Immigrantes récentes (2016 à 2021) sous le SFR-ApI': 15.2,
  };
}

function setStub() {
  stubConnect = sinon.stub(db, 'connect').resolves();
  stubSetCollection = sinon.stub(db, 'setCollection');
  stubSetCollection.resolves();
  // Setting the mock data as an array or simple object
  stubReadMany = sinon.stub(db, 'readMany');
  stubReadMany.resolves([getMockData()]);
  stubReadAll = sinon.stub(db, 'readAll');
  stubReadAll.resolves([getMockData()]);
  stubReadOne = sinon.stub(db, 'readOne');
  stubReadOne.resolves(getMockData());
  stubGetPovertyAgeDataByNeighborhood = sinon.stub(db, 'getPovertyAgeDataByNeighborhood').resolves(getMockAgeData());

}

function restoreStub() {
  stubSetCollection.restore();
  stubReadMany.restore();
  stubConnect.restore();
  stubReadAll.restore();
  stubReadOne.restore();
  stubGetPovertyAgeDataByNeighborhood.restore();
}

function getMockAgeData() {
  return {
    Quart: 'Anjou',
    'MPC population totale': { Nombre: '3240', Pourcentage: '7.7' },
    'MPC 12 à 18 ans': { Nombre: '220', Pourcentage: '7.3' },
    'MPC 18 à 24 ans': { Nombre: '255', Pourcentage: '8.5' },
    'MPC 24 à 44 ans': { Nombre: '915', Pourcentage: '9.1' },
    'MPC 45 à 64 ans': { Nombre: '815', Pourcentage: '7.3' },
    'MPC 65 à 84 ans': { Nombre: '380', Pourcentage: '4.9' },
    'MPC 85 ans et plus': { Nombre: '30', Pourcentage: '2.9' }
  };
}