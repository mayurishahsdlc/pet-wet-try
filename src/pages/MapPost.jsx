import React, { useEffect, useState } from 'react';
import LocateAddress from '../components/LocateAddress/index.jsx';
import Separator from '../components/Seperator/index.jsx';

const MapPost = () => {
    const [editMode, setEditMode] = useState(true); // Change as needed
    const [vetLocation, setVetLocation] = useState({
        address: '',
        lat: null,
        lng: null,
    });

    useEffect(() => {
        if (!navigator.geolocation) {
            console.error('Geolocation is not supported.');
            return;
        }

        navigator.geolocation.getCurrentPosition(
            (position) => {
                setVetLocation((prev) => ({
                    ...prev,
                    lat: position.coords.latitude,
                    lng: position.coords.longitude,
                }));
            },
            (err) => {
                console.error('Geolocation error:', err.message);
            },
            {
                enableHighAccuracy: true,
                timeout: 10000,
                maximumAge: 0,
            }
        );
    }, []);

    const handleAddressChange = (e) => {
        setVetLocation((prev) => ({
            ...prev,
            address: e.target.value,
        }));
    };

    const handleLocationSelect = (lat, lng) => {
        setVetLocation((prev) => ({
            ...prev,
            lat,
            lng,
        }));
    };

    return (
        <>
            <div className="grid grid-cols-12 gap-4 mt-7 mb-7">
                <div className="col-span-8 flex items-center justify-center h-[196px]">
                    <LocateAddress
                        coordinates={{ lat: vetLocation.lat, lng: vetLocation.lng }}
                        onLocationSelect={handleLocationSelect} // Pass callback to map
                    />
                </div>
            </div>
            <Separator />
        </>
    );
};

export default MapPost;
