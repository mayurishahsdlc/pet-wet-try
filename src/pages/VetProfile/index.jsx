import { useParams } from 'react-router-dom';
import ProfileBanner from '../../components/ProfileBanner/index.jsx';
import { useEffect, useRef, useState } from 'react';
import { apiGET, apiPOST } from '../../utils/apiHelper.js';
import dayjs from 'dayjs';
import moment from 'moment';
import { FiCamera, FiUpload } from 'react-icons/fi';

const VetProfile = () => {
  const { id } = useParams();
  const [vetDetails, setVetDetails] = useState(null);
  const [backgroundImage, setBackgroundImage] = useState(null);
  const [backgroundImageLoading, setBackgroundImageLoading] = useState(false);
  const [profileImage, setProfileImage] = useState(null);
  const profileInputRef = useRef(null);
  const [showModal, setShowModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editForm, setEditForm] = useState({});

  const getVetById = async (id) => {
    try {
      const response = await apiGET(`/vet/get-vet-by-id/${id}`);
      if (response.status === 200) {
        const data = response.data.data;

        setProfileImage(data.profilePic || null);
        setBackgroundImage(data.backgroundImage || null);

        const vetData = {
          profilePic: data.profilePic || null,
          fullname: data.fullname || '',
          email: data.email || '',
          role: data.role || 'vet',
          contactNumber: data.contactNumber || '',
          address: data.address || '',
          specialization: data.specialization || '',
          workingDaysHours: {
            days: data.workingDaysHours?.days || [],
            hours: {
              start: dayjs(data.workingDaysHours?.hours?.start || new Date()),
              end: dayjs(data.workingDaysHours?.hours?.end || new Date()),
            },
          },
          calenderResource: data.calenderResource || false,
          contractBase: data.contractBase || '',
          individualVetService: data.individualVetService || '',
          healthInsurance: data.healthInsurance || '',
          birthDate: data.birthDate || '',
          licensureDetails: data.licensureDetails || '',
          divisions: data.divisions || '',
          language: data.language || '',
          certificationDocument: data.certificationDocument || null,
          documents: data.documents || [],
          notes: data.notes || '',
        };

        setVetDetails(vetData);
        setEditForm(vetData);
      }
    } catch (error) {
      console.error('Error fetching file details:', error.message);
    }
  };

  useEffect(() => {
    if (id) getVetById(id);
  }, [id]);

  const handleBackgroundImageChange = (e) => {
    setBackgroundImageLoading(true);
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setBackgroundImage(reader.result);
        setBackgroundImageLoading(false);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleProfileImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = async () => {
        const base64Image = reader.result;
        setProfileImage(base64Image);

        try {
          const response = await apiPOST('/user/update-user-profile', {
            profilePic: base64Image,
          });

          if (response.status === 200) {
            console.log('Profile picture updated successfully');
          } else {
            console.error('Failed to update profile picture:', response.message);
          }
        } catch (error) {
          console.error('Error while uploading profile picture:', error.message);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  if (!vetDetails) {
    return (
      <div className="text-center py-20 text-gray-500">Loading profile...</div>
    );
  }

  return (
    <div className="bg-white">
      {/* Background Banner */}
      <div
        className="relative w-full h-48 bg-gray-200 mt-2"
        style={
          backgroundImage
            ? {
                backgroundImage: `url(${backgroundImage})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
              }
            : {}
        }
      >
        <label className="absolute top-4 right-4 cursor-pointer bg-white rounded-full p-2 shadow-md hover:bg-gray-100 transition-colors">
          <input
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleBackgroundImageChange}
          />
          {backgroundImageLoading ? (
            <div className="animate-spin h-6 w-6 border-2 border-blue-500 border-t-transparent rounded-full"></div>
          ) : (
            <FiUpload size={20} />
          )}
        </label>
      </div>

      {/* Profile Image */}
      <div className="relative mx-10 -mt-16 mb-2">
        <div
          onClick={() => profileImage && setShowModal(true)}
          className="relative w-32 h-32 rounded-full bg-gray-200 border-4 border-white overflow-hidden cursor-pointer"
        >
          {profileImage ? (
            <img
              src={profileImage}
              alt="Profile"
              className="w-full h-full object-cover rounded-full"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-gray-400">
              <FiCamera size={20} />
            </div>
          )}
          <div
            className="absolute bottom-1 right-5 bg-white rounded-full p-1 shadow-md hover:bg-gray-100 transition-colors"
            onClick={(e) => {
              e.stopPropagation();
              profileInputRef.current.click();
            }}
          >
            <FiUpload size={16} />
            <input
              type="file"
              accept="image/*"
              ref={profileInputRef}
              onChange={handleProfileImageChange}
              className="hidden"
            />
          </div>
        </div>
      </div>

      {showModal && profileImage && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
          onClick={() => setShowModal(false)}
        >
          <div
            className="w-[300px] h-[300px] rounded-full overflow-hidden shadow-2xl border-4 border-white"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={profileImage}
              alt="Enlarged Profile"
              className="w-full h-full object-cover rounded-full"
            />
          </div>
        </div>
      )}

      {/* Profile Banner Title */}
      {/* <ProfileBanner name={vetDetails?.fullname} /> */}

      <div className="px-[28px]">
        <div className="grid grid-cols-12 gap-6">
          <div className="col-span-7">
            <div className="space-y-2 text-gray-700">
              {[
                { label: 'Email Address:', value: vetDetails?.email },
                { label: 'Contact Number:', value: vetDetails?.contactNumber },
                { label: 'Address:', value: vetDetails?.address },
                {
                  label: 'Licence Number:',
                  value: vetDetails?.licensureDetails,
                },
                { label: 'Specialization:', value: vetDetails?.specialization },
                { label: 'Contract Base:', value: vetDetails?.contractBase },
                {
                  label: 'Birthday:',
                  value: moment(vetDetails?.birthDate).format('MM/DD/YYYY'),
                },
                {
                  label: 'Birthday:',
                  value: moment(vetDetails?.birthDate).format('MM/DD/YYYY'),
                },
                { label: 'Language:', value: vetDetails?.language },
                { label: 'Health Insurance:', value: vetDetails?.healthInsurance },
                {
                  label: 'Working Days:',
                  value: vetDetails?.workingDaysHours?.days?.join(', ') || 'Not set',
                },
                {
                  label: 'Working Hours:',
                  value: `${vetDetails?.workingDaysHours?.hours?.start.format('HH:mm')} - ${vetDetails?.workingDaysHours?.hours?.end.format('HH:mm')}`,
                },
                {
                  label: 'Calendar Resource:',
                  value: vetDetails?.calenderResource ? 'Yes' : 'No',
                },
                { label: 'Division:', value: vetDetails?.divisions },
                { label: 'Note:', value: vetDetails?.notes },
              ].map((item, index) => (
                <div key={index} className="flex items-center py-2 space-x-2">
                  <p className="text-texttertiary font-semibold">{item.label}</p>
                  <p>{item.value}</p>
                </div>
              ))}
            </div>
            <div className="mt-4">
              <button
                onClick={() => setShowEditModal(true)}
                className="bg-secondary text-white px-4 py-2 rounded hover:bg-secondary2 transition"
              >
                Edit Info
              </button>
            </div>
          </div>

          {/* Certifications */}
          <div className="col-span-5 mt-[-40px]">
            <h2 className="text-texttertiary text-xl mb-4">
              Certification and Documents :
            </h2>
            {vetDetails?.documents?.length > 0 ? (
              <div className="grid grid-cols-2 gap-4">
                {vetDetails.documents.map((doc, index) => (
                  <a
                    href={doc}
                    key={index}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block border rounded shadow-sm hover:shadow-lg transition"
                  >
                    <img src={doc} alt={`Document ${index + 1}`} className="w-full object-cover h-32" />
                  </a>
                ))}
              </div>
            ) : (
              <p className="text-gray-500">No documents uploaded.</p>
            )}
          </div>
        </div>
      </div>

      {/* Optional Edit Modal (UI only stub) */}
      {showEditModal && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
          onClick={() => setShowEditModal(false)}
        >
          <div
            className="bg-white p-6 rounded shadow-md w-[500px]"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="text-xl font-bold mb-4">Edit Vet Info (Stub)</h2>
            {/* Stub form input */}
            <input
              type="text"
              value={editForm.fullname}
              onChange={(e) => setEditForm({ ...editForm, fullname: e.target.value })}
              className="w-full border p-2 rounded mb-4"
              placeholder="Full Name"
            />
            <div className="flex justify-end space-x-2">
              <button
                className="bg-gray-300 px-4 py-2 rounded"
                onClick={() => setShowEditModal(false)}
              >
                Cancel
              </button>
              <button
                className="bg-blue-600 text-white px-4 py-2 rounded"
                onClick={() => {
                  console.log('Submit edited form', editForm);
                  setShowEditModal(false);
                }}
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default VetProfile;
