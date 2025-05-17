import ProfileBanner from '../../components/ProfileBanner/index.jsx';
import AboutClinic from '../../components/AboutClinic/index.jsx';
import ClinicService from '../../components/ClinicService/index.jsx';
import VetAddress from '../../components/VetAddress/index.jsx';
import Separator from '../../components/Seperator/index.jsx';
import UpdateProfile from '../../components/ClinicalProfile/index.jsx';
import { useEffect, useState } from 'react';
import { apiGET, apiPUT } from '../../utils/apiHelper.js';
import { toast } from 'react-toastify';

const ClinicalProfile = () => {
  const [hospitalDetails, setHospitalDetails] = useState(null);
  const [services, setServices] = useState(null);
  const [selectedServiceIds, setSelectedServiceIds] = useState([]);
  const [hospitalName, setHospitalName] = useState('');
  const [aboutClinic, setAboutClinic] = useState('');
  const [news, setNews] = useState('');
  const [vetLocation, setVetLocation] = useState({
    address: '',
    lat: '',
    lng: '',
  });
  const [editMode, setEditMode] = useState(false);
  const [initialHospitalDetails, setInitialHospitalDetails] = useState(null);
  const [profileImage, setProfileImage] = useState("");
  const [backgroundImage, setBackgroundImage] = useState("");

  useEffect(() => {
    if (hospitalDetails) {
      setHospitalName(hospitalDetails.hospitalName || '');
      setAboutClinic(hospitalDetails.about || '');
      setNews(hospitalDetails.news || '');
      setVetLocation({
        address: hospitalDetails?.location?.address || '',
        lat: hospitalDetails?.location?.lat || '',
        lng: hospitalDetails?.location?.lng || '',
      });
      setSelectedServiceIds(hospitalDetails.services || []);
      setInitialHospitalDetails(hospitalDetails);
      setProfileImage(hospitalDetails.profileImage);
      setBackgroundImage(hospitalDetails.coverImage);
    }
  }, [hospitalDetails]);

  const getAllServices = async () => {
    try {
      const response = await apiGET('/services/get-all-services');
      if (response.status === 200) {
        setServices(response.data.data);
      } else {
        console.log('Something went wrong');
      }
    } catch (error) {
      console.error(error);
    }
  };

  const getHospitalProfile = async () => {
    try {
      const response = await apiGET('/hospital/get-hospital-profile');
      if (response.status === 200) {
        setHospitalDetails(response.data.data);
      } else {
        console.log('Something went wrong');
      }
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    getAllServices();
    getHospitalProfile();
  }, []);

  const updateHospitalDetails = async () => {
    try {
      if (!hasChanges()) {
        toast.warn('No changes detected!');
        return;
      }
      if (!aboutClinic) return toast.warn('Please enter about hospital');

      const hospitalId = hospitalDetails?._id;
      const formData = {
        hospitalName,
        about: aboutClinic,
        location: vetLocation,
        services: selectedServiceIds,
        news,
        profileImage,
        coverImage: backgroundImage
      };
      const response = await apiPUT(
        `/hospital/update-hospital/${hospitalId}`,
        formData,
      );
      if (response.status === 200) {
        toast.success('Hospital details updated successfully');
        getHospitalProfile();
        setVetLocation({
          address: hospitalDetails?.location?.address || '',
          lat: hospitalDetails?.location?.lat || '',
          lng: hospitalDetails?.location?.lng || '',
        });
        setEditMode(false);
      } else {
        toast.error(response?.data?.data || 'Failed to update details');
      }
    } catch (error) {
      console.error('Error:', error);
      toast.error('Error while saving the details!');
    }
  };

  const handleCancel = () => {
    setHospitalName(initialHospitalDetails.hospitalName || '');
    setAboutClinic(initialHospitalDetails.about || '');
    setNews(initialHospitalDetails.news || '');
    setVetLocation({
      address: initialHospitalDetails?.location?.address || '',
      lat: initialHospitalDetails?.location?.lat || '',
      lng: initialHospitalDetails?.location?.lng || '',
    });
    setSelectedServiceIds(initialHospitalDetails.services || []);
    setEditMode(false);
  };

  const hasChanges = () => {
    return (
      hospitalName !== initialHospitalDetails.hospitalName ||
      aboutClinic !== initialHospitalDetails.about ||
      news !== initialHospitalDetails.news ||
      profileImage !== initialHospitalDetails.profileImage ||
      backgroundImage !== initialHospitalDetails.coverImage ||
      vetLocation.address !== initialHospitalDetails?.location?.address ||
      vetLocation.lat !== initialHospitalDetails?.location?.lat ||
      vetLocation.lng !== initialHospitalDetails?.location?.lng ||
      !selectedServiceIds.every(
        (service, index) => service === initialHospitalDetails.services[index],
      )
    );
  };

  return (
    <div className="bg-white p-[30px] pb-[90px]">
      <ProfileBanner
        hospitalName={hospitalName}
        editMode={editMode}
        setHospitalName={setHospitalName}
        profileImage={profileImage}
        setProfileImage={setProfileImage}
        backgroundImage={backgroundImage}
        setBackgroundImage={setBackgroundImage}
      />
      <div className="px-4">
        <div className="mb-3 flex justify-between items-center">
          <div>
            <h2 className="text-lg font-medium">Clinic Profile</h2>
            <p className="text-[#838383] text-sm mt-1 font-normal">
              Update your clinic photo and profile
            </p>
          </div>
          <div>
            {!editMode ? (
              <button
                onClick={() => setEditMode(true)}
                className="px-5 py-2 bg-secondary rounded-xl text-white text-xs font-medium"
              >
                Edit
              </button>
            ) : (
              <div className="flex gap-2">
                <button
                  onClick={handleCancel}
                  className="px-5 py-2 bg-white rounded-xl border cursor-pointer border-bordergray text-texttertiary text-xs font-medium"
                >
                  Cancel
                </button>
                <button
                  onClick={updateHospitalDetails}
                  className="px-5 py-2 bg-secondary rounded-xl cursor-pointer text-white text-xs font-medium"
                  disabled={!hasChanges()}
                >
                  Save Changes
                </button>
              </div>
            )}
          </div>
        </div>
        <Separator />

        <AboutClinic
          aboutClinic={aboutClinic}
          setAboutClinic={setAboutClinic}
          editMode={editMode}
        />
        <VetAddress
          vetLocation={vetLocation}
          setVetLocation={setVetLocation}
          editMode={editMode}
        />
        <ClinicService
          services={services}
          selectedServiceIds={selectedServiceIds}
          setSelectedServiceIds={setSelectedServiceIds}
          editMode={editMode}
        />
        <Separator />

        <div className="my-6">
          <p>News</p>
          <span className="text-[#838383] text-sm">
            <textarea
              className={`w-full border-2 rounded-xl p-2 outline-none  
                ${!editMode
                  ? 'bg-gray-100 hover:bg-gray-200'
                  : 'hover:border-secondary2'
                }`}
              value={news}
              onChange={(e) => setNews(e.target.value)}
              placeholder="Enter news here"
              disabled={!editMode} // Disable editing if not in edit mode
            />
          </span>
        </div>
      </div>
    </div>
  );
};

export default ClinicalProfile;
