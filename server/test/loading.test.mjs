import { expect } from 'chai';
import sinon from 'sinon';
import * as seeding from '../utils/seed.js';
import * as reading from '../utils/filereader.mjs';

describe('Test Seeding and Loading', () => {
  let stubDb;
  beforeEach(()=>{
    stubDb = {
      connect: sinon.stub().resolves(),
      close: sinon.stub(),
      setCollection: sinon.stub().resolves(),
      dropCollection: sinon.stub().resolves(),
      createMany: sinon.stub().resolves(1)
    };
  });

  afterEach(()=>{
    stubDb.restore();
  });

  it('should call readCrimeData and then add crime', async () =>{
    const readStub = sinon.stub(reading, 'readCrimeData').resolves([{crime: 'Crime'}]);
    const numbCrime = await seeding.addCrimeData(stubDb);
    expect(readStub.calledOnce).to.be.true;
    expect(stubDb.setCollection.calledWidth('crimes')).to.be.true;
    expect(stubDb.createMany.calledOnce).to.be.true;
    expect(numbCrime).to.equal(1);
  });
});
