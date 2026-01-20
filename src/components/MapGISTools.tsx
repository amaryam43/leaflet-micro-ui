import { useEffect } from "react";
import { useMap } from "react-leaflet";
import L, { Popup } from "leaflet";
import type { LeafletMouseEvent } from "leaflet";

const MapGISTools: React.FC = () => {
  const map = useMap();

  useEffect(() => {
    // Example: show coordinates on click
    const onClick = (e: LeafletMouseEvent) => {
      const popup: Popup = L.popup()
        .setLatLng(e.latlng)
        .setContent(
          `Lat: ${e.latlng.lat.toFixed(5)}, Lng: ${e.latlng.lng.toFixed(5)}`
        )
        .openOn(map);

      console.log(popup);
    };

    map.on("click", onClick);

    return () => {
      map.off("click", onClick);
    };
  }, [map]);

  return null;
};

export default MapGISTools;
