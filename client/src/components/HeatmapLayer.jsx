// Source - https://stackoverflow.com/questions/63640081/is-there-a-way-to-use-leaflet-heat-in-react
// Posted by t-wise
// Retrieved 2025-11-09, License - CC BY-SA 4.0

import { useEffect } from 'react';
import { LayerGroup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet.heat';
export default function HeatmapLayer({ crimes }){
    const map = useMap()
    useEffect(() => {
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
        }).addTo(map);
    }, [crimes, map]);

}
