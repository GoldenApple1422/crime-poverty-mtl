import { expect } from 'chai';
import sinon from 'sinon';
import {addCrimeData, addPovertyData} from '../utils/seed.js';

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
    sinon.restore();
  });

  it('should call readCrimeData and then add crime', async () =>{
    const stubReadCrimeData = sinon.stub().resolves([{ mock: 'crime' }]);
    const numbCrime = await addCrimeData(stubDb, stubReadCrimeData);
    expect(stubDb.setCollection.calledWith('crimes')).to.be.true;
    expect(stubDb.createMany.calledOnce).to.be.true;
    expect(numbCrime).to.equal(1);
  });

  it('should call readPovertyData 3 times for MPC, pauv, and SFR', async () => {
    const stubReadPovertyData = sinon.stub().resolves([{ mock: 'poverty' }]);
    await addPovertyData(stubDb, stubReadPovertyData);
    expect(stubDb.setCollection.callCount).to.equal(3);
    expect(stubReadPovertyData.callCount).to.equal(3);
  });

});
