import React from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import markerIconUrl from 'leaflet/dist/images/marker-icon.png';
import markerIconRetinaUrl from 'leaflet/dist/images/marker-icon-2x.png';
import markerShadowUrl from 'leaflet/dist/images/marker-shadow.png';

const markerIcon = L.icon({
    ...L.Icon.Default.prototype.options,
    iconUrl: markerIconUrl,
    iconRetinaUrl: markerIconRetinaUrl,
    shadowUrl: markerShadowUrl,
});

export default function renderMap({ position, buildingName}) {

    // position comes as a string looking like Point(x, y) so I remove Point( and ) to get just the numbers
    // then split on space and map them to numbers
    const [longitude, latitude] = position.slice(6,-1).split(' ').map(Number)
    // for some reason the map and api return/take these positions in different orders so need to reverse it
    const coordinates = [latitude, longitude]
    return (
        <MapContainer
            center={coordinates}
            zoom={12}
            style={{ height: '250px', width: '100%', zIndex: 1 }}
            

        >

            <TileLayer
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />

            <Marker position={coordinates} icon={markerIcon}>
                <Popup>
                    {buildingName}
                </Popup>
            </Marker>
        </MapContainer>
    );
}