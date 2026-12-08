import L from "leaflet";

import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";
import { useEffect, useState } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  useMap,
} from "react-leaflet";

import "leaflet/dist/leaflet.css";
import './map.scss'
type Travel = {
  _id: string;
  title: string;
  image:string,
  location: {
    city: string;
    country: string;
    latitude: number | null;
    longitude: number | null;
  };
};

const DefaultIcon = L.icon({
  iconUrl: markerIcon,
  iconRetinaUrl: markerIcon2x,
  shadowUrl: markerShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

L.Marker.prototype.options.icon = DefaultIcon;

// Քարտեզի տեսանելի հատվածը հարմարեցնող կոմպոնենտ
const FitBounds = ({ travels }: { travels: Travel[] }) => {
  const map = useMap();

  useEffect(() => {
    const coordinates: [number, number][] = travels
      .filter(
        (travel) =>
          travel.location.latitude !== null &&
          travel.location.longitude !== null
      )
      .map((travel) => [
        travel.location.latitude as number,
        travel.location.longitude as number,
      ]);

    if (coordinates.length > 0) {
      map.fitBounds(coordinates, {
        padding: [50, 50],
        maxZoom: 8,
      });
    }
  }, [travels, map]);

  return null;
};

const Map = () => {
  const [travels, setTravels] = useState<Travel[]>([]);

  useEffect(() => {
    const getTravels = async () => {
      try {
        const response = await fetch(`${import.meta.env.VITE_API_URL}/postTravel`);

        if (!response.ok) {
          throw new Error("Failed to fetch travels");
        }

        const data = await response.json();
        setTravels(data.allPostTravel);
      } catch (error) {
        console.log(error);
      }
    };

    getTravels();
  }, []);

  return (
    <MapContainer
      center={[40.1792, 44.4991]}
      zoom={3}
      style={{ height: "500px", width: "100%" }}
    >
      <TileLayer
        attribution='&copy; OpenStreetMap contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      <FitBounds travels={travels} />

      {travels.map((travel) => {
        if (
          travel.location.latitude === null ||
          travel.location.longitude === null
        ) {
          return null;
        }

        return (
          <Marker
            key={travel._id}
            position={[
              travel.location.latitude,
              travel.location.longitude,
            ]}
          >
           <Popup className="travel-popup">
  <div className="travel-popup__content">
    {travel.image && (
      <img
        src={travel.image}
        alt={travel.title}
        className="travel-popup__image"
      />
    )}
    <h3>{travel.title}</h3>

    <p className="travel-popup__location">
      📍 {travel.location.city}, {travel.location.country}
    </p>

    <button
      type="button"
      className="travel-popup__button"
    >
      View Details
    </button>
  </div>
</Popup>
          </Marker>
        );
      })}
    </MapContainer>
  );
};

export default Map;
