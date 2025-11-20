/**
 * MapCrimeFilter component that provides a dropdown to filter crimes by category.
 * @param {Function} fetchData - Function to fetch data based on selected filter.
 */
export default function MapCrimeFilter({ fetchData }) {
  return (
    <div className="map-filter-control">
      <label htmlFor="filter">
        Filter by Crime Category:
      </label>
      <select
        name="filter"
        id="filter"
        onChange={(e) => {
          fetchData(e.target.value);
        }}
        className="filter-control"
      >
        <option value="default" selected disabled className="montserrat-font">-- Select a filter --</option>
        <option value="Infractions entrainant la mort" className="montserrat-font">Infractions entrainant la mort</option>
        <option value="Vol de véhicule à moteur" className="montserrat-font">Vol de véhicule à moteur</option>
        <option value="Méfait" className="montserrat-font">Méfait</option>
        <option value="">All</option>
      </select>
    </div>
  );
}