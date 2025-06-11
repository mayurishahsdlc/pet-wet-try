import { useState, useEffect } from 'react';
import examinationIcon from '../../images/services/examination.svg';
import surgicalIcon from '../../images/services/surgical.svg';
import protectionIcon from '../../images/services/protection.svg';
import petVaccinationIcon from '../../images/services/pet-vaccine.svg';
import servicePawIcon from '../../images/services/servicePaws.svg';
import consultationIcon from '../../images/services/consultation.svg';

import surgeryIcon from '../../images/serviceIcons/surgery.svg'
import physiotherapistIcon from '../../images/serviceIcons/physiotherapist.svg'
import othersIcon from '../../images/serviceIcons/others.svg'
import cardiologistIcon from '../../images/serviceIcons/cardiologist.svg'
import dentistIcon from '../../images/serviceIcons/dentist.svg'
import neurologicIcon from '../../images/serviceIcons/neurologic.svg'

export const ServiceCard = ({
  _id,
  title,
  duration,
  description,
  icon,
  isSelected,
  selectService
}) => {

  return (
    <div
      onClick={() => selectService(_id)}
      className={`relative flex items-start gap-4 p-4 rounded-xl cursor-pointer transition-all border-2 ${isSelected ? "border-[#0bd7ec] bg-[#e5fcff]" : "border-transparent bg-bg2 hover:border-gray-300"
        }`}
    >
      <div className="absolute top-4 right-4">
        <span className="relative block w-5 h-5">
          <input
            type="radio"
            checked={isSelected}
            readOnly
            className="opacity-0 w-full h-full absolute inset-0 cursor-pointer"
          />
          <span
            className={`w-4 h-4 rounded-full border-2 flex items-center justify-center transition-all ${isSelected ? "border-[#0bd7ec]" : "border-gray-400"
              }`}
          >
            {isSelected && (
              <span className="w-2 h-2 bg-[#0bd7ec] rounded-full" />
            )}
          </span>
        </span>
      </div>

      <img src={
        title === "Examination Treatment" ? physiotherapistIcon
          : title === "Surgical consultation" ? surgeryIcon
            : title === "Others" ? othersIcon
              : title === "Surger" ? othersIcon
                : title === "Annual vaccination" ? cardiologistIcon
                  : title === "Initial Vaccination/ Consultation" ? dentistIcon
                    : title === "Geriatric examination" ? neurologicIcon
                      : ""

      } alt="" className={`${title === "Others" || title === "Surger" ? "w-6 h-6" : "w-9 h-9"} object-contain`} />

      <div>
        <h3 className="text-sm font-medium text-gray-900">{title}</h3>
        <p className="text-[0.7rem] mt-1 text-gray-500">{duration}</p>
        <p className="text-xs mt-2 text-gray-700">{description}</p>
      </div>
    </div>
  );
};


const ClinicService = ({ services, selectedServiceIds, setSelectedServiceIds }) => {

  const [addServiceModal, setAddServiceModal] = useState(false)

  const selectService = (id) => {
    setSelectedServiceIds(prev =>
      prev.includes(id) ? prev.filter(sid => sid !== id) : [...prev, id]
    );
  };

  const handleClose = () => {
    setAddServiceModal(false);
    // setImageUrl(null);
  };

  const handleAddressChange = (e) => {
    const { name, value } = e.target;
    setVetLocation((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <div className="mt-6">
      <div className="flex justify-between mb-4">
        <div>
          <h2 className="font-medium mb-[7px]">Services</h2>
          <p className="text-textColor2 text-sm">Select your Service</p>
        </div>
        <div>
          <div
            onClick={() => setAddServiceModal(true)}
            className="px-5 py-2 bg-secondary rounded-xl text-white text-xs font-medium cursor-pointer">
            Add Your Service
          </div>
        </div>
      </div>

      {addServiceModal && (
        <div className="fixed inset-0 z-999999 flex items-center justify-center bg-black bg-opacity-50">
          <div className="bg-white p-6 rounded-xl shadow-2xl w-full max-w-lg relative">
            <button
              onClick={handleClose}
              className="absolute top-2 right-3 text-gray-500 hover:text-black text-xl font-bold"
            >
              &times;
            </button>
            <h2 className="text-xl font-semibold mb-4">Add Your Service</h2>
            <p className="mb-2 mt-2 text-sm text-textColor2">
              <div className='flex flex-col gap-4'>
                <input
                  name="street"
                  className={`w-full border-2 rounded-xl p-2 outline-none  
                ${'hover:border-secondary2'}`}
                  // disabled={!editMode}
                  // value={vetLocation?.street}
                  onChange={handleAddressChange}
                  placeholder="Enter Title"
                />
                <textarea
                  name="zipcode"
                  rows={4}
                  className={`w-full border-2 rounded-xl p-2 outline-none  
                ${'hover:border-secondary2'}`}
                  // disabled={!editMode}
                  // value={vetLocation?.zipcode}
                  onChange={handleAddressChange}
                  placeholder="Enter Description"
                />
                <input
                  name="file"
                  type='file'
                  className={`w-full border-2 rounded-xl p-2 outline-none  
                ${'hover:border-secondary2'}`}
                  // disabled={!editMode}
                  // value={vetLocation?.city}
                  onChange={handleAddressChange}
                  placeholder="Enter City"
                />
              </div>

            </p>

          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
        {services?.length > 0 && services.map((service, index) => (
          <ServiceCard
            key={index}
            {...service}
            isSelected={selectedServiceIds.includes(service._id)}
            selectService={selectService}
          />
        ))}
      </div>

    </div>
  );
};

export default ClinicService;
