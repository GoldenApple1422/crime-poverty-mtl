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
 */
export default function Map({crimes}) {

  const attribution = 
    '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors';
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