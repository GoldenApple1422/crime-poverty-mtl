import { 
  MapContainer, 
  Marker,
  Polyline, 
  TileLayer
} from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import './Map.css';
import { Icon  } from 'leaflet';

// https://stackoverflow.com/questions/49441600/react-leaflet-marker-files-not-found
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

const customIcon = new Icon({
  iconUrl: icon,
  iconShadow: iconShadow,
  iconAnchor: [22, 30]
});

export default function Map({crimes}) {

    const attribution = '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors';
    const tileUrl = 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png';

    return (
        <div className="ui-container">
            <MapContainer
                center={[45.5, -73.6]}
                zoom={12}
                zoomControl={true}
                updateWhenZooming={false}
                updateWhenIdle={true}
                preferCanvas={true}
                minZoom={10}
                maxZoom={16}
            >
                <TileLayer
                    attribution={attribution}
                    url={tileUrl}
                />
                {crimes.map((crime) => {
                    return <Marker
                        icon={customIcon}
                        key={crime._id}
                        position={[crime.coordinates[1], crime.coordinates[0]]}
                    />

                })}
            </MapContainer>
        </div>
    );
}