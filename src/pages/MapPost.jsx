// import React, { useEffect, useRef, useState } from 'react';
// import maplibregl from 'maplibre-gl';
// import 'maplibre-gl/dist/maplibre-gl.css';
// import Separator from '../components/Seperator/index.jsx';

// const MAPTILER_API_KEY = 'FjGOi0Gxj0MdovgtvZ1T'; // Replace with your actual API key

// const MapPost = () => {
//   const mapContainerRef = useRef(null);
//   const [lngLat, setLngLat] = useState(null);

//   useEffect(() => {
//     if (!mapContainerRef.current) return;

//     const map = new maplibregl.Map({
//       container: mapContainerRef.current,
//       style: `https://api.maptiler.com/maps/streets/style.json?key=${MAPTILER_API_KEY}`,
//       center: [77.1025, 28.7041], // default center (Delhi)
//       zoom: 5,
//     });

//     map.on('click', (e) => {
//       const { lng, lat } = e.lngLat;
//       setLngLat({ lat, lng });

//       // Optional: Add a marker
//       new maplibregl.Marker()
//         .setLngLat([lng, lat])
//         .addTo(map);
//     });

//     return () => map.remove();
//   }, []);

//   return (
//     <>
//       <div className="grid grid-cols-12 gap-4 mt-7 mb-7">
//         <div className="col-span-8 flex items-center justify-center h-[400px]">
//           <div ref={mapContainerRef} className="w-full h-full rounded-xl shadow-md" />
//         </div>
//         <div className="col-span-4 flex flex-col justify-center">
//           <h2 className="text-lg font-semibold mb-2">Selected Location:</h2>
//           {lngLat ? (
//             <p className="text-gray-700">
//               Latitude: <strong>{lngLat.lat.toFixed(6)}</strong> <br />
//               Longitude: <strong>{lngLat.lng.toFixed(6)}</strong>
//             </p>
//           ) : (
//             <p className="text-gray-500">Click on the map to choose a location</p>
//           )}
//         </div>
//       </div>
//       <Separator />
//     </>
//   );
// };
// import React, { useEffect, useRef, useState } from 'react';
// import maplibregl from 'maplibre-gl';
// import 'maplibre-gl/dist/maplibre-gl.css';
// import '@maplibre/maplibre-gl-geocoder/dist/maplibre-gl-geocoder.css';
// import MaplibreGeocoder from '@maplibre/maplibre-gl-geocoder';
// import Separator from '../components/Seperator/index.jsx';
// import { apiPOST } from '../utils/apiHelper.js';
// import { toast } from 'react-toastify';


const MAPTILER_API_KEY = 'FjGOi0Gxj0MdovgtvZ1T';

const MapPost = () => {
    const mapContainerRef = useRef(null);
    const [lngLat, setLngLat] = useState(null);
    const [address, setAddress] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);
    const mapRef = useRef(null);
    const markerRef = useRef(null);
    const geocoderRef = useRef(null);
    const [distance, setDistance] = useState();
    const [caption, setCaption] = useState("");
    const [tag, setTag] = useState("");

    useEffect(() => {
        if (!mapContainerRef.current) return;

        const defaultCenter = [77.1025, 28.7041]; // fallback: Delhi

        // Initialize map
        mapRef.current = new maplibregl.Map({
            container: mapContainerRef.current,
            style: `https://api.maptiler.com/maps/streets/style.json?key=${MAPTILER_API_KEY}`,
            center: defaultCenter,
            zoom: 5,
        });

        // Add navigation controls
        mapRef.current.addControl(new maplibregl.NavigationControl(), 'top-right');

        // Initialize geocoder with proper configuration
        geocoderRef.current = new MaplibreGeocoder({
            api: `https://api.maptiler.com/geocoding/`, // Explicitly set the geocoding API endpoint
            accessToken: MAPTILER_API_KEY,
            maplibregl: maplibregl,
            placeholder: 'Search for a location...',
            marker: false,
            flyTo: {
                duration: 2000,
                zoom: 14,
                essential: true
            },
            countries: 'in',
            debounceSearch: 300,
            clearOnBlur: true,
            clearAndBlurOnEsc: true,
        });

        // Handle geocoder events
        geocoderRef.current.on('loading', () => {
            setIsLoading(true);
            setError(null);
        });

        geocoderRef.current.on('results', () => {
            setIsLoading(false);
        });

        geocoderRef.current.on('error', (err) => {
            setIsLoading(false);
            setError('Failed to search location. Please try again.');
            console.error('Geocoder error:', err);
        });

        geocoderRef.current.on('result', (e) => {
            setIsLoading(false);
            const { center, place_name } = e.result;
            updateLocation(center, place_name);
        });

        mapRef.current.addControl(geocoderRef.current, 'top-left');

        // Handle map click
        mapRef.current.on('click', (e) => {
            const { lng, lat } = e.lngLat;
            setIsLoading(true);

            fetch(`https://api.maptiler.com/geocoding/${lng},${lat}.json?key=${MAPTILER_API_KEY}`)
                .then(response => response.json())
                .then(data => {
                    const placeName = data.features[0]?.place_name || 'Selected location';
                    updateLocation([lng, lat], placeName);
                })
                .catch((err) => {
                    setError('Failed to get address for this location');
                    updateLocation([lng, lat], 'Selected location');
                })
                .finally(() => setIsLoading(false));
        });

        // Get current location
        mapRef.current.on('load', () => {
            if (navigator.geolocation) {
                setIsLoading(true);
                navigator.geolocation.getCurrentPosition(
                    (position) => {
                        const { latitude, longitude } = position.coords;
                        const userLocation = [longitude, latitude];

                        fetch(`https://api.maptiler.com/geocoding/${longitude},${latitude}.json?key=${MAPTILER_API_KEY}`)
                            .then(response => response.json())
                            .then(data => {
                                const placeName = data.features[0]?.place_name || 'Your current location';
                                updateLocation(userLocation, placeName);
                            })
                            .catch(() => {
                                updateLocation(userLocation, 'Your current location');
                            })
                            .finally(() => setIsLoading(false));
                    },
                    (error) => {
                        setIsLoading(false);
                        setError('Geolocation error: ' + error.message);
                        console.warn('Geolocation error:', error.message);
                    },
                    { timeout: 10000 }
                );
            }
        });

        return () => {
            if (mapRef.current) mapRef.current.remove();
        };
    }, []);

    const updateLocation = (coordinates, placeName) => {
        if (!mapRef.current) return;

        // Remove previous marker if exists
        if (markerRef.current) {
            markerRef.current.remove();
        }

        // Add new marker
        markerRef.current = new maplibregl.Marker({ color: '#f97316' })
            .setLngLat(coordinates)
            .addTo(mapRef.current);

        // Fly to the location
        mapRef.current.flyTo({
            center: coordinates,
            zoom: 14,
            essential: true
        });

        setLngLat({ lat: coordinates[1], lng: coordinates[0] });
        setAddress(placeName);
    };

    console.log(lngLat)

    const handlePost = async () => {
        const payload = {
            caption,
            location: {
                latitude: lngLat?.lat,
                longitude: lngLat?.lng,
            },
            postType: "map",
            tags: tag.split(',').map((t) => t.trim()),
        };

        try {
            const response = await apiPOST('/posts/create-post-superAdmin', payload);
            console.log(response, postData);
            if (response.status === 201) {
                toast.success('Post uploaded successfully');
                setCaption('');
                setLngLat('');
                setTag('');
            } else {
                toast.error('Failed to post.');
            }
        } catch (error) {
            console.log(error);
        }
    }
    return (
        <>
            <div className="grid grid-cols-12 gap-4 mt-7 mb-7">
                <div className="col-span-8 flex items-center justify-center h-[500px] relative">
                    <div
                        ref={mapContainerRef}
                        className="w-full h-full rounded-xl shadow-md border border-gray-200"
                    />
                    {isLoading && (
                        <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-20 z-10">
                            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-orange-500"></div>
                        </div>
                    )}
                </div>
                <div className="col-span-4 flex flex-col justify-center p-4 bg-gray-50 rounded-lg">
                    <h2 className="text-xl font-semibold mb-4 text-gray-800">Location Details</h2>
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
                                <h3 className="text-sm font-medium text-gray-500">Coordinates</h3>
                                <p className="text-gray-800">
                                    Latitude: <strong>{lngLat.lat.toFixed(6)}</strong> <br />
                                    Longitude: <strong>{lngLat.lng.toFixed(6)}</strong>
                                </p>
                            </div>
                        </div>
                    ) : (
                        <p className="text-gray-500 italic">
                            {isLoading ? 'Searching...' : 'Click on the map or search for a location to select'}
                        </p>
                    )}
                </div>

            </div>

            <div className='mx-4'>
                <p className="text-[#838383] text-sm font-normal mb-6">
                    <input
                        type="text"
                        placeholder="Resticted Range in KM"
                        value={distance}
                        onChange={(e) => setDistance(e.target.value)}
                        className={`w-full border-2 rounded-xl p-2 outline-none  
                    ${!true ? 'bg-gray-100 hover:bg-gray-200' : 'hover:border-secondary2'
                            }`}
                    />
                </p>
                <p className="text-[#838383] text-sm font-normal mb-6">
                    <input
                        type="text"
                        placeholder="Caption"
                        value={caption}
                        onChange={(e) => setCaption(e.target.value)}
                        className={`w-full border-2 rounded-xl p-2 outline-none  
                    ${!true ? 'bg-gray-100 hover:bg-gray-200' : 'hover:border-secondary2'
                            }`}
                    />
                </p>
                <p className="text-[#838383] text-sm font-normal mb-6">
                    <input
                        type="text"
                        placeholder="#tags"
                        value={tag}
                        onChange={(e) => setTag(e.target.value)}
                        className={`w-full border-2 rounded-xl p-2 outline-none  
                    ${!true ? 'bg-gray-100 hover:bg-gray-200' : 'hover:border-secondary2'
                            }`}
                    />
                </p>

                <div>
                    <button
                        onClick={handlePost}
                        className="w-full bg-buttonPrimary  text-white py-2 rounded-lg "
                    >
                        Post
                    </button>
                </div>
            </div>
            <Separator />
        </>
    );
};

export default MapPost;