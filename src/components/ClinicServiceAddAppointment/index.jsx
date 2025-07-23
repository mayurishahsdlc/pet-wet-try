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
import heartSrokeIcon from '../../images/serviceIcons/heart-stroke-icon.webp'

export const ServiceCard = ({
  _id,
  serviceName,
  standardDuration,
  description,
  isOnlineBookingAvailable,
  icon,
  isSelected,
  selectService
}) => {

  return (
    <div
      onClick={() => selectService(_id)}
      className={`relative flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-4 p-4 rounded-xl cursor-pointer transition-all border-2 ${isSelected
          ? "border-[#0bd7ec] bg-[#e5fcff]"
          : "border-transparent bg-bg2 hover:border-gray-300"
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
        serviceName === "General Examination" ? physiotherapistIcon
          : serviceName === "Pre-surgery consultation" ? surgeryIcon
            : serviceName === "Soft tissue surgery" ? surgeryIcon
              : serviceName === "Bone surgery" ? surgeryIcon
                : serviceName === "Dental surgery" ? dentistIcon
                  : serviceName === "Cat pension test" ? othersIcon
                    : serviceName === "Vaccination" ? cardiologistIcon
                      : serviceName === "Cardiological examination" ? heartSrokeIcon
                        : serviceName === "Consultation" ? physiotherapistIcon
                          : serviceName === "Parasite prophylaxis" ? neurologicIcon
                            : serviceName === "AI - supported microscopy" ? othersIcon
                              : othersIcon
      } alt="" className={`${serviceName === "Others" ? "w-6 h-6" : "w-9 h-9"} object-contain`} />

      <div className="flex-1 w-full sm:pr-16">
        <h3 className="text-sm font-medium text-gray-900">{serviceName}</h3>
        {standardDuration && (
          <p className="text-xs text-gray-500 mt-1">Duration: {standardDuration} minutes</p>
        )}
        <p className="text-xs mt-2 text-gray-700">{description}</p>
        {isOnlineBookingAvailable && (
          <div className="mt-2">
            <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">
              Online Booking Available
            </span>
          </div>
        )}
      </div>
    </div>
  );
};


const ClinicService = ({ services, selectedServiceIds, setSelectedServiceIds }) => {
  console.log("Selected Service IDs:", selectedServiceIds,);
  const selectService = (id) => {
    setSelectedServiceIds(prev =>
      prev.includes(id) ? prev.filter(sid => sid !== id) : [...prev, id]
    );
  };

  return (
    <div className="mt-6">
      <div className="flex justify-between mb-4">
        <div>
          <h2 className="font-medium mb-[7px]">Services</h2>
          <p className="text-textColor2 text-sm">Select your Services</p>
        </div>
      </div>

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
