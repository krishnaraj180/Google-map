import "leaflet/dist/leaflet.css";
import type { Place } from "./api/place";
import type { Map as LeafletMap } from "leaflet";
import { useEffect, useRef } from "react";
import { MapContainer, TileLayer, Marker } from "react-leaflet";

interface MapPlace {
  place: Place | null;
}

function Maps({ place }: MapPlace) {
  const mapRef = useRef<LeafletMap | null>(null);

  useEffect(() => {
    if (mapRef.current && place) {
      mapRef.current.flyTo([place.latitude, place.longitude], 12);
    }
  }, [place]);

  return (
    <MapContainer
      center={[40.7, -74]}
      zoom={12}
      scrollWheelZoom
      className="h-full"
      ref={mapRef}
    >
      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

      {place && (
        <Marker position={[place.latitude, place.longitude]} />
      )}
    </MapContainer>
  );
}

export default Maps;