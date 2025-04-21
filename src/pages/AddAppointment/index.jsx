import React, { useEffect, useState } from 'react';
import { IoSearchOutline } from 'react-icons/io5';
import { ServiceCard } from '../../components/ClinicServiceAddAppointment/index.jsx';
import anyvet from '../../images/vets/any-vet.svg';
import BookingCalender from '../../components/BookingCalender/index.jsx';
import { useNavigate } from 'react-router-dom';
import { apiGET, apiPOST } from '../../utils/apiHelper.js';
import avatar from '../../images/authentication/adminIcon.svg';
import { toast } from 'react-toastify';

const SectionTitle = ({ title }) => (
  <h2 className="text font-semibold text-gray-900">{title}</h2>
);

const SearchBar = ({ onPetSelect }) => {
  const [searchValue, setSearchValue] = useState('');
  const [searchedUsers, setSearchedUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedPetInfo, setSelectedPetInfo] = useState({
    userId: null,
    petId: null,
    displayText: '',
  });

  const searchForPatients = async () => {
    try {
      setLoading(true);
      const response = await apiPOST(`/user/search-patient`, {
        username: searchValue,
      });
      if (response.status === 200) {
        setSearchedUsers(response.data.data);
      } else {
        setSearchedUsers([]);
      }
    } catch (error) {
      console.error(error);
      setSearchedUsers([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const delayDebounce = setTimeout(() => {
      if (searchValue.length >= 3) {
        searchForPatients();
      } else {
        setSearchedUsers([]);
      }
    }, 500);
    return () => clearTimeout(delayDebounce);
  }, [searchValue]);

  const handlePetSelect = (userId, petId, username, petName) => {
    const displayText = `${username} - ${petName}`;
    setSelectedPetInfo({ userId, petId, displayText, isSelected: true });
    setSearchValue(displayText);
    setSearchedUsers([]);
    onPetSelect(userId, petId);
  };

  return (
    <div className="col-span-6">
      <div className="relative">
        <span className="absolute text-gray-500 font-bold top-2 left-4">
          <IoSearchOutline />
        </span>
        <input
          type="text"
          aria-label="Search pet owner name"
          className="w-full py-2 text-xs pl-10 pr-5 rounded-xl bg-primary text-textColor2 outline-none focus:ring-2 focus:ring-secondary"
          placeholder="Search Pet Owner Name"
          value={searchValue}
          onChange={(e) => setSearchValue(e.target.value)}
        />
      </div>

      {loading && <div>Loading...</div>}

      {!loading &&
        searchedUsers?.length === 0 &&
        searchValue.length >= 3 &&
        !selectedPetInfo.isSelected && <div>No users found</div>}

      {!loading && searchedUsers?.length > 0 && (
        <div className="mt-2 rounded-xl bg-primary text-sm">
          {searchedUsers.map((user) => (
            <div
              key={user._id}
              className="py-2 px-4 flex items-center gap-3 rounded-md shadow-sm"
            >
              <div className="font-semibold whitespace-nowrap">
                {user?.username}
              </div>

              {user?.petDetails?.length > 0 ? (
                <select
                  className="w-full py-1 px-2 rounded-xl border text-sm"
                  value={
                    selectedPetInfo.userId === user._id
                      ? selectedPetInfo.petId
                      : ''
                  }
                  onChange={(e) => {
                    const selectedPet = user.petDetails.find(
                      (pet) => pet._id === e.target.value,
                    );
                    handlePetSelect(
                      user._id,
                      e.target.value,
                      user.username,
                      selectedPet.petName,
                    );
                  }}
                >
                  <option value="" disabled>
                    Select a pet
                  </option>
                  {user.petDetails.map((pet) => (
                    <option key={pet._id} value={pet._id}>
                      {pet.petName}
                    </option>
                  ))}
                </select>
              ) : (
                <div className="text-sm text-gray-500">No pets found</div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const PatientNotFound = () => {
  const navigate = useNavigate();

  return (
    <div className="col-span-6 flex items-center">
      <span className="text-gray-500 text-xs">Patient Not Found. </span>
      <button
        onClick={() => navigate('/pet-patients/add')}
        className="text-secondary text-sm ml-1"
      >
        Create New Pet Patient
      </button>
    </div>
  );
};

const VetSelection = ({ onVetSelect }) => {
  const navigate = useNavigate();
  const [vetsProfile, setVetsProfile] = useState([
    { profilePic: null, fullname: '', _id: '' },
  ]);
  const [selectedVet, setSelectedVet] = useState(null);
  // const [vetsProfile, setVetsProfile] = useState([
  //   { profilePic: anyvet, fullname: 'Any Vet' },
  // ]);

  const getAllVetsProfile = async () => {
    try {
      const response = await apiGET('/vet/get-all-vets-profile');
      console.log('vet Response', response);

      if (response.status === 200) {
        setVetsProfile(response.data.data);
      } else {
        console.log('Something went wrong');
      }
    } catch (error) {
      console.error(error);
    }
  };

  const handleVetSelect = (vetId, vetName) => {
    setSelectedVet(vetId);
    onVetSelect(vetId);
    console.log(`Selected vet: ${vetName} (ID: ${vetId})`);
  };

  useEffect(() => {
    getAllVetsProfile();
  }, []);

  return (
    <div className="mt-8">
      <SectionTitle title="Select Employee" />
      <div className="mt-6 flex flex-wrap gap-6">
        {vetsProfile.length > 0 ? (
          vetsProfile?.map((vet, index) => (
            <figure
              key={index}
              className={`flex cursor-pointer flex-col px-4 pb-2 ${
                selectedVet === vet._id ? 'ring-2 black rounded-full' : ''
              }`}
              onClick={() => handleVetSelect(vet._id, vet.fullname)}
            >
              <img
                src={vet.profilePic || avatar}
                alt="Vet Profile"
                className={`${
                  vet.profilePic === anyvet ? 'w-26 h-26' : 'w-20 h-20'
                } rounded-full mt-2`}
              />
              <figcaption className="text-center mt-2  text-textColor4 font-medium text-xs">
                Dr. {vet.fullname}
              </figcaption>
            </figure>
          ))
        ) : (
          <div>
            <span className="text-gray-500 text-xs">Vet Not Found. </span>
            <button
              onClick={() => navigate('/vets/add')}
              className="text-secondary text-sm ml-1"
            >
              Create New Vet
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

const ServiceSelection = ({ onServicesSelect }) => {
  const [services, setServices] = useState([]);
  const [selectedServiceIds, setSelectedServiceIds] = useState([]);

  const getAllSelectedServices = async () => {
    try {
      const response = await apiGET('/services/get-all-selected-services');
      console.log('Service Response', response);
      if (response.status === 200) {
        setServices(response.data.data);
      } else {
        console.log('Something went wrong');
      }
    } catch (error) {
      console.error(error);
    }
  };
  const handleServiceSelect = (serviceId) => {
    setSelectedServiceIds((prev) => {
      const newSelection = prev.includes(serviceId)
        ? prev.filter((id) => id !== serviceId)
        : [...prev, serviceId];

      onServicesSelect(newSelection);
      return newSelection;
    });
  };

  useEffect(() => {
    getAllSelectedServices();
  }, []);

  return (
    <div className="mt-8">
      <SectionTitle title="Select Service" />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
        {services.map((service) => (
          <div
            key={service._id}
            onClick={() => handleServiceSelect(service._id)}
            className={`cursor-pointer transition-all ${
              selectedServiceIds.includes(service._id)
                ? 'ring-2 ring-secondary bg-secondary/10'
                : 'hover:ring-1 hover:ring-gray-200'
            } rounded-lg`}
          >
            <ServiceCard
              {...service}
              isSelected={selectedServiceIds.includes(service._id)}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

const AddAppointment = () => {
  const [selectedPet, setSelectedPet] = useState({
    petId: null,
    ownerId: null,
  });
  const [selectedVetId, setSelectedVetId] = useState(null);
  const [selectedServiceIds, setSelectedServiceIds] = useState([]);
  const [notes, setNotes] = useState('');
  const [appointmentDateTime, setAppointmentDateTime] = useState(null);
  // const [appointmentEndDateTime, setAppointmentEndDateTime] = useState(null);
  const handlePetSelect = (ownerId, petId) => {
    setSelectedPet({ petId, ownerId });
  };
  const handleVetSelect = (vetId) => {
    setSelectedVetId(vetId);
  };
  const handleServicesSelect = (serviceIds) => {
    setSelectedServiceIds(serviceIds);
  };
  const handleDateTimeChange = (dateTime) => {
    setAppointmentDateTime(dateTime);
  };
  const handleSubmit = async () => {
    const payload = {
      petId: selectedPet.petId,
      petOwnerId: selectedPet.ownerId,
      vetId: selectedVetId,
      // serviceIds: selectedServiceIds,
      // createdBy: 'Hospital Admin',
      appointmentDateTime,
      // appointmentDateTimeEnd: appointmentDateTime,
      notes,
    };
    try {
      const response = await apiPOST(
        '/doctor-appointment/add-appointment-by-clinic',
        payload,
      );
      if (response.status === 200) {
        toast.success('Appointment created successfully!');
      } else {
        toast.error(response.data?.data || 'Failed to create appointment');
      }
    } catch (error) {
      console.error('Submit error:', error);
      toast.error('Failed to create appointment');
    }
  };

  return (
    <div className="p-6 bg-primary rounded-lg pt-0">
      <div className="bg-white p-6 rounded-xl">
        <SectionTitle title="Select Patient" />
        <div className="grid grid-cols-12 gap-4 mt-3">
          <SearchBar onPetSelect={handlePetSelect} />
          {!selectedPet.petId && <PatientNotFound />}
        </div>
        <VetSelection onVetSelect={handleVetSelect} />
        <ServiceSelection onServicesSelect={handleServicesSelect} />
        <BookingCalender onChange={handleDateTimeChange} />

        <div className="my-8 mr-50">
          <h2>Notes</h2>
          <span className="text-[#838383] text-sm">
            <textarea
              className={
                'w-full border-2 rounded-xl p-2 outline-none bg-white-100 hover:border-secondary2'
              }
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Enter note here"
              // disabled={!editMode} // Disable editing if not in edit mode
            />
          </span>
        </div>
        <div className="mt-8">
          <button
            onClick={handleSubmit}
            className="bg-secondary text-white px-6 py-2 rounded-lg hover:bg-secondary-dark transition-all"
          >
            Submit Appointment
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddAppointment;
