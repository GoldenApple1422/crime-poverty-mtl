import { expect } from 'chai';
import sinon from 'sinon';
import { db } from '../db/db.js';

let stubSetCollection;
let stubDBReadAll;

describe('GET /crime/crimes', () => {
  before(() => {
    stubSetCollection = sinon.stub(db, 'setCollection');
    stubSetCollection.resolves();
    stubDBReadAll = sinon.stub((db, 'readAll'));
    stubDBReadAll.resolves([{
      categorie: 'Vol',
      date: '2021-09-13',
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
});
it('should compute the sum', () => {
  expect(1 + 1).to.equal(2);
});