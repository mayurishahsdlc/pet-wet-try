import React, { useState, useEffect, Component } from 'react';
import { MapContainer, TileLayer, Marker, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';

const API_KEY = 'FjGOi0Gxj0MdovgtvZ1T';
const MAPTILER_URL = `https://api.maptiler.com/maps/basic-v2/256/{z}/{x}/{y}.png?key=${API_KEY}`;
const defaultCenter = { lat: 52.520008, lng: 13.404954 }; // Berlin

const UpdateMapCenter = ({ coordinates }) => {
  const map = useMap();

  useEffect(() => {
    if (coordinates?.lat && coordinates?.lng) {
      map.setView([coordinates.lat, coordinates.lng], 14);
    }
  }, [coordinates, map]);

  return null;
};

const LocateAddressViewOnly = ({ address, coordinates: propCoords }) => {
  const [coordinates, setCoordinates] = useState(null);
  console.log(coordinates);
  
  const [error, setError] = useState(null);

  // Use props coordinates if available
  useEffect(() => {
    if (propCoords?.lat && propCoords?.lng) {
      setCoordinates(propCoords);
    }
  }, [propCoords]);

  // Fallback to geocoding address
  useEffect(() => {
    if (!address || coordinates) return;

    const geocodeAddress = async () => {
      const url = `https://api.maptiler.com/geocoding/${encodeURIComponent(address)}.json?key=${API_KEY}`;

      try {
        const response = await fetch(url);
        if (!response.ok) throw new Error(`HTTP Error! Status: ${response.status}`);

        const data = await response.json();
        if (data?.features?.length > 0) {
          const [lon, lat] = data.features[0].geometry.coordinates;
          setCoordinates({ lat, lng: lon });
        } else {
          throw new Error('No results found for the given address.');
        }
      } catch (error) {
        console.error('Geocode error:', error);
        setError(error.message);
      }
    };

    geocodeAddress();
  }, [address, coordinates]);

  if (error) {
    return <h3 style={{ color: 'red' }}>Error: {error}</h3>;
  }

  if (!coordinates?.lat || !coordinates?.lng) {
    return <div>Loading map...</div>;
  }

  return (
    <MapContainer
      center={[coordinates.lat, coordinates.lng]}
      zoom={14}
      style={{ width: '100%', height: '100%', borderRadius: '10px' }}
    >
      <TileLayer url={MAPTILER_URL} />
      <Marker position={[coordinates.lat, coordinates.lng]} />
      <UpdateMapCenter coordinates={coordinates} />
    </MapContainer>
  );
};

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error) {
    console.error('ErrorBoundary caught an error:', error);
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error('Error details:', errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return <h2 style={{ color: 'red' }}>Something went wrong. Please try again.</h2>;
    }
    return this.props.children;
  }
}

const SafeLocateAddress = (props) => (
  <ErrorBoundary>
    <LocateAddressViewOnly {...props} />
  </ErrorBoundary>
);

export default SafeLocateAddress;


// import { GoogleMap, LoadScript, Marker } from "@react-google-maps/api";
// import { useState, useEffect } from "react";

// const mapContainerStyle = {
//   width: "100%",
//   height: "100%",
//   borderRadius: "10px",
// };

// const center = { lat: 19.889207, lng: 75.368433 };

// const API_KEY = "FjGOi0Gxj0MdovgtvZ1T";

// const LocateAddress = ({ address }) => {
//   const [coordinates, setCoordinates] = useState(center);

//   useEffect(() => {
//     if (!address) return;

//     const geocodeAddress = async () => {
//       const geocoder = new window.google.maps.Geocoder();
//       geocoder.geocode({ address }, (results, status) => {
//         if (status === "OK" && results[0]) {
//           setCoordinates({
//             lat: results[0].geometry.location.lat(),
//             lng: results[0].geometry.location.lng(),
//           });
//         } else {
//           console.error("Geocode failed: " + status);
//         }
//       });
//     };

//     geocodeAddress();
//   }, [address]);

//   return (
//     <LoadScript googleMapsApiKey={API_KEY}>
//       <GoogleMap mapContainerStyle={mapContainerStyle} center={coordinates} zoom={14}>
//         <Marker position={coordinates} />
//       </GoogleMap>
//     </LoadScript>
//   );
// }


// export default LocateAddress;