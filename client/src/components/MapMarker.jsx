// https://stackoverflow.com/questions/49441600/react-leaflet-marker-files-not-found
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';
import { Icon } from 'leaflet';
import { 
  Marker,
  Popup,
} from 'react-leaflet';

// https://leafletjs.com/examples/custom-icons
const customIcon = new Icon({
  iconUrl: icon,
  iconShadow: iconShadow,
  iconAnchor: [12, 41],
  popupAnchor: [0, -45],
});

/**
 * The map marker component for a crime location which displays details on click.
 * @param {Object} crime - The crime object containing details and coordinates.
 */
export default function MapMarker({ crime }) {
  const formattedDate = new Date(crime.DATE).toLocaleString();
  const formattedQuart = crime.QUART.slice(0, 1).toUpperCase() + crime.QUART.slice(1).toLowerCase();
  return (
    <Marker
      icon={customIcon}
      key={crime._id}
      position={crime.coordinates}
    >
      <Popup>
        <p>{crime.CATEGORIE}</p>
        <p>{formattedDate}</p>
        <p>{formattedQuart}</p>
      </Popup>
    </Marker>
  );
}