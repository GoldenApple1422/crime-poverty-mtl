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
    expect(resp.body).to.deep.equal([getMockData()]);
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
    expect(stubReadMany.calledOnce).to.be.true;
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
    expect(stubReadMany.calledOnce).to.be.true;
    expect(resp.body).to.deep.equal([getMockData()]);
  });
  it('should respond with a status code 200', async () => {
    const resp = await request(app).get('/api/poverty/age');
    expect(resp.statusCode).to.equal(200);
  });  
});


function getMockData() {
  return {
    Quart: 'Anjou',
    'PB - Immigrantes récentes (2016 à 2021) sous le SFR-ApI': 15.2,
    'PR - Immigrantes récentes (2016 à 2021) sous le SFR-ApI': 12.7,
    'Personnes autochtones sous le SFR-ApI': 18.4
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

}

function restoreStub() {
  stubSetCollection.restore();
  stubReadMany.restore();
  stubConnect.restore();
  stubReadAll.restore();
  stubReadOne.restore();
}