import React from 'react';
import { IoSearchOutline } from 'react-icons/io5';
import { services, ServiceCard } from '../../components/ClinicServiceAddAppointment/index.jsx';
import anyvet from '../../images/vets/any-vet.svg';
import kile from '../../images/vets/kile.svg';
import kindle from '../../images/vets/kindle.svg';
import sem from '../../images/vets/sem.svg';
import ching from '../../images/vets/ching.svg';
import robert from '../../images/vets/robert.svg';
import BookingCalender from '../../components/BookingCalender/index.jsx';
import { useNavigate } from 'react-router-dom';

const vets = [
  { src: anyvet, name: 'Any Vet' },
  { src: kile, name: 'Dr. Stranger Kile' },
  { src: kindle, name: 'Dr. Kindle Joy' },
  { src: sem, name: 'Dr. Louise Sem' },
  { src: ching, name: 'Dr. Ching Chong' },
  { src: robert, name: 'Dr. Robert' }
];

const SectionTitle = ({ title }) => (
  <h2 className="text font-semibold text-gray-900">{title}</h2>
);

const SearchBar = () => (
  <div className="col-span-6 relative">
    <span className="absolute text-gray-500 font-bold top-2 left-4">
      <IoSearchOutline />
    </span>
    <input
      type="text"
      className="w-full py-2 text-xs pl-10 pr-5 rounded-xl bg-primary text-textColor2 outline-none focus:ring-2 focus:ring-secondary"
      placeholder="Search Anything"
    />
  </div>
);

const PatientNotFound = () => {
  const navigate = useNavigate();

  return (
    <div className="col-span-6 flex items-center">
      <span className="text-gray-500 text-xs">Patient Not Found. </span>
      <button onClick={() => navigate("/pet-patients/add")} className="text-secondary text-sm ml-1">Create New Pet Patient</button>
    </div>
  )
}

const VetSelection = () => (
  <div className="mt-8">
    <SectionTitle title="Select Employee" />
    <div className="mt-6 flex flex-wrap gap-10 max-w-[80%]">
      {vets.map((vet, index) => (
        <figure key={index} className="flex flex-col">
          <img src={vet.src} alt={vet.name} className={`${vet.src === anyvet ? "w-26" : "w-20"} rounded-full`} />
          <figcaption className={`${vet.src === anyvet ? "text-center" : "text-left"} mt-2  text-textColor4 font-medium text-xs`}>{vet.name}</figcaption>
        </figure>
      ))}
    </div>
  </div>
);

const ServiceSelection = () => (
  <div className="mt-8">
    <SectionTitle title="Select Service" />
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
      {services.map((service, index) => (
        <ServiceCard key={index} {...service} />
      ))}
    </div>
  </div>
);


const AddAppointment = () => {
  return (
    <div className="p-6 bg-primary rounded-lg pt-0">
      <div className="bg-white p-6 rounded-xl">
        <SectionTitle title="Select Patient" />
        <div className="grid grid-cols-12 gap-4 mt-3">
          <SearchBar />
          <PatientNotFound />
        </div>
        <VetSelection />
        <ServiceSelection />
        <BookingCalender />
      </div>
    </div>
  );
};

export default AddAppointment;
