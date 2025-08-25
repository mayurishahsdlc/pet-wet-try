import ProfileBanner from '../../components/ProfileBanner/index.jsx';
import AboutClinic from '../../components/AboutClinic/index.jsx';
import ClinicService from '../../components/ClinicService/index.jsx';
import VetAddress from '../../components/VetAddress/index.jsx';
import Separator from '../../components/Seperator/index.jsx';
import UpdateProfile from '../../components/ClinicalProfile/index.jsx';
import { useEffect, useRef, useState } from 'react';
import { apiGET, apiPUT } from '../../utils/apiHelper.js';
import { toast } from 'react-toastify';
import { FiUpload, FiX, FiImage } from 'react-icons/fi';
import { FaTrash } from 'react-icons/fa';
import GenerateQR from '../../components/GenerateQR/index.jsx';
import { uploadAssetToAWSWeb } from '../../utils/uploadAssetToAWSWeb.js';
import ClinicServiceSpecialist from '../../components/ClinicServiceSpecialist/index.jsx';

const ClinicalProfile = () => {
  const [hospitalDetails, setHospitalDetails] = useState(null);
  console.log(hospitalDetails);

  const [services, setServices] = useState(null);
  const [servicesSpecialist, setServicesSpecialist] = useState(null);
  const [selectedServiceIds, setSelectedServiceIds] = useState([]);
  const [hospitalName, setHospitalName] = useState('');
  const [openScanModal, setOpenScanModal] = useState(false);
  const [isNewServiceAdded, setIsNewServiceAdded] = useState(false);
  const [aboutClinic, setAboutClinic] = useState('');
  const [news, setNews] = useState('');
  const [newsImages, setNewsImages] = useState([]);
  const [vetLocation, setVetLocation] = useState({
    streetNumber: '',
    street: '',
    zipcode: '',
    city: '',
    lat: '',
    lng: '',
  });

  // New contact information state variables
  const [landline, setLandline] = useState('');
  const [mobile, setMobile] = useState('');
  const [fax, setFax] = useState('');
  const [email, setEmail] = useState('');
  const [website, setWebsite] = useState('');

  const [editMode, setEditMode] = useState(false);
  const [initialHospitalDetails, setInitialHospitalDetails] = useState(null);
  const [profileImage, setProfileImage] = useState("");
  const [backgroundImage, setBackgroundImage] = useState("");
  const [loading, setLoading] = useState(false);
  const newsFileInputRef = useRef(null);

  const handlePhotoUpload = async (file) => {
    try {
      const url = await uploadAssetToAWSWeb(file, 'photo');
      console.log("url::: response", url);
      return url;
    } catch (error) {
      console.error('Error in handlePhotoUpload:', error);
      throw error;
    }
  };

  useEffect(() => {
    if (hospitalDetails) {
      setHospitalName(hospitalDetails?.hospitalName || '');
      setAboutClinic(hospitalDetails?.about || '');
      setNews(hospitalDetails?.news?.news || '');
      setNewsImages(hospitalDetails?.news?.newsImages || []);
      setVetLocation({
        streetNumber: hospitalDetails?.location?.streetNumber || '',
        street: hospitalDetails?.location?.street || '',
        zipcode: hospitalDetails?.location?.zipcode || '',
        city: hospitalDetails?.location?.city || '',
        lat: hospitalDetails?.location?.lat || '',
        lng: hospitalDetails?.location?.lng || '',
      });
      setSelectedServiceIds(hospitalDetails?.services || []);
      setInitialHospitalDetails(hospitalDetails);
      setProfileImage(hospitalDetails?.profileImage);
      setBackgroundImage(hospitalDetails?.coverImage);

      // Set contact information fields
      setLandline(hospitalDetails?.contact?.landline || '');
      setMobile(hospitalDetails?.contact?.mobile || '');
      setFax(hospitalDetails?.contact?.fax || '');
      setEmail(hospitalDetails?.contact?.email || '');
      setWebsite(hospitalDetails?.contact?.website || '');
    }
  }, [hospitalDetails]);

  const getAllServices = async () => {
    const hospitalId = hospitalDetails?._id;
    if (hospitalId) {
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
    }
  };

  const getAllServicesSpecialist = async () => {
    const hospitalId = hospitalDetails?._id;
    if (hospitalId) {
      try {
        const response = await apiGET(`/services/get-all-service-specialist/${hospitalId}`);
        if (response.status === 200) {
          setServicesSpecialist(response.data.data);
        } else {
          console.log('Something went wrong');
        }
      } catch (error) {
        console.error(error);
      }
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
    getHospitalProfile();
  }, []);

  useEffect(() => {
    getAllServices();
  }, [isNewServiceAdded, hospitalDetails]);

  useEffect(() => {
    getAllServicesSpecialist();
  }, [ hospitalDetails]);

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);

    if (files.length === 0) return;

    const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif'];
    const invalidFiles = files.filter(file => !validTypes.includes(file.type));

    if (invalidFiles.length > 0) {
      toast.error('Please upload only image files (JPEG, PNG, GIF)');
      return;
    }

    const oversizedFiles = files.filter(file => file.size > 5 * 1024 * 1024);

    if (oversizedFiles.length > 0) {
      toast.error('Please upload images smaller than 5MB');
      return;
    }

    files.forEach(file => {
      const reader = new FileReader();
      reader.onload = (event) => {
        const newImage = {
          id: Date.now() + Math.random(),
          file: file,
          preview: event.target.result,
          name: file.name
        };
        setNewsImages(prev => [...prev, newImage]);
      };
      reader.readAsDataURL(file);
    });
  };

  const removeImage = (imageId) => {
    setNewsImages(prev => prev.filter(img => img.id !== imageId));
  };

  const updateHospitalDetails = async () => {
    try {
      if (!hasChanges()) {
        toast.warn('No changes detected!');
        return;
      }
      if (!aboutClinic) return toast.warn('Please enter about hospital');

      const hospitalId = hospitalDetails?._id;

      const formData = new FormData();

      newsImages.forEach((image, index) => {
        if (image.file) {
          formData.append(`newsImages`, image.file);
        }
      });

      const newsObject = {
        news,
        newsImages
      }
      console.log("newsObject", newsObject);

      const response = await apiPUT(
        `/hospital/update-hospital/${hospitalId}`,
        {
          coverImage: backgroundImage,
          profileImage,
          about: aboutClinic,
          hospitalName,
          location: {
            streetNumber: vetLocation.streetNumber,
            street: vetLocation.street,
            zipcode: vetLocation.zipcode,
            city: vetLocation.city,
            lat: vetLocation.lat,
            lng: vetLocation.lng,
          },
          services: selectedServiceIds,
          news: newsObject,
          contact: {
            landline,
            mobile,
            fax,
            email,
            website,
          },
        },
      );

      if (response.status === 200) {
        toast.success('Hospital details updated successfully');
        getHospitalProfile();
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
    setHospitalName(initialHospitalDetails?.hospitalName || '');
    setAboutClinic(initialHospitalDetails?.about || '');
    setNews(initialHospitalDetails?.news?.news || '');
    setNewsImages(initialHospitalDetails?.news?.newsImages || []);
    setVetLocation({
      streetNumber: initialHospitalDetails?.location?.streetNumber || '',
      street: initialHospitalDetails?.location?.street || '',
      zipcode: initialHospitalDetails?.location?.zipcode || '',
      city: initialHospitalDetails?.location?.city || '',
      lat: initialHospitalDetails?.location?.lat || '',
      lng: initialHospitalDetails?.location?.lng || '',
    });
    setSelectedServiceIds(initialHospitalDetails?.services || []);

    setLandline(initialHospitalDetails?.contact?.landline || '');
    setMobile(initialHospitalDetails?.contact?.mobile || '');
    setFax(initialHospitalDetails?.contact?.fax || '');
    setEmail(initialHospitalDetails?.contact?.email || '');
    setWebsite(initialHospitalDetails?.contact?.website || '');

    setEditMode(false);
  };

  const hasChanges = () => {
    return (
      hospitalName !== initialHospitalDetails?.hospitalName ||
      aboutClinic !== initialHospitalDetails?.about ||
      news !== initialHospitalDetails?.news?.news ||
      newsImages !== initialHospitalDetails?.news?.newsImages ||
      profileImage !== initialHospitalDetails?.profileImage ||
      backgroundImage !== initialHospitalDetails?.coverImage ||
      vetLocation.streetNumber !== initialHospitalDetails?.location?.streetNumber ||
      vetLocation.street !== initialHospitalDetails?.location?.street ||
      vetLocation.zipcode !== initialHospitalDetails?.location?.zipcode ||
      vetLocation.city !== initialHospitalDetails?.location?.city ||
      vetLocation.lat !== initialHospitalDetails?.location?.lat ||
      vetLocation.lng !== initialHospitalDetails?.location?.lng ||
      landline !== initialHospitalDetails?.contact?.landline ||
      mobile !== initialHospitalDetails?.contact?.mobile ||
      fax !== initialHospitalDetails?.contact?.fax ||
      email !== initialHospitalDetails?.contact?.email ||
      website !== initialHospitalDetails?.contact?.website ||
      !selectedServiceIds.every(
        (service, index) => service === initialHospitalDetails?.services[index],
      )
    );
  };

  return (
    <div className="bg-white p-4 sm:p-[30px] pb-16 sm:pb-[90px]">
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
        <div className="mb-3 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 sm:gap-0">
          <div>
            <h2 className="text-lg font-medium">Clinic Profile</h2>
            <p className="text-[#838383] text-sm mt-1 font-normal">
              Update your clinic photo and profile
            </p>
          </div>

          <div className='flex flex-col sm:flex-row gap-2'>
            <div>
              {!editMode ? (
                <button
                  onClick={() => setEditMode(true)}
                  className="w-full sm:w-auto px-5 py-2 bg-secondary rounded-xl text-white text-xs font-medium"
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

            <div
              onClick={() => setOpenScanModal(true)}
              className="px-5 py-2 bg-secondary rounded-xl text-white text-xs font-medium text-center cursor-pointer">
              Generate QR Code
            </div>
          </div>
        </div>

        <Separator />

        <GenerateQR openScanModal={openScanModal} setOpenScanModal={setOpenScanModal} />

        <div className="space-y-6 sm:space-y-8">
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

          <div className="my-6 sm:my-8">
            <p className="font-medium text-base sm:text-lg mb-3 sm:mb-4 text-gray-900">
              Contact Information
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Street
                </label>
                <input
                  type="text"
                  className={`w-full border-2 rounded-xl p-3 outline-none text-sm sm:text-base transition-colors ${!editMode
                    ? 'bg-gray-50 hover:bg-gray-100 cursor-not-allowed border-gray-200'
                    : 'hover:border-secondary2 focus:border-secondary2 border-gray-300'
                    }`}
                  value={vetLocation.street}
                  onChange={(e) => setVetLocation(prev => ({ ...prev, street: e.target.value }))}
                  disabled={!editMode}
                  placeholder="Enter street address"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  City
                </label>
                <input
                  type="text"
                  className={`w-full border-2 rounded-xl p-3 outline-none text-sm sm:text-base transition-colors ${!editMode
                    ? 'bg-gray-50 hover:bg-gray-100 cursor-not-allowed border-gray-200'
                    : 'hover:border-secondary2 focus:border-secondary2 border-gray-300'
                    }`}
                  value={vetLocation.city}
                  onChange={(e) => setVetLocation(prev => ({ ...prev, city: e.target.value }))}
                  disabled={!editMode}
                  placeholder="Enter city"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Zip Code
                </label>
                <input
                  type="text"
                  className={`w-full border-2 rounded-xl p-3 outline-none text-sm sm:text-base transition-colors ${!editMode
                    ? 'bg-gray-50 hover:bg-gray-100 cursor-not-allowed border-gray-200'
                    : 'hover:border-secondary2 focus:border-secondary2 border-gray-300'
                    }`}
                  value={vetLocation.zipcode}
                  onChange={(e) => setVetLocation(prev => ({ ...prev, zipcode: e.target.value }))}
                  disabled={!editMode}
                  placeholder="Enter zip code"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Landline Phone Number
                </label>
                <input
                  type="tel"
                  className={`w-full border-2 rounded-xl p-3 outline-none text-sm sm:text-base transition-colors ${!editMode
                    ? 'bg-gray-50 hover:bg-gray-100 cursor-not-allowed border-gray-200'
                    : 'hover:border-secondary2 focus:border-secondary2 border-gray-300'
                    }`}
                  value={landline}
                  onChange={(e) => setLandline(e.target.value)}
                  disabled={!editMode}
                  placeholder="Enter landline number"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Mobile Phone Number (Emergency)
                </label>
                <input
                  type="tel"
                  className={`w-full border-2 rounded-xl p-3 outline-none text-sm sm:text-base transition-colors ${!editMode
                    ? 'bg-gray-50 hover:bg-gray-100 cursor-not-allowed border-gray-200'
                    : 'hover:border-secondary2 focus:border-secondary2 border-gray-300'
                    }`}
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value)}
                  disabled={!editMode}
                  placeholder="Enter mobile number"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Fax Number
                </label>
                <input
                  type="tel"
                  className={`w-full border-2 rounded-xl p-3 outline-none text-sm sm:text-base transition-colors ${!editMode
                    ? 'bg-gray-50 hover:bg-gray-100 cursor-not-allowed border-gray-200'
                    : 'hover:border-secondary2 focus:border-secondary2 border-gray-300'
                    }`}
                  value={fax}
                  onChange={(e) => setFax(e.target.value)}
                  disabled={!editMode}
                  placeholder="Enter fax number"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Clinic Email Address
                </label>
                <input
                  type="email"
                  className={`w-full border-2 rounded-xl p-3 outline-none text-sm sm:text-base transition-colors ${!editMode
                    ? 'bg-gray-50 hover:bg-gray-100 cursor-not-allowed border-gray-200'
                    : 'hover:border-secondary2 focus:border-secondary2 border-gray-300'
                    }`}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={!editMode}
                  placeholder="Enter email address"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Website (if available)
                </label>
                <input
                  type="url"
                  className={`w-full border-2 rounded-xl p-3 outline-none text-sm sm:text-base transition-colors ${!editMode
                    ? 'bg-gray-50 hover:bg-gray-100 cursor-not-allowed border-gray-200'
                    : 'hover:border-secondary2 focus:border-secondary2 border-gray-300'
                    }`}
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                  disabled={!editMode}
                  placeholder="Enter website URL"
                />
              </div>
            </div>
          </div>


          <ClinicService
            services={services}
            selectedServiceIds={selectedServiceIds}
            setSelectedServiceIds={setSelectedServiceIds}
            editMode={editMode}
            setIsNewServiceAdded={setIsNewServiceAdded}
          />
          <ClinicServiceSpecialist
            servicesSpecialist={servicesSpecialist}
            selectedServiceIds={selectedServiceIds}
            setSelectedServiceIds={setSelectedServiceIds}
            editMode={editMode}
            setIsNewServiceAdded={setIsNewServiceAdded}
          />
        </div>

        <Separator />

        {/* News Section with Responsive Image Upload */}
        <div className="my-6 sm:my-8">
          <p className="font-medium text-base sm:text-lg mb-3 sm:mb-4 text-gray-900">
            News
          </p>

          <div className="space-y-4 sm:space-y-6">
            {/* Text Area with Responsive Height */}
            <div className="relative">
              <textarea
                className={`w-full border-2 rounded-xl p-3 sm:p-4 outline-none resize-none min-h-[120px] sm:min-h-[140px] text-sm sm:text-base
                  ${!editMode
                    ? 'bg-gray-50 hover:bg-gray-100 cursor-not-allowed'
                    : 'hover:border-secondary2 focus:border-secondary2 border-gray-300'
                  } transition-colors`}
                value={news}
                onChange={(e) => setNews(e.target.value)}
                placeholder="Enter news here..."
                disabled={!editMode}
              />

              {/* Responsive Image Upload Icon */}
              <div className="absolute top-3 sm:top-4 right-3 sm:right-4">
                <input
                  type="file"
                  multiple
                  accept="image/*"
                  name="photo"
                  ref={newsFileInputRef}
                  onChange={async (e) => {
                    const files = Array.from(e.target.files);

                    if (files.length === 0) return;

                    // Validate file types
                    const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif'];
                    const invalidFiles = files.filter(file => !validTypes.includes(file.type));

                    if (invalidFiles.length > 0) {
                      toast.error('Please upload only image files (JPEG, PNG, GIF)');
                      return;
                    }

                    // Check file sizes (limit to 5MB per file)
                    const oversizedFiles = files.filter(file => file.size > 5 * 1024 * 1024);

                    if (oversizedFiles.length > 0) {
                      toast.error('Please upload images smaller than 5MB');
                      return;
                    }

                    setLoading(true);

                    try {
                      for (const file of files) {
                        console.log('Uploading file:', file.name); 

                        const url = await handlePhotoUpload(file);
                        console.log('Upload successful, URL:', url); 
                        const newImage = {
                          id: Date.now() + Math.random(),
                          file: file,
                          preview: url,
                          name: file.name
                        };
                        setNewsImages(prev => [...prev, newImage]);
                      }
                    } catch (error) {
                      console.error('Upload error:', error); 
                      toast.error(`Failed to upload images: ${error.message}`);
                    } finally {
                      setLoading(false);
                    }
                  }}
                  className="hidden"
                  id="news-image-upload"
                  disabled={!editMode}
                />
                <label
                  htmlFor="news-image-upload"
                  className={`cursor-pointer p-2 rounded-lg hover:bg-gray-100 transition-colors flex items-center justify-center
    ${!editMode ? 'cursor-not-allowed opacity-50' : ''}`}
                  title="Upload images"
                >
                  {loading ? (
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-secondary2"></div>
                  ) : (
                    <FiImage className="text-lg sm:text-xl text-gray-400 hover:text-secondary2 transition-colors" />
                  )}
                </label>
              </div>
            </div>

            {/* Responsive Image Preview Grid */}
            {newsImages.length > 0 && (
              <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 sm:gap-4">
                {newsImages.map((image) => (
                  <div key={image.id} className="relative group">
                    <div className="aspect-square rounded-lg overflow-hidden border-2 border-gray-200 hover:border-gray-300 transition-colors">
                      <img
                        src={image.preview}
                        alt={image.name}
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-200"
                      />
                    </div>

                    {editMode && (
                      <button
                        onClick={() => removeImage(image.id)}
                        className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full p-1 sm:p-1.5 opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-600 z-10"
                        title="Remove image"
                      >
                        <FaTrash className="text-xs sm:text-sm" />
                      </button>
                    )}

                    {/* Responsive filename display */}
                    <div className="mt-2 px-1">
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

            {/* Upload instruction text - responsive */}
            {newsImages.length === 0 && editMode && (
              <div className="text-center sm:text-right">
                <p className="text-gray-400 text-sm sm:text-base">
                  Click the image icon above to upload multiple images
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ClinicalProfile;
