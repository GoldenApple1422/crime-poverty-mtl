import { useState } from 'react';
import Map from './Map';
import './MapSection.css';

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
          <label htmlFor="filter">
            Filter by Crime Category:
          </label>
          <select
            name="filter"
            id="filter"
            onChange={(e) => {
              fetchData(e.target.value);
            }}
          >
            <option value="default" selected disabled>Select a filter</option>
            <option value="Infractions entrainant la mort">Infractions entrainant la mort</option>
            <option value="Vol de véhicule à moteur">Vol de véhicule à moteur</option>
            <option value="Méfait">Méfait</option>
            <option value="">All</option>
          </select>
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