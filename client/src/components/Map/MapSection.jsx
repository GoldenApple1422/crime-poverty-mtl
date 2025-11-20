import { useState, Suspense, lazy, useEffect } from 'react';
import './MapSection.css';
import MapCrimeFilter from './MapCrimeFilter';
import AddressSearchSection from './AddressSearchSection';

// Lazy load the Map component
const Map = lazy(() => import('./Map'));

/**
 * MapSection component that encapsulates the map and its filtering controls.
 */
export default function MapSection() {
  const [data, setData] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [address, setAddress] = useState('');
  const defaultMTLCoords = [45.5, -73.6];
  // Default to Montreal coords
  const [center, setCenter] = useState(defaultMTLCoords);
  // Default zoom level
  const defaultZoom = 12;
  const [zoom, setZoom] = useState(defaultZoom);

  // Fetch boroughs here to avoid fetching them on every re-render
  const [boroughs, setBoroughs] = useState([]);
  useEffect(() => {
    /**
     * Fetches the boroughs from the server
     * by calling the /boundaries endpoint
     */
    async function fetchBoroughs() {
      const response = await fetch('/boundaries');
      const data = await response.json();
      setBoroughs(data);
    }
    fetchBoroughs();
  }, []);

  async function fetchData(filter) {
    setIsLoading(true);
    setError(null);
    try {
      const response = await fetch(`/api/crimes/${filter}`);
      const crimes = await response.json();
      if(!response.ok || !crimes) {
        throw new Error('Invalid response from server, no data found');
      }
      setData(crimes);
    } catch(error) {
      setError(`Error while fetching filtered crimes: ${error.message}`);
    } finally {
      setIsLoading(false);
    }
  }

  async function handleAddressSearch(e) {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    if(!address.trim()) {
      setCenter(defaultMTLCoords);
      setZoom(defaultZoom);
      setIsLoading(false);
      return;
    }
    try {
      const response = await fetch(`/coords/${address}`);
      const results = await response.json();
      if(!response.ok || !results) {
        throw new Error('Invalid response from server, no data found');
      }
      setCenter(results);
      setZoom(16);
    } catch(error) {
      setError(`Error while fetching coordinates: ${error.message}`);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <section className="map-section">

      <h2>Map</h2>

      <fieldset>
        <legend className="map-filter-legend">
          Filter Options:
        </legend>
        
        <section className="map-filter-section">
          <AddressSearchSection handleAddressSearch={handleAddressSearch} setAddress={setAddress} />
          <MapCrimeFilter fetchData={fetchData} />
        </section>

        {error && <p className="error">{error}</p>}
        {!error && 
          <Suspense fallback={<div className="loading-message-container">Loading map...</div>}>
            {isLoading ? 
              <div className="loading-message-container"><p>Loading map data...</p></div>
              : 
              <Map crimes={data} center={center} zoom={zoom} boroughs={boroughs} />
            }
          </Suspense>
        }
      </fieldset>

    </section>
  );
}