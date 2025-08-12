import React, { useEffect } from 'react';
import LocateAddress from '../LocateAddress/index.jsx';
import Separator from '../Seperator/index.jsx';

const VetAddress = ({ vetLocation, setVetLocation, editMode }) => {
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
      },
    );
  }, []);

  const handleAddressChange = (e) => {
    const { name, value } = e.target;
    setVetLocation((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <>
      <div className="grid grid-cols-12 gap-4 mt-6 mb-6">
        <div className="col-span-12 md:col-span-4">
          <h2 className="font-medium">Address</h2>

          <p className="mb-2 mt-2 text-sm text-textColor2">
            <div className='flex flex-col gap-2'>
              <div>
                <span className='text-black font-medium'>Street Name :</span>
                <input
                  name="street"
                  className={`w-full border-2 rounded-xl p-2 mt-1 outline-none  
                  ${!editMode ? 'bg-gray-100 hover:bg-gray-200' : 'hover:border-secondary2'}`}
                  disabled={!editMode}
                  value={vetLocation?.street}
                  onChange={handleAddressChange}
                  placeholder="Enter Street Name"
                />
              </div>
              <div>
                <span className='text-black font-medium'>Zip Code :</span>
                <input
                  name="zipcode"
                  type="number"
                  className={`w-full border-2 rounded-xl p-2 outline-none  
                  ${!editMode ? 'bg-gray-100 hover:bg-gray-200' : 'hover:border-secondary2'}`}
                  disabled={!editMode}
                  value={vetLocation?.zipcode}
                  onChange={handleAddressChange}
                  placeholder="Enter Zip Code"
                />
              </div>
              <div>
                <span className='text-black font-medium'>City :</span>
                <input
                  name="city"
                  className={`w-full border-2 rounded-xl p-2 outline-none  
                ${!editMode ? 'bg-gray-100 hover:bg-gray-200' : 'hover:border-secondary2'}`}
                  disabled={!editMode}
                  value={vetLocation?.city}
                  onChange={handleAddressChange}
                  placeholder="Enter City"
                />
              </div>
            </div>
          </p>
        </div>

        <div className="col-span-12 md:col-span-8 flex items-center justify-center h-[230px] mt-4 md:mt-0">
          <LocateAddress
            coordinates={{ lat: vetLocation?.lat, lng: vetLocation?.lng }}
          />
        </div>
      </div>
      <Separator />
    </>
  );
};

export default VetAddress;