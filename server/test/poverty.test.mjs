import { expect } from 'chai';
import request from 'supertest';
import sinon from 'sinon';
import { db } from '../db/db.js';
import app from '../api.mjs';

let stubSetCollection;
let stubReadMany;
let stubConnect;

describe('GET api/poverty/income', () => {
  let mockData;
  before(() => {
    mockData = getMockData();
  });
  beforeEach(() => {
    setStub(mockData);
  });
  afterEach(() => {
    restoreStub();
  });

  it('should respond with a json array', async () => {
    const resp = await request(app).get('/api/poverty/income');
    expect(stubSetCollection.calledOnce).to.be.true;
    expect(stubReadMany.calledOnce).to.be.true;
    expect(resp.body).to.deep.equal(mockData);
  });
  it('should respond with a status code 200', async () => {
    const resp = await request(app).get('/api/poverty/income');
    expect(resp.statusCode).to.equal(200);
  });
   
});

describe('GET api/poverty/household', () => {
  let mockData;
  before(() => {
    mockData = getMockData();

  });
  beforeEach(() => {
    setStub(mockData);
  });
  afterEach(() => {
    restoreStub();
  });

  it('should respond with a json array', async () => {

  });
  it('should respond with a status code 200', async () => {

  });  
});



describe('GET api/poverty/age', () => {
  let mockData;
  before(() => {
    mockData = getMockData();
  });
  beforeEach(() => {
    setStub(mockData);
  });
  afterEach(() => {
    restoreStub();
  });

  it('should respond with a json array', async () => {

  });
  it('should respond with a status code 200', async () => {

  });  
});


function getMockData() {
  return {
    Quart: 'Anjou',
    'Ensemble des ménages en situation de pauvreté selon la MPC (MT)': {
      Nombre: 1685,
      Pourtcentage: 9
    },
    'MT - Sans besoins impérieux en matière de logement': {
      Nombre: 530,
      Pourtcentage: 3.1
    },
  };
}

function setStub(mockData) {
  stubConnect = sinon.stub(db, 'connect').resolves();
  stubSetCollection = sinon.stub(db, 'setCollection');
  stubSetCollection.resolves();

  stubReadMany = sinon.stub(db, 'readMany');
  stubReadMany.resolves(mockData);
}

function restoreStub() {
  stubSetCollection.restore();
  stubReadMany.restore();
  stubConnect.restore();
}