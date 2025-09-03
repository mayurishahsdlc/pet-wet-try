import React, { useEffect, useRef, useState } from 'react';
import maplibregl from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';
import Separator from '../components/Seperator/index.jsx';
import { apiPOST } from '../utils/apiHelper.js';
import { toast } from 'react-toastify';

const MAPTILER_API_KEY = 'FjGOi0Gxj0MdovgtvZ1T';

const MapPost = () => {
  const mapContainerRef = useRef(null);
  const mapRef = useRef(null);
  const markerRef = useRef(null);

  const [lngLat, setLngLat] = useState(null);
  const [address, setAddress] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [caption, setCaption] = useState('');
  const [tag, setTag] = useState('');
  const [distance, setDistance] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);

  useEffect(() => {
    if (!mapContainerRef.current) return;

    const defaultCenter = [77.1025, 28.7041]; // fallback center

    mapRef.current = new maplibregl.Map({
      container: mapContainerRef.current,
      style: `https://api.maptiler.com/maps/streets/style.json?key=${MAPTILER_API_KEY}`,
      center: defaultCenter,
      zoom: 5,
    });

    mapRef.current.addControl(new maplibregl.NavigationControl(), 'top-right');

    mapRef.current.on('click', async (e) => {
      const { lng, lat } = e.lngLat;
      setIsLoading(true);
      try {
        const res = await fetch(
          `https://api.maptiler.com/geocoding/${lng},${lat}.json?key=${MAPTILER_API_KEY}`,
        );
        const data = await res.json();
        const placeName = data.features[0]?.place_name || 'Selected location';
        updateMap([lng, lat], placeName);
      } catch {
        setError('Failed to fetch address');
        updateMap([lng, lat], 'Selected location');
      } finally {
        setIsLoading(false);
      }
    });

    mapRef.current.on('load', () => {
      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
          async (pos) => {
            const { latitude, longitude } = pos.coords;
            const coords = [longitude, latitude];
            try {
              const res = await fetch(
                `https://api.maptiler.com/geocoding/${longitude},${latitude}.json?key=${MAPTILER_API_KEY}`,
              );
              const data = await res.json();
              const placeName = data.features[0]?.place_name || 'Your location';
              updateMap(coords, placeName);
            } catch {
              updateMap(coords, 'Your location');
            }
          },
          (err) => {
            setError('Geolocation error: ' + err.message);
          },
        );
      }
    });

    return () => mapRef.current?.remove();
  }, []);

  const updateMap = (coords, placeName) => {
    if (markerRef.current) markerRef.current.remove();

    markerRef.current = new maplibregl.Marker({ color: '#f97316' })
      .setLngLat(coords)
      .addTo(mapRef.current);

    mapRef.current.flyTo({ center: coords, zoom: 14, essential: true });

    setLngLat({ lat: coords[1], lng: coords[0] });
    setAddress(placeName);
  };

  const handleSearchChange = async (e) => {
    const query = e.target.value;
    setSearchQuery(query);

    if (query.length < 3) {
      setSearchResults([]);
      return;
    }

    try {
      const res = await fetch(
        `https://api.maptiler.com/geocoding/${encodeURIComponent(query)}.json?key=${MAPTILER_API_KEY}`,
      );
      const data = await res.json();
      setSearchResults(data.features || []);
    } catch (err) {
      console.error('Search error:', err);
      setSearchResults([]);
    }
  };

  const handleSearchSelect = (feature) => {
    const [lng, lat] = feature.geometry.coordinates;
    updateMap([lng, lat], feature.place_name);
    setSearchQuery(feature.place_name);
    setSearchResults([]);
  };

  const handlePost = async () => {
    if (!lngLat) {
      toast.error('Please select a location first');
      return;
    }

    const payload = {
      caption,
      location: {
        latitude: lngLat.lat,
        longitude: lngLat.lng,
      },
      postType: 'map',
      tags: tag.split(',').map((t) => t.trim()),
      range: Number(distance),
    };

    try {
      const res = await apiPOST('/posts/create-post-superAdmin', payload);
      if (res.status === 201) {
        toast.success('Post uploaded successfully');
        setCaption('');
        setLngLat(null);
        setTag('');
        setDistance('');
        setAddress('');
      } else {
        toast.error('Failed to post.');
      }
    } catch (err) {
      toast.error('Error posting');
      console.error(err);
    }
  };

  return (
    <>
      <div className="m-4 p-4 bg-white rounded-xl shadow-md space-y-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 mt-7 mb-7">
          <div className="lg:col-span-8">
            <div className="relative w-full max-w-xl mb-2">
              <input
                type="text"
                value={searchQuery}
                onChange={handleSearchChange}
                placeholder="Search for a location"
                className="w-full border-2 rounded-xl p-2 outline-none border-gray-300 shadow-sm focus-within:border-teal-500 focus-within:ring-2 focus-within:ring-teal-500"
              />

              {searchResults.length > 0 && (
                <ul className="absolute z-50 w-full bg-white border rounded-lg mt-1 max-h-60 overflow-y-auto shadow-lg">
                  {searchResults.map((feature) => (
                    <li
                      key={feature.id}
                      className="p-2 cursor-pointer hover:bg-orange-100"
                      onClick={() => handleSearchSelect(feature)}
                    >
                      {feature.place_name}
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <div className="relative h-[300px] sm:h-[500px] rounded-xl border shadow-md">
              <div ref={mapContainerRef} className="w-full h-full" />
              {isLoading && (
                <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-30 z-10">
                  <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-orange-500"></div>
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-4 flex flex-col justify-center p-4 bg-gray-50 rounded-lg">
            <h2 className="text-xl font-semibold mb-4 text-gray-800">
              Location Details
            </h2>
            {error && (
              <div className="mb-4 p-2 bg-red-100 text-red-700 rounded text-sm">
                {error}
              </div>
            )}
            {lngLat ? (
              <div className="space-y-3">
                <div>
                  <h3 className="text-sm font-medium text-gray-500">Address</h3>
                  <p className="text-gray-800">{address}</p>
                </div>
                <div>
                  <h3 className="text-sm font-medium text-gray-500">
                    Coordinates
                  </h3>
                  <p className="text-gray-800">
                    Latitude: <strong>{lngLat.lat.toFixed(6)}</strong> <br />
                    Longitude: <strong>{lngLat.lng.toFixed(6)}</strong>
                  </p>
                </div>
              </div>
            ) : (
              <p className="text-gray-500 italic">
                {isLoading ? 'Loading...' : 'Click or search a location'}
              </p>
            )}
          </div>
        </div>

        <div className="mx-4 space-y-4">
          <input
            type="number"
            placeholder="Restricted Range in KM"
            value={distance}
            onChange={(e) => {
              const val = e.target.value;
              if (val === '') {
                setDistance('');
              } else {
                const num = Number(val);
                if (num >= 1 && num <= 1000) {
                  setDistance(num);
                }
              }
            }}
            onKeyDown={(e) => {
              if (['e', 'E', '+', '-', '.'].includes(e.key)) {
                e.preventDefault();
              }
            }}
            min="1"
            max="1000"
            className="w-full border-2 rounded-xl p-2 outline-none shadow-sm focus-within:border-teal-500 focus-within:ring-2 focus-within:ring-teal-500"
          />

          <input
            type="text"
            placeholder="Caption"
            value={caption}
            onChange={(e) => setCaption(e.target.value)}
            className="w-full border-2 rounded-xl p-2 outline-none shadow-sm focus-within:border-teal-500 focus-within:ring-2 focus-within:ring-teal-500"
          />
          <input
            type="text"
            placeholder="#tags"
            value={tag}
            onChange={(e) => {
              const val = e.target.value;

              const isValid = /^#[a-zA-Z0-9]*$/.test(val);

              if ((val === '' || isValid) && val.length <= 30) {
                setTag(val);
              }
            }}
            className="w-full border-2 rounded-xl p-2 outline-none shadow-sm focus-within:border-teal-500 focus-within:ring-2 focus-within:ring-teal-500"
          />

          <button
            onClick={handlePost}
            className="w-full bg-buttonPrimary text-white py-2 rounded-lg"
          >
            Post
          </button>
        </div>
        {/* <Separator /> */}
      </div>
    </>
  );
};

export default MapPost;