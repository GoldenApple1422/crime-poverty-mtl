/**
 * Section component for inputting an address to be searched.
 * @param {Function} handleAddressSearch - Function to handle address search submission.
 * @param {Function} setAddress - Function to update the address state.
 */
export default function AddressSearchSection({ handleAddressSearch, setAddress }) {
  return (
    <div className="map-filter-control">
      <label htmlFor="address-search">
        Search by Address
      </label>
      <div>
        <form onSubmit={(e) => handleAddressSearch(e)} className="address-search-control">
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
  );
}