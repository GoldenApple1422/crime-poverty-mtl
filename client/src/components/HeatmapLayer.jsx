// Source - https://stackoverflow.com/questions/63640081/is-there-a-way-to-use-leaflet-heat-in-react
// Posted by t-wise
// Retrieved 2025-11-09, License - CC BY-SA 4.0

import { useEffect, useRef } from 'react';
import { LayerGroup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet.heat';

/**
 * HeatmapLayer component that adds a heatmap layer to a Leaflet map.
 * @param {Array} crimes - Array of crime objects with coordinates.
 */
export default function HeatmapLayer({ crimes }){
    // ref to the layer group to which we'll add the heatmap layer
    // only way to add the heatmap since the actual heat data is not a react component
    const layerRef = useRef();
    useEffect(() => {
        // Could be null if the crimes has not yet loaded
        const points = crimes ? 
        crimes.map((r) => {
            return [r.coordinates[0], r.coordinates[1]]; // lat lng
        }): [];
        // https://github.com/Leaflet/Leaflet.heat/blob/gh-pages/README.md
        // Reference section shows the options for heatlayer
        L.heatLayer(points, {
            radius: 25,
            blur: 20,
            maxZoom: 17,
            minOpacity: 0.3,
            max: 1.0,
            gradient: {
                0.2: 'lightblue',
                0.4: 'green',
                0.6: 'yellow',
                0.8: 'orange',
                1.0: 'red'
            },
        }).addTo(layerRef.current);
    }, [crimes]);
    return (
        <LayerGroup ref={layerRef} />
    )
}
