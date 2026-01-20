// In LeafletMap.tsx
import { useEffect } from 'react'
import type { FC } from 'react'
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet' // Add useMap
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import type { MapMarker, MapTheme } from '../types/map.types'
// import MapGISTools from './MapGISTools'

interface LeafletMapProps {
  className?: string
  zoom?: number // Add explicit zoom prop
  center?: [number, number] // Add center prop for completeness
  theme?: MapTheme
  markers?: MapMarker[]
  onMapClick?: (lat: number, lng: number) => void
  onMarkerClick?: (marker: MapMarker) => void
}

// Add this component to handle zoom changes
const MapController: FC<{ zoom?: number; center?: [number, number] }> = ({ zoom, center }) => {
  const map = useMap()
  
  useEffect(() => {
    if (zoom !== undefined && zoom !== map.getZoom()) {
      map.setZoom(zoom)
    }
  }, [zoom, map])
  
  useEffect(() => {
    if (center && (center[0] !== map.getCenter().lat || center[1] !== map.getCenter().lng)) {
      map.setView(center, map.getZoom())
    }
  }, [center, map])
  
  return null
}

const LeafletMap: FC<LeafletMapProps> = ({
  className = '',
  zoom= 13, 
  center=[33.64636, 72.99708],
  theme = 'light',
  markers = [],
  onMarkerClick,
}) => {

  const tileLayers = {
    light: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
    dark: 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png',
    street: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
    satellite: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'
  }

  const getTileLayer = (theme: MapTheme) => {
    return (
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url={tileLayers[theme]}
      />
    )
  }

  const createCustomIcon = (color: string = 'blue') => {
    return L.divIcon({
      html: `
        <div class="relative">
          <div class="w-6 h-6 rounded-full bg-${color}-500 border-2 border-white shadow-lg animate-pulse-slow"></div>
          <div class="absolute inset-0 rounded-full bg-${color}-500 opacity-20 animate-ping"></div>
        </div>
      `,
      className: 'custom-leaflet-icon',
      iconSize: [24, 24],
      iconAnchor: [12, 12]
    })
  }

  return (
    <div className={`leaflet-map-container ${className}`}>
      <div className="relative w-full h-125 rounded-xl overflow-hidden shadow-lg border border-gray-200">
        <MapContainer
          className="w-full h-full"
          center={center} // Use prop if provided
          zoom={zoom} // Use prop if provided
          zoomControl={false}
          minZoom={3}
          maxZoom={18}
        >
          {getTileLayer(theme)}

          {/* <MapGISTools></MapGISTools> */}
          
          {/* Add MapController to handle zoom/center updates */}
          <MapController zoom={zoom} center={center} />
          
          {markers.map((marker, index) => (
            <Marker
              key={index}
              position={marker.position}
              icon={createCustomIcon(marker.color || 'blue')}
              eventHandlers={{
                click: () => onMarkerClick && onMarkerClick(marker)
              }}
            >
              <Popup className="rounded-lg shadow-xl">
                <div className="p-2 min-w-50">
                  <h3 className="font-bold text-lg text-gray-800 mb-1">{marker.title}</h3>
                  {marker.description && (
                    <p className="text-gray-600 mb-2">{marker.description}</p>
                  )}
                  <div className="text-sm text-gray-500 space-y-1">
                    <p>Latitude: {marker.position[0].toFixed(4)}</p>
                    <p>Longitude: {marker.position[1].toFixed(4)}</p>
                  </div>
                  <button 
                    onClick={() => onMarkerClick && onMarkerClick(marker)}
                    className="mt-3 w-full py-1.5 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors text-sm"
                  >
                    View Details
                  </button>
                </div>
              </Popup>
            </Marker>
          ))}
        
        </MapContainer>
        
        {/* Map attribution */}
        <div className="absolute bottom-2 left-2 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-lg text-xs text-gray-600 shadow-sm">
          Leaflet Micro UI • Click to add markers
        </div>
      </div>
    </div>
  )
}

export default LeafletMap