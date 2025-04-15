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

const SearchBar = () => {
  const [searchValue, setSearchValue] = useState("");
  const [searchedUsers, setSearchedUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedPetInfo, setSelectedPetInfo] = useState({
    userId: null,
    petId: null,
  });

  const searchForPatients = async () => {
    try {
      setLoading(true);
      const response = await apiPOST(`/user/search-patient`, { username: searchValue });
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
    console.log(`Selected pet ID: ${petId} (User ID: ${userId})`);
  };

  return (
    <div className='col-span-6'>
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

      {!loading && searchedUsers?.length === 0 && searchValue.length >= 3 && (
        <div>No users found</div>
      )}

      {!loading && searchedUsers?.length > 0 && (
        <div className="mt-2 rounded-xl bg-primary text-sm">
          {searchedUsers.map((user) => (
            <div key={user._id} className="py-2 px-4 flex items-center gap-3 rounded-md  shadow-sm">
              <div className="font-semibold whitespace-nowrap">{user?.username}</div>

              {user?.petDetails?.length > 0 ? (
                <select
                  className="w-full py-1 px-2 rounded-xl border text-sm"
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
    <div className="col-span-6 flex items-center">
      <span className="text-gray-500 text-xs">Patient Not Found. </span>
      <button onClick={() => navigate("/pet-patients/add")} className="text-secondary text-sm ml-1">Create New Pet Patient</button>
    </div>
  )
}

const VetSelection = () => {
  const navigate = useNavigate();

  const [vetsProfile, setVetsProfile] = useState([{ profilePic: anyvet, fullname: 'Any Vet' }])

  const getAllVetsProfile = async () => {
    try {
      const response = await apiGET('/vet/get-all-vets-profile');
      console.log(response);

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
      <div className="mt-6 flex flex-wrap gap-6">
        {vetsProfile.length > 0 ? vetsProfile?.map((vet, index) => (
          <figure key={index} className="flex flex-col px-4 pb-2">
            <img src={vet.profilePic} className={`${vet.profilePic === anyvet ? "w-26 h-26" : "w-20 h-20"} rounded-full mt-2`} />
            <figcaption className="text-center mt-2  text-textColor4 font-medium text-xs">{vet.fullname}</figcaption>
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

const ServiceSelection = () => {

  const [services, setServices] = useState([]);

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
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
      {services.map((service, index) => (
        <ServiceCard key={index} {...service} />
      ))}
    </div>
  </div>
  )
};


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
