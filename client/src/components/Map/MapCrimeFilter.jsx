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
        <option value="default" selected disabled >-- Select a filter --</option>
        <option value="Infractions entrainant la mort" >Infractions entrainant la mort</option>
        <option value="Vol de véhicule à moteur" >Vol de véhicule à moteur</option>
        <option value="Méfait" >Méfait</option>
        <option value="">All</option>
      </select>
    </div>
  );
}