import React, { useEffect, useState } from 'react';
import { IoSearchOutline } from 'react-icons/io5';
import { ServiceCard } from '../../components/ClinicServiceAddAppointment/index.jsx';
import anyvet from '../../images/vets/any-vet.svg';
import kile from '../../images/vets/kile.svg';
import kindle from '../../images/vets/kindle.svg';
import sem from '../../images/vets/sem.svg';
import ching from '../../images/vets/ching.svg';
import robert from '../../images/vets/robert.svg';
import BookingCalender from '../../components/BookingCalender/index.jsx';
import { useNavigate } from 'react-router-dom';
import { apiGET, apiPOST } from '../../utils/apiHelper.js';
import { FaUserDoctor } from "react-icons/fa6";
import { format } from "date-fns";
import { useSelector } from 'react-redux';
import { toast } from "react-toastify";
import CircularProgress from "@mui/material/CircularProgress";
import Box from "@mui/material/Box";
import { IoArrowBack } from 'react-icons/io5';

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

const SearchBar = ({ hospitalId, selectedPetInfo, setSelectedPetInfo }) => {
  const [searchValue, setSearchValue] = useState("");
  const [searchedUsers, setSearchedUsers] = useState([]);
  const [loading, setLoading] = useState(false);

  const searchForPatients = async () => {
    try {
      setLoading(true);
      const response = await apiPOST(`/user/search-patient/${hospitalId}`, { username: searchValue });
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

  const handlePetSelect = (userId, petId) => {
    setSelectedPetInfo({ userId, petId });
  };

  return (
    <div className='col-span-12 md:col-span-6'>
      <div className="relative">
        <span className="absolute text-gray-500 font-bold top-2 left-4">
          <IoSearchOutline />
        </span>
        <input
          type="text"
          aria-label="Search pet owner name"
          className="w-full py-2 text-sm pl-10 pr-5 rounded-xl bg-primary text-textColor2 outline-none focus:ring-2 focus:ring-secondary"
          placeholder="Search Pet Owner Name"
          value={searchValue}
          onChange={(e) => setSearchValue(e.target.value)}
        />
      </div>

      {loading && <div className='mt-2'>Loading...</div>}

      {!loading && searchedUsers?.length === 0 && searchValue.length >= 3 && (
        <div className='mt-2'>No users found</div>
      )}

      {!loading && searchedUsers?.length > 0 && (
        <div className="mt-2 rounded-xl bg-primary text-sm">
          {searchedUsers.map((user) => (
            <div key={user._id} className="py-2 px-4 flex flex-col sm:flex-row items-start sm:items-center gap-3 rounded-md shadow-sm">
              <div className="font-semibold whitespace-nowrap">{user?.firstName} {" "} {user?.surName}</div>

              {user?.petDetails?.length > 0 ? (
                <select
                  className="w-full sm:w-auto py-1 px-2 rounded-xl border text-sm"
                  value={
                    selectedPetInfo.userId === user._id
                      ? selectedPetInfo.petId
                      : ""
                  }
                  onChange={(e) => handlePetSelect(user._id, e.target.value)}
                >
                  <option value="" disabled>Select a pet</option>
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
    <div className="col-span-12 md:col-span-6 flex flex-col sm:flex-row items-start sm:items-center mt-2 md:mt-0">
      <span className="text-gray-500 text-xs">Patient Not Found. </span>
      <button onClick={() => navigate("/pet-patients/add")} className="text-secondary text-sm ml-0 sm:ml-1 mt-1 sm:mt-0">Create New Pet Patient</button>
    </div>
  )
}

const VetSelection = ({ selectedVet, setSelectedVet }) => {
  const navigate = useNavigate();

  const [vetsProfile, setVetsProfile] = useState([{ profilePic: anyvet, surName: 'Any Vet' }])

  const getAllVetsProfile = async () => {
    try {
      const response = await apiGET('/vet/get-all-vets-profile');

      if (response.status === 200) {
        setVetsProfile(response.data.data);
      } else {
        console.log("Something went wrong")
      }
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    getAllVetsProfile();
  }, []);

  return (
    <div className="mt-8">
      <SectionTitle title="Select Employee" />
      <div className="mt-6 flex flex-wrap gap-3 sm:gap-6 justify-center sm:justify-start">
        {vetsProfile.length > 0 ? vetsProfile?.map((vet, index) => (
          <figure
            key={index}
            className="flex flex-col px-2 sm:px-4 pb-2 cursor-pointer"
            onClick={() => setSelectedVet(vet._id)}
          >
            <div className={`${selectedVet === vet._id ? "border-2 border-secondary2" : ""} rounded-full`}>
              {vet.profilePic ? (
                <img
                  src={vet.profilePic}
                  className={`${selectedVet === vet._id ? "w-20 h-20 sm:w-26 sm:h-26" : "w-18 h-18 sm:w-24 sm:h-24"} rounded-full `}
                  alt={vet.firstName + vet.surName || vet.firstName || vet.surName}
                />
              ) : (
                <FaUserDoctor
                  className={`${selectedVet === vet._id ? "w-20 h-20 sm:w-26 sm:h-26" : "w-18 h-18 sm:w-24 sm:h-24"
                    } rounded-full border p-1 text-black`}
                />
              )}
            </div>
            <figcaption className="text-center mt-2 text-textColor4 font-medium text-xs max-w-[80px] sm:max-w-none">
              {vet.surName}  {" "} {vet.firstName}
            </figcaption>
          </figure>
        ))
          : <div>
            <span className="text-gray-500 text-xs">Vet Not Found. </span>
            <button onClick={() => navigate("/vets/add")} className="text-secondary text-sm ml-1">Create New Vet</button>
          </div>
        }
      </div>
    </div>
  )
};

const ServiceSelection = ({ selectedServiceIds, setSelectedServiceIds }) => {

  const [services, setServices] = useState([]);

  const selectService = (id) => {
    setSelectedServiceIds(prev =>
      prev.includes(id) ? prev.filter(sid => sid !== id) : [...prev, id]
    );
  };

  const getAllSelectedServices = async () => {
    try {
      const response = await apiGET('/services/get-all-selected-services');

      if (response.status === 200) {
        setServices(response.data.data);
      } else {
        console.log("Something went wrong");
      }
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    getAllSelectedServices();
  }, []);

  return (
    <div className="mt-8">
      <SectionTitle title="Select Service" />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mt-4">
        {services.map((service, index) => (
          <ServiceCard key={index}
            {...service}
            isSelected={selectedServiceIds.includes(service._id)}
            selectService={selectService}
          />
        ))}
      </div>
    </div>
  )
};


const AddAppointment = () => {
  const { user } = useSelector((state) => state.auth);
  const hospitalId = user.hospitalDetails._id

  const [selectedPetInfo, setSelectedPetInfo] = useState({
    userId: null,
    petId: null,
  });
  const [selectedVet, setSelectedVet] = useState("");
  const [selectedServiceIds, setSelectedServiceIds] = useState([]);
  const [appointmentDateTime, setAppointmentDateTime] = useState("");
  const [clearAppointmentDateTime, setClearAppointmentDateTime] = useState(false);

  const [loading, setLoading] = useState(false);
  const [buttonDisabled, setButtonDisabled] = useState(true);

  useEffect(() => {
    const isValid =
      selectedPetInfo.userId &&
      selectedPetInfo.petId &&
      selectedVet &&
      appointmentDateTime &&
      selectedServiceIds.length > 0;

    setButtonDisabled(!isValid);
  }, [selectedPetInfo, selectedVet, selectedServiceIds, appointmentDateTime]);

  const createAppointment = async () => {
    try {
      setLoading(true);
      setButtonDisabled(true);

      const payload = {
        hospitalId: hospitalId,
        vetId: selectedVet,
        petOwnerId: selectedPetInfo.userId,
        petId: selectedPetInfo.petId,
        appointmentDateTime,
        selectedServices: selectedServiceIds,
      };

      const response = await apiPOST("/doctor-appointment/add-appointment-by-clinic", payload);
      console.log(response);

      if (response.status === 201) {
        toast.success("Appointment created successfully");
      } else {
        toast.error(response?.data?.data || "Failed to create appointment");
      }
    } catch (error) {
      console.error("Error:", error);
      toast.error("Error while saving the appointment!");
    } finally {
      setClearAppointmentDateTime(true)
      setSelectedPetInfo({})
      setSelectedVet("")
      setSelectedServiceIds([])
      setAppointmentDateTime("")
      setLoading(false);
    }
  };

  const navigate = useNavigate();

  const handleBackClick = () => {
    navigate('/appointments');
  };

  return (
    <div className="p-5 bg-primary rounded-lg pt-0">
      <div className="bg-white p-6 mt-5 rounded-xl">
        <div className="flex items-center gap-3 mb-3">
          <button
            onClick={handleBackClick}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors duration-200"
          >
            <IoArrowBack className="text-xl text-gray-600" />
          </button>
          <SectionTitle title="Select Patient" />
        </div>
        <div className="grid grid-cols-12 gap-4 mt-3">
          <SearchBar
            hospitalId={hospitalId}
            selectedPetInfo={selectedPetInfo}
            setSelectedPetInfo={setSelectedPetInfo}
          />
          <PatientNotFound />
        </div>
        <VetSelection
          selectedVet={selectedVet}
          setSelectedVet={setSelectedVet}
        />
        <ServiceSelection
          selectedServiceIds={selectedServiceIds}
          setSelectedServiceIds={setSelectedServiceIds}
        />
        <BookingCalender setAppointmentDateTime={setAppointmentDateTime} clearAppointmentDateTime={clearAppointmentDateTime} />
        <div className="flex justify-center mt-6">
          <button
            type="submit"
            disabled={buttonDisabled}
            onClick={createAppointment}
            className={`py-3 px-20 flex text-sm items-center gap-3 bg-secondary text-white font-medium rounded-xl ${loading ? "opacity-80" : "opacity-100 hover:opacity-100"
              }`}
          >
            <span>Add Appointment</span>
            {loading && (
              <Box sx={{ display: "flex" }}>
                <CircularProgress color="inherit" size={22} />
              </Box>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddAppointment;
