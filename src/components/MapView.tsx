import { MapContainer, TileLayer, Marker } from "react-leaflet";
import L from "leaflet";
import { LOCATIONS, type Location } from "@/data/locations";
import { useCheckins } from "@/hooks/useCheckins";

interface MapViewProps {
  onMarkerClick: (location: Location) => void;
  selectedId?: string;
}

function createCustomIcon(status: "unchecked" | "checked" | "hot", selected: boolean) {
  const configs = {
    unchecked: { fill: "#8B5FBF", glow: "#8B5FBF", opacity: "0.8" },
    checked:   { fill: "#4ade80", glow: "#4ade80", opacity: "0.9" },
    hot:       { fill: "#D45E8A", glow: "#D45E8A", opacity: "1" },
  };
  const c = configs[status];
  const size = selected ? 44 : status === "hot" ? 36 : 30;
  const pulse = status === "hot" || selected;

  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 40 40">
      ${pulse ? `<circle cx="20" cy="20" r="18" fill="${c.glow}" opacity="0.15"/>` : ""}
      <circle cx="20" cy="20" r="13" fill="${c.fill}" opacity="0.22"/>
      <circle cx="20" cy="20" r="8" fill="${c.fill}" opacity="${c.opacity}"/>
      <circle cx="20" cy="20" r="3.5" fill="white" opacity="0.95"/>
      ${selected ? `<circle cx="20" cy="20" r="8" fill="none" stroke="${c.glow}" stroke-width="2" opacity="0.7"/>` : ""}
    </svg>
  `;

  return L.divIcon({
    html: svg,
    className: "",
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2],
  });
}

// Fix leaflet default icon issue
delete (L.Icon.Default.prototype as unknown as Record<string, unknown>)._getIconUrl;

export default function MapView({ onMarkerClick, selectedId }: MapViewProps) {
  const { hasCheckedIn } = useCheckins();

  return (
    <MapContainer
      center={[25, 110]}
      zoom={3}
      style={{ width: "100%", height: "100%" }}
      zoomControl={false}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a>'
        url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
      />
      {LOCATIONS.map((loc) => {
        const checked = hasCheckedIn(loc.id);
        const status = checked ? "checked" : loc.isHot ? "hot" : "unchecked";
        const selected = selectedId === loc.id;
        return (
          <Marker
            key={loc.id}
            position={[loc.lat, loc.lng]}
            icon={createCustomIcon(status, selected)}
            eventHandlers={{ click: () => onMarkerClick(loc) }}
          />
        );
      })}
    </MapContainer>
  );
}
