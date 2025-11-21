import request from 'supertest';
import { expect } from 'chai';
import app from '../api.mjs';
import sinon from 'sinon';

/**
 * Testing the boundaries API call in api.mjs
 */
describe('GET /boundaries', () => {
  let stubGetBoundaries;

  beforeEach(() => {
    app.cache.clear();
    app.povertyCache.clear();
    app.crimeCache.clear();
  });

  afterEach(() => {
    stubGetBoundaries.restore();
  });
  it('should respond with the boundaries of the boroughs', async () => {
    stubGetBoundaries = sinon.stub(app, 'getBoundaries').resolves(mockData);
    const resp = await request(app).get('/boundaries');
    expect(resp.statusCode).to.equal(200);
    expect(resp.body).to.deep.equal(mockData);
    expect(resp.body.length).to.equal(19);
  });
  it('should respond with status code 500 for no boundaries', async () => {
    // https://sinonjs.org/releases/latest/stubs
    stubGetBoundaries = sinon.stub(app, 'getBoundaries').resolves([]);
    const resp = await request(app).get('/boundaries');
    expect(resp.statusCode).to.equal(500);
    expect(resp.body.error).to.equal('No boroughs found');
  });
  it('should respond with status code 500 for not enough boundaries', async () => {
    // https://sinonjs.org/releases/latest/stubs
    stubGetBoundaries = sinon.stub(app, 'getBoundaries').resolves(['data']);
    const resp = await request(app).get('/boundaries');
    expect(resp.statusCode).to.equal(500);
    expect(resp.body.error).to.equal('Not all boroughs found');
  });
});

const mockData = [
  {
    'name': 'test',
    'simple_shape': {
      'type': 'MultiPolygon',
      'coordinates': [
        [
          [
            [-73.5516506199272, 45.4907911495834]
          ]
        ]
      ]
    }
  },
  {
    'name': 'test',
    'simple_shape': {
      'type': 'MultiPolygon',
      'coordinates': [
        [
          [
            [-73.5516506199272, 45.4907911495834]
          ]
        ]
      ]
    }
  },
  {
    'name': 'test',
    'simple_shape': {
      'type': 'MultiPolygon',
      'coordinates': [
        [
          [
            [-73.5516506199272, 45.4907911495834]
          ]
        ]
      ]
    }
  },
  {
    'name': 'test',
    'simple_shape': {
      'type': 'MultiPolygon',
      'coordinates': [
        [
          [
            [-73.5516506199272, 45.4907911495834]
          ]
        ]
      ]
    }
  },
  {
    'name': 'test',
    'simple_shape': {
      'type': 'MultiPolygon',
      'coordinates': [
        [
          [
            [-73.5516506199272, 45.4907911495834]
          ]
        ]
      ]
    }
  },
  {
    'name': 'test',
    'simple_shape': {
      'type': 'MultiPolygon',
      'coordinates': [
        [
          [
            [-73.5516506199272, 45.4907911495834]
          ]
        ]
      ]
    }
  },
  {
    'name': 'test',
    'simple_shape': {
      'type': 'MultiPolygon',
      'coordinates': [
        [
          [
            [-73.5516506199272, 45.4907911495834]
          ]
        ]
      ]
    }
  },
  {
    'name': 'test',
    'simple_shape': {
      'type': 'MultiPolygon',
      'coordinates': [
        [
          [
            [-73.5516506199272, 45.4907911495834]
          ]
        ]
      ]
    }
  },
  {
    'name': 'test',
    'simple_shape': {
      'type': 'MultiPolygon',
      'coordinates': [
        [
          [
            [-73.5516506199272, 45.4907911495834]
          ]
        ]
      ]
    }
  },
  {
    'name': 'test',
    'simple_shape': {
      'type': 'MultiPolygon',
      'coordinates': [
        [
          [
            [-73.5516506199272, 45.4907911495834]
          ]
        ]
      ]
    }
  },
  {
    'name': 'test',
    'simple_shape': {
      'type': 'MultiPolygon',
      'coordinates': [
        [
          [
            [-73.5516506199272, 45.4907911495834]
          ]
        ]
      ]
    }
  },
  {
    'name': 'test',
    'simple_shape': {
      'type': 'MultiPolygon',
      'coordinates': [
        [
          [
            [-73.5516506199272, 45.4907911495834]
          ]
        ]
      ]
    }
  },
  {
    'name': 'test',
    'simple_shape': {
      'type': 'MultiPolygon',
      'coordinates': [
        [
          [
            [-73.5516506199272, 45.4907911495834]
          ]
        ]
      ]
    }
  },
  {
    'name': 'test',
    'simple_shape': {
      'type': 'MultiPolygon',
      'coordinates': [
        [
          [
            [-73.5516506199272, 45.4907911495834]
          ]
        ]
      ]
    }
  },
  {
    'name': 'test',
    'simple_shape': {
      'type': 'MultiPolygon',
      'coordinates': [
        [
          [
            [-73.5516506199272, 45.4907911495834]
          ]
        ]
      ]
    }
  },
  {
    'name': 'test',
    'simple_shape': {
      'type': 'MultiPolygon',
      'coordinates': [
        [
          [
            [-73.5516506199272, 45.4907911495834]
          ]
        ]
      ]
    }
  },
  {
    'name': 'test',
    'simple_shape': {
      'type': 'MultiPolygon',
      'coordinates': [
        [
          [
            [-73.5516506199272, 45.4907911495834]
          ]
        ]
      ]
    }
  },
  {
    'name': 'test',
    'simple_shape': {
      'type': 'MultiPolygon',
      'coordinates': [
        [
          [
            [-73.5516506199272, 45.4907911495834]
          ]
        ]
      ]
    }
  },
  {
    'name': 'test',
    'simple_shape': {
      'type': 'MultiPolygon',
      'coordinates': [
        [
          [
            [-73.5516506199272, 45.4907911495834]
          ]
        ]
      ]
    }
  },
];