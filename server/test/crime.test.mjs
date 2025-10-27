import { expect } from 'chai';
import sinon from 'sinon';
import { db } from '../db/db.js';
import app from '../app.js';
let stubSetCollection;
let stubDBReadAll;

describe('GET api/crime/2021', () => {
  before(() => {
    stubSetCollection = sinon.stub(db, 'setCollection');
    stubSetCollection.resolves();

    stubDBReadAll = sinon.stub((db, 'readAll'));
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


});