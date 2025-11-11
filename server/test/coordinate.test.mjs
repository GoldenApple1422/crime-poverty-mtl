import request from 'supertest';
import { expect } from 'chai';
import app from '../api.mjs';
import sinon from 'sinon';

/**
 * Testing the coords API call in api.mjs
 */
describe('GET /coords/:address', () => {
  let stubGetCoordinates;
  const mockData = [20.0, 20.0];
  afterEach(() => {
    stubGetCoordinates.restore();
  });
  // Taken from nomatim documentation
  // https://nominatim.org/release-docs/latest/api/Search/#examples
  it('should respond with the coordinates for a valid address', async () => {
    stubGetCoordinates = sinon.stub(app, 'getCoordinates').resolves(mockData);
    const resp = await request(app).get('/coords/17 Strada Pictor Alexandru Romano, Bukarest');
    expect(resp.statusCode).to.equal(200);
    expect(resp.body).to.deep.equal(mockData);
  });
  it('should respond with status code 500 for invalid address', async () => {
    // https://sinonjs.org/releases/latest/stubs
    stubGetCoordinates = sinon.stub(app, 'getCoordinates').throws(new Error('Failed to fetch coordinates'));
    const resp = await request(app).get('/coords/ThisIsAnInvalidAddress12345');
    expect(resp.statusCode).to.equal(500);
    expect(resp.body.error).to.equal('Failed to fetch coordinates');
  });
});