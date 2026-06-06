import { MapContainer, TileLayer, Marker } from "react-leaflet";
import L from "leaflet";
import { LOCATIONS, type Location } from "@/data/locations";
import { useCheckins } from "@/hooks/useCheckins";

interface MapViewProps {
  onMarkerClick: (location: Location) => void;
  selectedId?: string;
}

function createCustomIcon(status: "unchecked" | "checked" | "hot", selected: boolean) {
  const colors = {
    unchecked: "#7c6fde",
    checked: "#22c55e",
    hot: "#f59e0b",
  };
  const color = colors[status];
  const size = selected ? 40 : 32;
  const pulse = status === "hot" || selected;

  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 32 32">
      ${pulse ? `<circle cx="16" cy="16" r="14" fill="${color}" opacity="0.2"/>` : ""}
      <circle cx="16" cy="16" r="10" fill="${color}" opacity="0.25"/>
      <circle cx="16" cy="16" r="7" fill="${color}"/>
      <circle cx="16" cy="16" r="3" fill="white" opacity="0.9"/>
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
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
  iconUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
  shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
});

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
        url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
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
