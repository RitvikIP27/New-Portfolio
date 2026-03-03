// @ts-nocheck
import { MapContainer, TileLayer, Circle } from 'react-leaflet'
import type { LatLngExpression } from 'leaflet'

export const DeploymentMap = () => {
  const position: LatLngExpression = [28.6139, 77.2090]

  return (
    <div className="rounded-xl overflow-hidden border border-primary-500/20 shadow-glow">
      <MapContainer
        center={position}
        zoom={6}
        scrollWheelZoom={false}
        style={{ height: '400px', width: '100%' }}
      >
        <TileLayer
          attribution="&copy; OpenStreetMap contributors"
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
        />

        <Circle
          center={position}
          radius={30000}
          pathOptions={{
            color: '#00ff88',
            fillColor: '#00ff88',
            fillOpacity: 0.4,
          }}
        />
      </MapContainer>
    </div>
  )
}