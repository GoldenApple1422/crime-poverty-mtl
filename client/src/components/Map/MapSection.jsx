import { useState } from 'react';
import Map from './Map';
import './MapSection.css';
import MapCrimeFilter from './MapCrimeFilter';

export default function MapSection() {
  const [data, setData] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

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

  return (
    <section className="map-section">
      <h2>Map</h2>
      <fieldset>
        <legend className="map-filter-legend">
          Filter Options:
        </legend>
        

        <section className="map-filter-section">
          <MapCrimeFilter fetchData={fetchData} />
        </section>

        {error && <p className="error">{error}</p>}
        {!error && (isLoading 
          ? <div className="loading-message-container"><p>Loading map data...</p></div>
          : <Map crimes={data} />
        )}
      </fieldset>
    </section>
  );
}