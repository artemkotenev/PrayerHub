"use client";

import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import type {PHEvent} from "./eventType";

const mapMarker = new L.Icon({
  iconUrl: '/marker.png',
  iconSize: [30, 40],
  iconAnchor: [15, 40],
  popupAnchor: [0, -40],
  className: 'filtered-marker',
});

export default function EventMapCard( {events}: {events: PHEvent[]}) {
    return (
        <div className="flex-1 max-w-full bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-xl font-bold mb-4 w-full">Map</h2>
            <MapContainer center = {[41.9029, 12.4534]} zoom = {12} scrollWheelZoom={false} style={{ height: "50vh", width: "100%" }} >
                <TileLayer url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png" attribution='&copy; <a href="https://carto.com/">CARTO</a>' />
                {events.map((event, i) => ( 
                    <Marker key={i} position = {event.coordinates} icon = {mapMarker}> 
                        <Popup>{event.name}</Popup>
                    </Marker>
                ))}
            </ MapContainer>
        </div>
    );
}