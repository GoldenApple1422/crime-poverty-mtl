import { expect } from 'chai';
import {request} from 'supertest';
import sinon from 'sinon';
import { db } from '../db/db.js';
import app from '../app.js';
let stubSetCollection;
let stubDBReadAll;

describe('GET api/crimes', () => {
  before(() => {
    stubSetCollection = sinon.stub(db, 'setCollection');
    stubSetCollection.resolves();

    stubDBReadAll = sinon.stub((db, 'readMany'));
    stubDBReadAll.resolves([{
      categorie: 'Vol',
      date: new Date('2021-11-11T00:00:00.000Z'),
      quart: 'jour',
      pdq: '30',
      X: '50.0',
      Y: '50.0',
      type: 'Point',
      coordinates: [
        50.0, 50.0
      ]
    }]);
  });
  after(() => {
    stubSetCollection.restore();
    stubDBReadAll.restore();
  });

  it('should respond with the json array', async () => {
    const resp = await request(app).get('api/crimes');
    expect(resp.body).to.deep.equal([{
      categorie: 'Vol',
      date: new Date('2021-11-11T00:00:00.000Z'),
      quart: 'jour',
      pdq: '30',
      X: '50.0',
      Y: '50.0',
      type: 'Point',
      coordinates: [
        50.0, 50.0
      ]
    }]);
  });
  
  it('should respond with status code 200', async () => {
    const resp = await request(app).get('api/crimes');
    expect(resp.statusCode).to.equal(200);

  });
});