'use client';

import { useEffect, useRef, useState } from 'react';
import { CRMMachine } from '@/types';

interface MapProps {
  machines: CRMMachine[];
}

export default function Map({ machines }: MapProps) {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const [selectedMachine, setSelectedMachine] = useState<CRMMachine | null>(null);

  const getMarkerColor = (status: string) => {
    switch (status) {
      case 'Active':
        return '#10b981'; // green
      case 'Idle':
        return '#f59e0b'; // orange
      case 'Offline':
        return '#ef4444'; // red
      default:
        return '#6b7280'; // gray
    }
  };

  // Calculate center point of all machines
  const centerLat = machines.reduce((sum, m) => sum + m.lat, 0) / machines.length;
  const centerLng = machines.reduce((sum, m) => sum + m.lng, 0) / machines.length;

  useEffect(() => {
    // This is where you would initialize Mapbox or any other map library
    // For now, we'll create a simple visual representation
    console.log('Map would be initialized here with center:', { centerLat, centerLng });
  }, [centerLat, centerLng]);

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden h-full">
      <div className="p-4 border-b border-gray-200">
        <h2 className="text-xl font-bold text-gray-800">Live Machine Tracking</h2>
        <p className="text-sm text-gray-600 mt-1">
          Real-time location and status monitoring
        </p>
      </div>

      <div ref={mapContainerRef} className="relative h-[calc(100%-80px)]">
        {/* Map Placeholder with pseudo-map visualization */}
        <div className="w-full h-full bg-gradient-to-br from-blue-50 to-green-50 relative overflow-hidden">
          {/* Grid pattern to simulate map */}
          <div className="absolute inset-0 opacity-20">
            <div className="grid grid-cols-10 grid-rows-10 h-full">
              {Array.from({ length: 100 }).map((_, i) => (
                <div key={i} className="border border-gray-300"></div>
              ))}
            </div>
          </div>

          {/* Machine markers */}
          <div className="absolute inset-0">
            {machines.map((machine) => {
              // Simple positioning based on lat/lng normalized to screen coordinates
              const normalizedLat = ((machine.lat - 16) / 6) * 100; // Normalize between 16-22 degrees
              const normalizedLng = ((machine.lng - 72) / 7) * 100; // Normalize between 72-79 degrees

              return (
                <div
                  key={machine.id}
                  className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer transition-transform hover:scale-125"
                  style={{
                    left: `${normalizedLng}%`,
                    top: `${100 - normalizedLat}%`, // Invert Y axis
                  }}
                  onClick={() => setSelectedMachine(machine)}
                  title={`${machine.id} - ${machine.status}`}
                >
                  {/* Marker pin */}
                  <div className="relative">
                    <svg
                      width="32"
                      height="40"
                      viewBox="0 0 32 40"
                      className="drop-shadow-lg"
                    >
                      <path
                        d="M16 0C7.16 0 0 7.16 0 16c0 11 16 24 16 24s16-13 16-24c0-8.84-7.16-16-16-16z"
                        fill={getMarkerColor(machine.status)}
                      />
                      <circle cx="16" cy="16" r="6" fill="white" />
                    </svg>
                    {/* Pulse animation for active machines */}
                    {machine.status === 'Active' && (
                      <div
                        className="absolute top-0 left-1/2 transform -translate-x-1/2 w-8 h-8 rounded-full animate-ping opacity-75"
                        style={{ backgroundColor: getMarkerColor(machine.status) }}
                      />
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Selected machine info popup */}
          {selectedMachine && (
            <div className="absolute top-4 left-4 right-4 md:right-auto md:w-80 bg-white rounded-lg shadow-xl p-4 z-10 border-2 border-indigo-500">
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-lg font-bold text-gray-800">
                  {selectedMachine.id}
                </h3>
                <button
                  onClick={() => setSelectedMachine(null)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Model:</span>
                  <span className="font-semibold">{selectedMachine.model}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">CHC:</span>
                  <span className="font-semibold">{selectedMachine.chcName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Status:</span>
                  <span
                    className={`font-semibold ${
                      selectedMachine.status === 'Active'
                        ? 'text-green-600'
                        : selectedMachine.status === 'Idle'
                        ? 'text-orange-600'
                        : 'text-red-600'
                    }`}
                  >
                    {selectedMachine.status}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Utilization:</span>
                  <span className="font-semibold">
                    {selectedMachine.utilizationPercentage}%
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Idle Hours:</span>
                  <span className="font-semibold">{selectedMachine.idleHours}h</span>
                </div>
                <div className="pt-2 border-t">
                  <span className="text-gray-600 text-xs">Last Reported:</span>
                  <p className="text-xs text-gray-500">
                    {new Date(selectedMachine.lastReported).toLocaleString()}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Legend */}
          <div className="absolute bottom-4 right-4 bg-white rounded-lg shadow-lg p-3">
            <h4 className="text-sm font-semibold text-gray-800 mb-2">Status</h4>
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-xs">
                <div
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: '#10b981' }}
                />
                <span>Active</span>
              </div>
              <div className="flex items-center gap-2 text-xs">
                <div
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: '#f59e0b' }}
                />
                <span>Idle</span>
              </div>
              <div className="flex items-center gap-2 text-xs">
                <div
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: '#ef4444' }}
                />
                <span>Offline</span>
              </div>
            </div>
          </div>

          {/* Note about real Mapbox implementation */}
          <div className="absolute top-4 right-4 bg-blue-100 text-blue-800 px-3 py-2 rounded-lg text-xs max-w-xs">
            <p className="font-semibold mb-1">🗺️ Map Placeholder</p>
            <p>
              To use real Mapbox: Install react-map-gl and add your Mapbox API key
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
