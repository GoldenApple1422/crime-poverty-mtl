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
    mockData = [];
  });
  beforeEach(() => {

  });
  afterEach(() => {
    
  });
});

describe('GET api/poverty/household', () => {
  let mockData;
  before(() => {
    mockData = [];
  });
  beforeEach(() => {

  });
  afterEach(() => {
    
  });
});



describe('GET api/poverty/age', () => {
  let mockData;
  before(() => {
    mockData = [];
  });
  beforeEach(() => {

  });
  afterEach(() => {
    
  });
});