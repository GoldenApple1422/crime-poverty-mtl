import { Polygon, Tooltip } from 'react-leaflet';

/**
 * Renders the polygon that represents a borough
 * @param {object} borough The borough to render
 * @param {string} color The color of the polygon
 */
export default function BoroughBoundary({ borough, color }) {
  const shape = borough.simple_shape;

  if (!shape) return null;

  // Convert GeoJSON format [lng, lat] to expected Leaflet [lat, lng]
  const toLatLng = ([lng, lat]) => [lat, lng];

  /**
   * Renders the polygon given the coordinates
   * @param {Array} coords The coordinates of the polygon
   * @param {string} key The key for the polygon
   * @returns 
   */
  function renderPolygon(coords, key) {
    return (
      // https://react-leaflet.js.org/docs/v3/example-vector-layers
      <Polygon
        key={key}
        positions={coords.map(ring => ring.map(toLatLng))}
        pathOptions={{
          color,
          weight: 2,
          fillOpacity: 0.2,
        }}
      >
        {/* https://react-leaflet.js.org/docs/example-tooltips */}
        <Tooltip>{borough.name}</Tooltip>
      </Polygon>
    );
  };

  /**
   * Returns the polygons that represent the borough
   * since it can be a multipolygon (as seen in the JSON data), one borough holds an array of coordinates
   */
  return shape.coordinates.map((coords, i) =>
    renderPolygon(coords, `${borough.name}_${i}`)
  );
}
