import { 
  MapContainer, 
  Polyline, 
  TileLayer
} from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { useEffect, useState } from 'react';

export default function Map() {

    const [data, setData] = useState([]);
    const attribution = '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors';
    const tileUrl = 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png';

    useEffect(() => {
        async function getData() {
            const response = await fetch('/api/crimes/');
            const crimes = await response.json();
            setData(crimes);
        }
        getData();
    }, []);

    return (
        <div>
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
                    url={tileUrl}
                    attribution={attribution}
                />
                {data.map((crime) => {
                    <Marker
                        position={crime.coordinates}
                    />

                })}
            </MapContainer>
        </div>
    );
}