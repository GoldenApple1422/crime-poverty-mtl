import { 
  MapContainer, 
  TileLayer,
  LayersControl, 
  LayerGroup
} from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import './Map.css';
import HeatmapLayer from './HeatmapLayer';
import MapMarker from './MapMarker';

/**
 * Map component that displays a Leaflet map with crime markers and a heatmap layer.
 * @param {Array} crimes - Array of crime objects with coordinates.
 * @param {Array} center - Center coordinates for the map [latitude, longitude].
 * @param {number} zoom - Zoom level for the map.
 */
export default function Map({crimes, center, zoom}) {

  const attribution = 
    '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors';
  const tileUrl = 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png';

  return (
    <div className="ui-container">
      <MapContainer
        center={center}
        zoom={zoom}
        zoomControl={true}
        updateWhenZooming={false}
        updateWhenIdle={true}
        preferCanvas={true}
        minZoom={12}
        maxZoom={18}
      >
        {/* https://react-leaflet.js.org/docs/example-layers-control */}
        <LayersControl position="topright">
          {/* https://stackoverflow.com/
            questions/51046646/react-leaflet-layerscontroll-baselayer-object-example */}
          <LayersControl.BaseLayer checked name="Regular Map">
            <TileLayer
              attribution={attribution}
              url={tileUrl}
            />
          </LayersControl.BaseLayer>
          <LayersControl.Overlay name="Crime Markers">
            <LayerGroup>
              {crimes.map((crime) => {
                return <MapMarker key={crime._id} crime={crime} />;
              })}
            </LayerGroup>
          </LayersControl.Overlay>
          <LayersControl.Overlay checked name="Heatmap Layer">
            <HeatmapLayer crimes={crimes} />
          </LayersControl.Overlay>
        </LayersControl>
      </MapContainer>
    </div>
  );
}