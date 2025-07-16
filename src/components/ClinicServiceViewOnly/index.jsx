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

const getServiceIcon = (name) => {
  switch (name) {
    case "General Examination":
    case "Consultation":
      return physiotherapistIcon;
    case "Pre-surgery consultation":
    case "Soft tissue surgery":
    case "Bone surgery":
      return surgeryIcon;
    case "Dental surgery":
      return dentistIcon;
    case "Vaccination":
      return cardiologistIcon;
    case "Cardiological examination":
      return heartSrokeIcon;
    case "Parasite prophylaxis":
      return neurologicIcon;
    case "Cat pension test":
    case "AI - supported microscopy":
    default:
      return othersIcon;
  }
};

export const ServiceCard = ({
  serviceName,
  standardDuration,
  description,
  isOnlineBookingAvailable,
  isSelected = false,
}) => {
  return (
    <div
      className={`relative flex items-start gap-4 p-4 rounded-xl transition-all border-2 ${
        isSelected
          ? "border-[#0bd7ec] bg-[#e5fcff]"
          : "border-transparent bg-bg2 hover:border-gray-300"
      }`}
    >
      <img
        src={getServiceIcon(serviceName)}
        alt=""
        className={`${
          serviceName === "Others" ? "w-6 h-6" : "w-9 h-9"
        } object-contain flex-shrink-0`}
      />
      <div className="flex-1 pr-10">
        <h3 className="text-sm font-medium text-gray-900 leading-tight">
          {serviceName}
        </h3>
        {standardDuration && (
          <p className="text-xs text-gray-500 mt-1">
            Duration: {standardDuration} minutes
          </p>
        )}
        <p className="text-xs mt-2 text-gray-700 leading-relaxed">
          {description}
        </p>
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


const ClinicServiceViewOnly = ({ services }) => {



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
          />
        ))}
      </div>

    </div>
  );
};

export default ClinicServiceViewOnly;
