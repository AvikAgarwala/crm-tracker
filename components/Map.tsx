'use client';

import { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import { CRMMachine } from '@/types';
import 'leaflet/dist/leaflet.css';

interface MapProps {
  machines: CRMMachine[];
}

// Component to handle map centering
function MapCenter({ center }: { center: [number, number] }) {
  const map = useMap();
  useEffect(() => {
    map.setView(center, map.getZoom());
  }, [center, map]);
  return null;
}

export default function Map({ machines }: MapProps) {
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

  // Create custom marker icons for each status
  const createCustomIcon = (status: string) => {
    const color = getMarkerColor(status);
    return L.divIcon({
      className: 'custom-marker',
      html: `
        <div style="position: relative;">
          <svg width="32" height="40" viewBox="0 0 32 40" style="filter: drop-shadow(0 2px 4px rgba(0,0,0,0.3));">
            <path d="M16 0C7.16 0 0 7.16 0 16c0 11 16 24 16 24s16-13 16-24c0-8.84-7.16-16-16-16z" fill="${color}"/>
            <circle cx="16" cy="16" r="6" fill="white"/>
          </svg>
          ${status === 'Active' ? `
            <div style="position: absolute; top: 0; left: 0; width: 32px; height: 32px; border-radius: 50%; background-color: ${color}; opacity: 0.5; animation: ping 1s cubic-bezier(0, 0, 0.2, 1) infinite;"></div>
          ` : ''}
        </div>
      `,
      iconSize: [32, 40],
      iconAnchor: [16, 40],
      popupAnchor: [0, -40],
    });
  };

  // Center on Kolkata, India
  const defaultCenter: [number, number] = [22.5726, 88.3639];

  // Calculate center point of all machines (fallback to Kolkata if no machines)
  const centerLat = machines.length > 0 
    ? machines.reduce((sum, m) => sum + m.lat, 0) / machines.length 
    : defaultCenter[0];
  const centerLng = machines.length > 0
    ? machines.reduce((sum, m) => sum + m.lng, 0) / machines.length
    : defaultCenter[1];

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden h-full">
      <div className="p-4 border-b border-gray-200">
        <h2 className="text-xl font-bold text-gray-800">Live Machine Tracking</h2>
        <p className="text-sm text-gray-600 mt-1">
          Real-time location and status monitoring
        </p>
      </div>

      <div className="relative h-[calc(100%-80px)]">
        {/* Leaflet Map */}
        <MapContainer
          center={defaultCenter}
          zoom={7}
          style={{ height: '100%', width: '100%' }}
          scrollWheelZoom={true}
        >
          <MapCenter center={[centerLat, centerLng]} />
          
          {/* OpenStreetMap Tiles */}
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          {/* Machine Markers */}
          {machines.map((machine) => (
            <Marker
              key={machine.id}
              position={[machine.lat, machine.lng]}
              icon={createCustomIcon(machine.status)}
              eventHandlers={{
                click: () => setSelectedMachine(machine),
              }}
            >
              <Popup>
                <div className="min-w-[200px]">
                  <h3 className="text-lg font-bold text-gray-800 mb-2">
                    {machine.id}
                  </h3>
                  <div className="space-y-1 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Model:</span>
                      <span className="font-semibold">{machine.model}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">CHC:</span>
                      <span className="font-semibold">{machine.chcName}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Status:</span>
                      <span
                        className={`font-semibold ${
                          machine.status === 'Active'
                            ? 'text-green-600'
                            : machine.status === 'Idle'
                            ? 'text-orange-600'
                            : 'text-red-600'
                        }`}
                      >
                        {machine.status}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Utilization:</span>
                      <span className="font-semibold">
                        {machine.utilizationPercentage}%
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Idle Hours:</span>
                      <span className="font-semibold">{machine.idleHours}h</span>
                    </div>
                    <div className="pt-2 border-t mt-2">
                      <span className="text-gray-600 text-xs">Last Reported:</span>
                      <p className="text-xs text-gray-500">
                        {new Date(machine.lastReported).toLocaleString()}
                      </p>
                    </div>
                  </div>
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>

        {/* Legend */}
        <div className="absolute bottom-4 right-4 bg-white rounded-lg shadow-lg p-3 z-[1000]">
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

        {/* Info Badge */}
        <div className="absolute top-4 right-4 bg-green-100 text-green-800 px-3 py-2 rounded-lg text-xs max-w-xs z-[1000]">
          <p className="font-semibold mb-1">🗺️ OpenStreetMap</p>
          <p>Free, open-source mapping powered by Leaflet</p>
        </div>

        {/* Add CSS for ping animation */}
        <style jsx global>{`
          @keyframes ping {
            75%, 100% {
              transform: scale(2);
              opacity: 0;
            }
          }
          .custom-marker {
            background: transparent;
            border: none;
          }
          .leaflet-popup-content-wrapper {
            border-radius: 0.5rem;
          }
        `}</style>
      </div>
    </div>
  );
}
