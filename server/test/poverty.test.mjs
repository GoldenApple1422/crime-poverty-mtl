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