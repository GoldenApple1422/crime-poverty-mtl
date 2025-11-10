import { useState } from 'react';
import Map from './Map';
import './MapSection.css';
import MapCrimeFilter from './MapCrimeFilter';

export default function MapSection() {
  const [data, setData] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [address, setAddress] = useState('');
  // // Default to Montreal coords
  const [center, setCenter] = useState([45.5, -73.6]);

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
    
    try {
      const response = await fetch(`/coords/${address}`);
      const results = await response.json();
      if(!response.ok || !results) {
        throw new Error('Invalid response from server, no data found');
      }
      setCenter(results);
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
          <div className="map-filter-control">
            <label htmlFor="address-search">
              Search by Address
            </label>
            <div className="address-search-control">
              <form onSubmit={(e) => handleAddressSearch(e)}>
                <input
                  name="address-search"
                  type="text"
                  placeholder="Enter Address Here"
                  className="filter-control"
                  onChange={(e) => setAddress(e.target.value)}
                />
                <button
                  htmlFor="address-search"
                  type="submit"
                >
                  Enter
                </button>
              </form>
            </div>
          </div>
          <MapCrimeFilter fetchData={fetchData} />
        </section>

        {error && <p className="error">{error}</p>}
        {!error && (isLoading 
          ? <div className="loading-message-container"><p>Loading map data...</p></div>
          : <Map crimes={data} center={center} />
        )}
      </fieldset>
    </section>
  );
}