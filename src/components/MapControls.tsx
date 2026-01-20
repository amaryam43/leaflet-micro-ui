import type { FC } from 'react'
import type { MapTheme } from '../types/map.types'
import { 
  ZoomIn, 
  ZoomOut, 
  RefreshCw, 
  Sun, 
  Moon, 
  Map, 
  Satellite 
} from 'lucide-react'

interface MapControlsProps {
  theme: MapTheme
  zoom: number
  onThemeChange: (theme: MapTheme) => void
  onZoomIn: () => void
  onZoomOut: () => void
  onResetView: () => void
  onAddMarker?: () => void
}

const MapControls: FC<MapControlsProps> = ({
  theme,
  zoom,
  onThemeChange,
  onZoomIn,
  onZoomOut,
  onResetView,
  onAddMarker
}) => {
  const themeIcons = {
    light: <Sun size={16} />,
    dark: <Moon size={16} />,
    street: <Map size={16} />,
    satellite: <Satellite size={16} />
  }

  return (
    <div className="bg-white/95 backdrop-blur-sm rounded-xl shadow-lg p-4 mb-4 border border-gray-100">
      <div className="flex flex-wrap items-center justify-between gap-4">
        {/* Left controls */}
        <div className="flex items-center gap-3">
          <div className="flex items-center space-x-2">
            <span className="text-sm font-medium text-gray-700">Theme:</span>
            <div className="flex bg-gray-100 rounded-lg p-1">
              {(['light', 'dark', 'street', 'satellite'] as MapTheme[]).map((t) => (
                <button
                  key={t}
                  onClick={() => onThemeChange(t)}
                  className={`px-3 py-1.5 rounded-md text-sm font-medium transition-all duration-200 flex items-center gap-2 ${
                    theme === t 
                      ? 'bg-white shadow text-blue-600' 
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                  }`}
                >
                  {themeIcons[t]}
                  {t.charAt(0).toUpperCase() + t.slice(1)}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Center controls */}
        <div className="flex items-center gap-2">
          <div className="flex items-center bg-gray-100 rounded-lg p-1">
            <button
              onClick={onZoomOut}
              className="p-2 hover:bg-gray-200 rounded-md transition-colors disabled:opacity-50"
              disabled={zoom <= 3}
              title="Zoom Out"
            >
              <ZoomOut size={20} className="text-gray-700" />
            </button>
            
            <div className="px-4 py-2">
              <span className="text-sm font-semibold text-gray-800">
                Zoom: <span className="text-blue-600">{zoom}x</span>
              </span>
            </div>
            
            <button
              onClick={onZoomIn}
              className="p-2 hover:bg-gray-200 rounded-md transition-colors disabled:opacity-50"
              disabled={zoom >= 18}
              title="Zoom In"
            >
              <ZoomIn size={20} className="text-gray-700" />
            </button>
          </div>
        </div>

        {/* Right controls */}
        <div className="flex items-center gap-2">
          {onAddMarker && (
            <button
              onClick={onAddMarker}
              className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors duration-200 text-sm font-medium flex items-center gap-2"
            >
              <span>+</span>
              Add Marker
            </button>
          )}
          
          <button
            onClick={onResetView}
            className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors duration-200 text-sm font-medium flex items-center gap-2"
          >
            <RefreshCw size={16} />
            Reset View
          </button>
        </div>
      </div>
    </div>
  )
}

export default MapControls