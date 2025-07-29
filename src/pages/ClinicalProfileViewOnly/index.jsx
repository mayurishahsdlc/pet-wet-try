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
    <div className="bg-white p-4 sm:p-6 md:p-[30px] pb-16 sm:pb-20 md:pb-[90px] min-h-screen">
      <ProfileBannerViewOnly clinicDetails={clinicDetails} />

      <div className="px-2 sm:px-4 space-y-6 sm:space-y-8">
        <UpdateProfileViewOnly />
        <AboutClinicViewOnly clinicDetails={clinicDetails} />
        <VetAddressViewOnly clinicDetails={clinicDetails} />
        <ClinicServiceViewOnly services={services} />

        <Separator />

        {/* News Section */}
        <div className='space-y-3 sm:space-y-4'>
          <div>
            <h3 className='text-base sm:text-lg font-medium mb-2'>News</h3>
            <p className='text-[#838383] text-xs sm:text-sm leading-relaxed'>
              {clinicDetails?.news?.news || "No news available at the moment."}
            </p>
          </div>

          {/* Responsive Image Preview Grid */}
          {clinicDetails?.news?.newsImages?.length > 0 && (
            <div className="mt-4 sm:mt-6">
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-2 sm:gap-3 md:gap-4">
                {clinicDetails.news.newsImages.map((image) => (
                  <div key={image.id} className="relative group">
                    {/* Image Container */}
                    <div className="aspect-square rounded-md sm:rounded-lg overflow-hidden border border-gray-200 hover:border-gray-300 transition-all duration-200 shadow-sm hover:shadow-md">
                      <img
                        src={image.preview}
                        alt={image.name}
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-300 cursor-pointer"
                        loading="lazy"
                      />

                      {/* Overlay for better mobile interaction */}
                      <div className="absolute inset-0 bg-black bg-opacity-0 hover:bg-opacity-10 transition-opacity duration-200 sm:hidden" />
                    </div>

                    {/* Image Info */}
                    <div className="mt-1 sm:mt-2 px-1">
                      <p
                        className="text-xs sm:text-sm text-gray-600 truncate font-medium"
                        title={image.name}
                      >
                        {/* {image.name} */}
                      </p>
                      {image.compressedSize && (
                        <p className="text-xs text-green-600 font-medium mt-0.5">
                          {Math.round(image.compressedSize / 1024)}KB
                        </p>
                      )}
                    </div>

                    {/* Mobile tap indicator */}
                    <div className="absolute top-1 right-1 sm:hidden">
                      <div className="w-6 h-6 bg-black bg-opacity-20 rounded-full flex items-center justify-center">
                        <div className="w-2 h-2 bg-white rounded-full opacity-70" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Show count on mobile if many images */}
              {clinicDetails.news.newsImages.length > 4 && (
                <div className="mt-3 sm:mt-4 text-center sm:hidden">
                  <p className="text-xs text-gray-500">
                    {clinicDetails.news.newsImages.length} images total
                  </p>
                </div>
              )}
            </div>
          )}

          {/* Empty state for no images */}
          {(!clinicDetails?.news?.newsImages || clinicDetails.news.newsImages.length === 0) && (
            <div className="mt-4 p-6 sm:p-8 border-2 border-dashed border-gray-200 rounded-lg text-center">
              <div className="text-gray-400 mb-2">
                <svg className="mx-auto h-8 w-8 sm:h-12 sm:w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <p className="text-xs sm:text-sm text-gray-500">No news images available</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}


export default ClinicalProfileViewOnly;