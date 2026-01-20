import { useState } from "react";
import LeafletMap from "./components/LeafletMap";
import MapControls from "./components/MapControls";
import type { MapTheme, MapMarker } from "./types/map.types";
import { MapPin } from "lucide-react";

function App() {
  const [theme, setTheme] = useState<MapTheme>("light");
  const [zoom, setZoom] = useState(13);
  const [markers] = useState<MapMarker[]>([
    {
      position: [33.64636, 72.99708] as [number, number],
      title: "Rapidev",
      description: "Company",
      color: "purple",
    },
  ]);

  return (
    <div className="min-h-screen bg-linear-to-br from-gray-50 to-gray-100 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <header className="mb-8 text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="p-3 bg-blue-500 rounded-xl">
              <MapPin className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-4xl font-bold text-gray-800">
              Leaflet <span className="text-blue-500">Micro UI</span>
            </h1>
          </div>
          <p className="text-gray-600 max-w-2xl mx-auto">
            A standalone micro frontend application with interactive maps. This
            app can be embedded into other applications using Module Federation.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left sidebar */}
          <div className="lg:col-span-1">
            <div className="card bg-white rounded-2xl shadow-xl p-6 border border-gray-200">
              <h2 className="text-xl font-bold text-gray-800 mb-4">
                Map Information
              </h2>

              <div className="space-y-4">
                <div>
                  <h3 className="font-medium text-gray-700 mb-2">
                    Active Markers
                  </h3>
                  <div className="space-y-2">
                    {markers.map((marker, index) => (
                      <div
                        key={index}
                        className="p-3 bg-gray-50 rounded-lg border border-gray-200 hover:border-blue-300 transition-colors"
                      >
                        <div className="flex items-start justify-between">
                          <div>
                            <h4 className="font-medium text-gray-800">
                              {marker.title}
                            </h4>
                            {marker.description && (
                              <p className="text-sm text-gray-600 mt-1">
                                {marker.description}
                              </p>
                            )}
                          </div>
                          <div
                            className={`w-3 h-3 rounded-full bg-${marker.color}-500`}
                          ></div>
                        </div>
                        <div className="text-xs text-gray-500 mt-2">
                          {marker.position[0].toFixed(4)},{" "}
                          {marker.position[1].toFixed(4)}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-gray-200">
                  <h3 className="font-medium text-gray-700 mb-2">
                    Instructions
                  </h3>
                  <ul className="space-y-2 text-sm text-gray-600">
                    <li className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-1.5"></div>
                      <span>Click anywhere on the map to add a new marker</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-green-500 mt-1.5"></div>
                      <span>Click on markers to see details</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-purple-500 mt-1.5"></div>
                      <span>Use controls to change theme and zoom level</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Main map area */}
          <div className="lg:col-span-2">
            <div className="card bg-white rounded-2xl shadow-xl p-6 border border-gray-200">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-800">
                  Interactive Map
                </h2>
                <div className="text-sm text-gray-500">
                  Running on:{" "}
                  <span className="font-mono text-blue-500">
                    localhost:5001
                  </span>
                </div>
              </div>

              <MapControls
                theme={theme}
                zoom={zoom}
                onThemeChange={setTheme}
                onZoomIn={() => setZoom((z) => Math.min(z + 1, 18))}
                onZoomOut={() => setZoom((z) => Math.max(z - 1, 3))}
                onResetView={() => {
                  setZoom(13);
                  setTheme("light");
                }}
              />

              <LeafletMap
                zoom={zoom}
                theme={theme}
                markers={markers}
              />

              <div className="mt-6 text-center text-sm text-gray-500">
                <p>
                  This is a standalone Micro UI that can be embedded in other
                  applications
                </p>
                <p className="mt-1">
                  Built with React, TypeScript, Vite, and Leaflet
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
