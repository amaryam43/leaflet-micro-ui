import L from "leaflet";
import type { Icon, MarkerOptions } from "leaflet";
import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

const defaultIcon: Icon = new L.Icon({
  iconUrl: markerIcon,
  iconRetinaUrl: markerIcon2x,
  shadowUrl: markerShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

// Type assertion to ensure proper typing
(L.Marker.prototype.options as MarkerOptions).icon = defaultIcon;

// Alternative approach using a custom function
export const setDefaultMarkerIcon = (): void => {
  L.Marker.prototype.options.icon = defaultIcon;
};

// You can also create a custom marker class
export class DefaultMarker extends L.Marker {
  constructor(latlng: L.LatLngExpression, options?: MarkerOptions) {
    const mergedOptions: MarkerOptions = {
      icon: defaultIcon,
      ...options
    };
    super(latlng, mergedOptions);
  }
}