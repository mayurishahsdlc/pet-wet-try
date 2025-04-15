import ProfileBanner from '../../components/ProfileBanner/index.jsx';
import UpdateProfile from '../../components/ClinicalProfile/index.jsx';
import AboutClinic from '../../components/AboutClinic/index.jsx';
import ClinicService from '../../components/ClinicService/index.jsx';
import VetAddress from '../../components/VetAddress/index.jsx';
import Separator from '../../components/Seperator/index.jsx';
import { useSelector } from 'react-redux';
import { useEffect, useState } from 'react';
import { apiGET, apiPOST, apiPUT } from '../../utils/apiHelper.js';
import { toast } from 'react-toastify';

const ClinicalProfile = () => {

  const [hospitalDetails, setHospitalDetails] = useState(null);

  const [services, setServices] = useState(null);
  const [selectedServiceIds, setSelectedServiceIds] = useState([]);

  const [hospitalName, setHospitalName] = useState("");
  const [aboutClinic, setAboutClinic] = useState("");
  const [news, setNews] = useState("");
  const [vetLocation, setVetLocation] = useState({
    address: "",
    lat: "",
    lng: ""
  });
  
  useEffect(() => {
    if (hospitalDetails) {
      setHospitalName(hospitalDetails.hospitalName || "");
      setAboutClinic(hospitalDetails.about || "");
      setNews(hospitalDetails.news || "");
      setVetLocation({
        address: hospitalDetails?.location?.address || "",
        lat: hospitalDetails?.location?.lat || "",
        lng: hospitalDetails?.location?.lng || ""
      });
      setSelectedServiceIds(hospitalDetails.services || [])
    }
  }, [hospitalDetails]);

  const getAllServices = async () => {
    try {
      const response = await apiGET('/services/get-all-services');
      if (response.status === 200) {
        setServices(response.data.data);
      } else {
        console.log("Something went wrong");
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
        console.log("Something went wrong");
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
      // setLoading(true);
      // setButtonDisabled(true); /* Use Material UI Loader */
      if (!aboutClinic) return toast.warn("Please enter about hospital")

      const hospitalId = hospitalDetails?._id
      const formData = {
        hospitalName,
        about: aboutClinic,
        location: vetLocation,
        services: selectedServiceIds,
        news
      }
      const response = await apiPUT(`/hospital/update-hospital/${hospitalId}`, formData);
      if (response.status === 200) {
        toast.success('Hospital details updated successfully');
        getHospitalProfile();
      } else {
        toast.error(response?.data?.data || 'Failed to update details');
      }
    } catch (error) {
      console.error('Error:', error);
      toast.error('Error while saving the Nurse details!');
    } finally {
      // setLoading(false);
      // setButtonDisabled(false);
    }
  };

  return (
    <div className="bg-white p-[30px] pb-[90px]">
      <ProfileBanner hospitalName={hospitalName} setHospitalName={setHospitalName} />
      <div className="px-4">
        <UpdateProfile updateHospitalDetails={updateHospitalDetails} />
        <AboutClinic aboutClinic={aboutClinic} setAboutClinic={setAboutClinic} />
        <VetAddress vetLocation={vetLocation} setVetLocation={setVetLocation} />
        <ClinicService
          services={services}
          selectedServiceIds={selectedServiceIds}
          setSelectedServiceIds={setSelectedServiceIds}
        />
        <Separator />
        <div className='my-6'>
          <p>News</p>
          <span className='text-[#838383] text-sm'>
            <textarea
              className='w-full border-2 rounded-xl p-2 outline-none hover:border-secondary2'
              value={news}
              onChange={(e) => setNews(e.target.value)}
              placeholder="Enter news here"
            />
          </span>
        </div>
      </div>
    </div>
  );
};

export default ClinicalProfile;