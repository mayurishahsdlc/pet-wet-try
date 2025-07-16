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
  console.log(services);

  const getClinicDetailsById = async (hospitalId) => {

    try {
      const response = await apiGET(`/vet/get-clinic-details/${hospitalId}`);
      if (response?.status === 200) {
        setClinicDetails(response.data.data);
      } else {
        console.log('Something went wrong');
      }
    } catch (error) {
      console.error(error);
    }
  };

  const getAllServices = async () => {
    const adminId = clinicDetails?.createdBy;

    console.log(adminId);

    try {
      const response = await apiGET(`/services/get-all-services-vet/${adminId}`);

      console.log(response);

      if (response?.status === 200) {
        setServices(response.data.data);
      } else {
        console.log('Something went wrong');
      }
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    if (user?.hospitalId) {
      getClinicDetailsById(user.hospitalId);
    }
  }, [user?.hospitalId]);

  useEffect(() => {
    if (clinicDetails?.createdBy) {
      getAllServices();
    }
  }, [clinicDetails]);

  return (
    <div className="bg-white p-[30px] pb-[90px]">
      <ProfileBannerViewOnly clinicDetails={clinicDetails} />
      <div className="px-4">
        <UpdateProfileViewOnly />
        <AboutClinicViewOnly clinicDetails={clinicDetails} />
        <VetAddressViewOnly clinicDetails={clinicDetails} />
        <ClinicServiceViewOnly
          services={services}
        />
        <Separator />
        <div className='my-6'>
          <p>News</p>
          <span className='text-[#838383] text-xs'>
            {clinicDetails?.news?.news || "No news available at the moment."}
          </span>

          {/* Responsive Image Preview Grid */}
          {clinicDetails?.news?.newsImages.length > 0 && (
            <div className="grid grid-cols-1 xs:grid-cols-2 mt-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 sm:gap-4">
              {clinicDetails?.news?.newsImages.map((image) => (
                <div key={image.id} className="relative group">
                  <div className="aspect-square rounded-lg overflow-hidden border-2 border-gray-200 hover:border-gray-300 transition-colors">
                    <img
                      src={image.preview}
                      alt={image.name}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-200"
                    />
                  </div>

                  {/* Responsive filename display */}
                  <div className="mt-2 px-1">
                    <p className="text-xs sm:text-sm text-gray-500 truncate" title={image.name}>
                      {image.name}
                    </p>
                    {image.compressedSize && (
                      <p className="text-xs text-green-600 font-medium">
                        {Math.round(image.compressedSize / 1024)}KB
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}

        </div>
      </div>
    </div>
  )
}


export default ClinicalProfileViewOnly;