import UpdateProfileViewOnly from '../../components/ClinicalProfileViewOnly/index.jsx';
import AboutClinicViewOnly from '../../components/AboutClinicViewOnly/index.jsx';
import ClinicServiceViewOnly from '../../components/ClinicServiceViewOnly/index.jsx';
import VetAddressViewOnly from '../../components/VetAddressViewOnly/index.jsx';
import Separator from '../../components/Seperator/index.jsx';
import { useSelector } from 'react-redux';
import { useEffect, useState } from 'react';
import { apiGET } from '../../utils/apiHelper.js';
import ProfileBannerViewOnly from '../../components/ProfileBannerViewOnly/index.jsx';

const ClinicalProfileViewOnly = () => {
  const { user } = useSelector((state) => state.auth);
  const [clinicDetails, setClinicDetails] = useState(null);
  const [services, setServices] = useState(null);
  const [selectedServiceIds, setSelectedServiceIds] = useState([]);

  const getClinicDetailsById = async (hospitalId) => {

    try {
      const response = await apiGET(`/vet/get-clinic-details/${hospitalId}`);
      if (response.status === 200) {
        setClinicDetails(response.data.data);
      } else {
        console.log('Something went wrong');
      }
    } catch (error) {
      console.error(error);
    }
  };

  const getAllServices = async () => {
 const hospitalId = clinicDetails?._id;
    try {
      const response = await apiGET(`/services/get-all-services/${hospitalId}`);
      if (response.status === 200) {
        setServices(response.data.data);
      } else {
        console.log('Something went wrong');
      }
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    if (clinicDetails) {
      setSelectedServiceIds(clinicDetails.services || []);
    }
  }, [clinicDetails]);
  useEffect(() => {
    getClinicDetailsById(user?.hospitalId);
    getAllServices()
  }, []);

  return (
    <div className="bg-white p-[30px] pb-[90px]">
      <ProfileBannerViewOnly clinicDetails={clinicDetails} />
      <div className="px-4">
        <UpdateProfileViewOnly />
        <AboutClinicViewOnly clinicDetails={clinicDetails} />
        <VetAddressViewOnly />
        <ClinicServiceViewOnly
          services={services}
          selectedServiceIds={selectedServiceIds} />
        <Separator />
        <div className='my-6'>
          <p>News</p>
          <span className='text-[#838383] text-xs'>

          </span>
        </div>
      </div>
    </div>
  )
}


export default ClinicalProfileViewOnly;