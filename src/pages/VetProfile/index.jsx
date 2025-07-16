import { useParams } from 'react-router-dom';
import ProfileBanner from '../../components/ProfileBanner/index.jsx';
import { useEffect, useRef, useState } from 'react';
import { apiGET, apiPOST } from '../../utils/apiHelper.js';
import dayjs from 'dayjs';
import moment from 'moment';
import { FiCamera, FiLock, FiUpload } from 'react-icons/fi';
import { useSelector } from 'react-redux';
import PasswordModal from '../../components/Modals/PasswordModal.jsx';
import PasswordModalVet from '../../components/Modals/PasswordModalVet.jsx';
import { uploadAssetToAWSWeb } from '../../utils/uploadAssetToAWSWeb';

const VetProfile = () => {
  const { id } = useParams();

  const user = useSelector((state) => state.auth?.user || {});

  const vetId = id || user?._id;
  const [vetDetails, setVetDetails] = useState(null);

  console.log(vetDetails);

  const [backgroundImage, setBackgroundImage] = useState(null);
  const [backgroundImageLoading, setBackgroundImageLoading] = useState(false);
  const [profileImage, setProfileImage] = useState(null);

  console.log(profileImage);
  console.log(backgroundImage);

  const profileInputRef = useRef(null);
  const [showModal, setShowModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showPasswordModal, setShowPasswordModal] = useState(false); // Add password modal state
  const [editForm, setEditForm] = useState({});

  const getVetById = async (vetId) => {
    try {
      const response = await apiGET(`/vet/get-vet-by-id/${vetId}`);
      if (response.status === 200) {
        const data = response.data.data;

        setProfileImage(data.profilePic || null);
        setBackgroundImage(data.coverPic || null);

        const vetData = {
          profilePic: data.profilePic || null,
          coverPic: data.coverPic || null,
          title: data.title || '',
          surName: data.surName || '',
          firstName: data.firstName || '',
          email: data.email || '',
          gender: data.gender || '',
          role: data.role || 'vet',
          contactNumber: data.contactNumber || '',
          address: data.address || '',
          specialization: data.specialization || '',
          indivisualVetServices: data.indivisualVetServices || '',
          workingDaysHours: {
            days: data.workingDaysHours?.days || [],
            hours: {
              start: dayjs(data.workingDaysHours?.hours?.start || new Date()),
              end: dayjs(data.workingDaysHours?.hours?.end || new Date()),
            },
          },
          calenderResource: data.calenderResource || false,
          contractBase: data.contractBase || '',
          contractStartDate: data.contractStartDate || '',
          contractEndDate: data.contractEndDate || '',
          individualVetService: data.individualVetService || '',
          healthInsurance: data.healthInsurance || '',
          taxNumber: data.taxNumber || '',
          socialSecurityNumber: data.socialSecurityNumber || '',
          bankDetails: data.bankDetails || '',
          assignedPracticeLocation: data.assignedPracticeLocation || '',
          birthDate: data.birthDate || '',
          licensureDetails: data.licensureDetails || '',
          divisions: data.divisions || '',
          endOfTrailPeriod: data.endOfTrailPeriod || '',
          pensionScheme: data.pensionScheme || '',
          vacationEntitlement: data.vacationEntitlement || '',
          salary: data.salary || '',
          workingHoursPerWeek: data.workingHoursPerWeek || '',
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
    if (vetId) getVetById(vetId);
  }, [vetId]);

  const handleBackgroundImageChange = async (e) => {
    setBackgroundImageLoading(true);
    const file = e.target.files[0];
    if (file) {
      try {
        const url = await uploadAssetToAWSWeb(file, "background");
        setBackgroundImage(url);
        setBackgroundImageLoading(false);

        await apiPOST('/vet/update-vet-profile', {
          coverPic: url,
        });

      } catch (err) {
        console.error("Upload error:", err);
        setBackgroundImageLoading(false);
      }
    }
  };


  // const handleBackgroundImageChange = (e) => {
  //   setBackgroundImageLoading(true);
  //   const file = e.target.files[0];
  //   if (file) {
  //     const reader = new FileReader();
  //     reader.onloadend = () => {
  //       setBackgroundImage(reader.result);
  //       setBackgroundImageLoading(false);
  //     };
  //     reader.readAsDataURL(file);
  //   }
  // };

  const handleProfileImageChange = async (e) => {
    const file = e.target.files[0];
    if (file) {
      try {
        const url = await uploadAssetToAWSWeb(file, "photo");
        setProfileImage(url);

        const response = await apiPOST('/vet/update-vet-profile', {
          profilePic: url,
        });

        if (response.status === 200) {
          console.log('Profile picture updated successfully');
        } else {
          console.error('Failed to update profile picture:', response.message);
        }
      } catch (error) {
        console.error('Error while uploading profile picture:', error.message);
      }
    }
  };


  // const handleProfileImageChange = (e) => {
  //   const file = e.target.files[0];
  //   if (file) {
  //     const reader = new FileReader();
  //     reader.onloadend = async () => {
  //       const base64Image = reader.result;
  //       setProfileImage(base64Image);

  //       try {
  //         const response = await apiPOST('/user/update-user-profile', {
  //           profilePic: base64Image,
  //         });

  //         if (response.status === 200) {
  //           console.log('Profile picture updated successfully');
  //         } else {
  //           console.error('Failed to update profile picture:', response.message);
  //         }
  //       } catch (error) {
  //         console.error('Error while uploading profile picture:', error.message);
  //       }
  //     };
  //     reader.readAsDataURL(file);
  //   }
  // };

  if (!vetDetails) {
    return (
      <div className="text-center py-20 text-gray-500">Loading profile...</div>
    );
  }

  return (
    <div className="bg-white">
      {/* Background Banner */}
      <div
        className="relative w-full h-48 bg-gray-200"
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
        {(user?.role === "vet" || user?.role === "nurse") &&
          <label className="absolute bottom-4 right-4 cursor-pointer bg-white rounded-full p-2 shadow-md hover:bg-gray-100 transition-colors">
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
          </label>}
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
          {(user?.role === "vet" || user?.role === "nurse") &&
            <div
              className="absolute bottom-5 right-5 bg-white rounded-full p-1 shadow-md hover:bg-gray-100 transition-colors"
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
            </div>}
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
            <div className="space-y-2 text-gray-700 mb-20">
              {[
                { label: 'Title:', value: vetDetails?.title },
                { label: 'Full Name:', value: (vetDetails?.surName + " " + vetDetails?.firstName) },
                { label: 'Email Address:', value: vetDetails?.email },
                { label: 'Contact Number:', value: vetDetails?.contactNumber },
                { label: 'Gender:', value: vetDetails?.gender },
                { label: 'Address:', value: vetDetails?.address },
                {
                  label: 'Licence Number:',
                  value: vetDetails?.licensureDetails,
                },
                { label: 'Individual Vet Services:', value: vetDetails?.indivisualVetServices },
                { label: 'Specialization:', value: vetDetails?.specialization },
                { label: 'Contract Base:', value: vetDetails?.contractBase },
                {
                  label: 'Contract Start Date:',
                  value: vetDetails?.contractStartDate ? new Date(vetDetails.contractStartDate).toLocaleDateString() : 'N/A',
                },
                { label: 'Contract End Date:', value: vetDetails?.contractEndDate },
                {
                  label: 'Birthday:',
                  value: moment(vetDetails?.birthDate).format('MM/DD/YYYY'),
                },
                { label: 'Divisions:', value: vetDetails?.divisions },

                { label: 'Language:', value: vetDetails?.language },
                { label: 'Health Insurance:', value: vetDetails?.healthInsurance },
                { label: 'Salary:', value: vetDetails?.salary },
                { label: 'Tax Number:', value: vetDetails?.taxNumber },
                { label: 'Social Security Number:', value: vetDetails?.socialSecurityNumber },
                { label: 'Bank Details:', value: vetDetails?.bankDetails },
                { label: 'Assigned Practice Location:', value: vetDetails?.assignedPracticeLocation },
                { label: 'Working Hours per Week:', value: vetDetails?.workingHoursPerWeek },
                {
                  label: 'Working Days:',
                  value: vetDetails?.workingDaysHours?.days?.join(', ') || 'Not set',
                },
                {
                  label: 'Working Hours:',
                  value: `${vetDetails?.workingDaysHours?.hours?.start.format('HH:mm')} - ${vetDetails?.workingDaysHours?.hours?.end.format('HH:mm')}`,
                },
                { label: 'Vacation Entitlement:', value: vetDetails?.vacationEntitlement },
                { label: 'Pension Scheme:', value: vetDetails?.pensionScheme },
                { label: 'End of Trial Period:', value: vetDetails?.endOfTrailPeriod },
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
          </div>

          <div className="col-span-5">
            {
              (user?.role === "vet" || user?.role === "nurse") &&
              <div className="mb-6">
                <button
                  onClick={() => setShowPasswordModal(true)}
                  className="bg-secondary2 hover:bg-secondary2/90 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors"
                >
                  <FiLock size={16} />
                  Change Password
                </button>
              </div>
            }

            <h2 className="text-texttertiary text-xl mb-4 font-semibold">
              Documents:
            </h2>
            {console.log('Documents:', vetDetails?.documents)}
            {vetDetails?.documents && vetDetails.documents.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {vetDetails.documents.map((doc, index) => {
                  // Helper function to get document name (shortened)
                  const getDocumentName = (document, index) => {
                    let fullName = '';

                    if (typeof document === 'object' && document.name) {
                      fullName = document.name;
                    } else if (typeof document === 'string') {
                      // Extract filename from URL
                      const urlParts = document.split('/');
                      const filename = urlParts[urlParts.length - 1];
                      // Remove query parameters if any
                      fullName = filename.split('?')[0] || `Document ${index + 1}`;
                    } else {
                      return `Document ${index + 1}`;
                    }

                    // Shorten the name if it's too long
                    const maxLength = 20;
                    if (fullName.length > maxLength) {
                      const extension = fullName.split('.').pop();
                      const nameWithoutExt = fullName.substring(0, fullName.lastIndexOf('.'));
                      const shortenedName = nameWithoutExt.substring(0, maxLength - extension.length - 4);
                      return `${shortenedName}...${extension}`;
                    }

                    return fullName;
                  };

                  // Helper function to get document URL
                  const getDocumentUrl = (document) => {
                    if (typeof document === 'object' && document.url) {
                      return document.url;
                    }
                    if (typeof document === 'string') {
                      return document;
                    }
                    return null;
                  };

                  const documentName = getDocumentName(doc, index);
                  const documentUrl = getDocumentUrl(doc);

                  return (
                    <div key={index} className="border rounded-lg shadow-sm hover:shadow-md transition-shadow">
                      {documentUrl && (documentUrl.startsWith('http') || documentUrl.startsWith('data:image') || documentUrl.startsWith('/')) ? (
                        <a
                          href={documentUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="block"
                        >
                          <img
                            src={documentUrl}
                            alt={documentName}
                            className="w-full h-32 object-cover rounded-t-lg"
                            onError={(e) => {
                              e.target.style.display = 'none';
                              e.target.nextSibling.style.display = 'flex';
                            }}
                          />
                          <div
                            className="hidden h-32 items-center justify-center bg-gray-100 rounded-t-lg"
                          >
                            <span className="text-gray-500">{documentName}</span>
                          </div>
                          <div className="p-3">
                            <p className="text-sm text-gray-600 truncate" title={documentName}>
                              {documentName}
                            </p>
                          </div>
                        </a>
                      ) : (
                        <div className="p-4 bg-gray-50 rounded-lg">
                          <div className="flex items-center space-x-2">
                            <div className="w-8 h-8 bg-blue-100 rounded flex items-center justify-center">
                              <svg className="w-4 h-4 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4zm2 6a1 1 0 011-1h6a1 1 0 110 2H7a1 1 0 01-1-1zm1 3a1 1 0 100 2h6a1 1 0 100-2H7z" clipRule="evenodd" />
                              </svg>
                            </div>
                            <div>
                              <p className="text-sm font-medium text-gray-900" title={documentName}>
                                {documentName}
                              </p>
                              <p className="text-xs text-gray-500">Click to view</p>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="text-center py-8 bg-gray-50 rounded-lg border border-gray-300">
                <svg className="mx-auto h-12 w-12 text-gray-400" stroke="currentColor" fill="none" viewBox="0 0 48 48">
                  <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <p className="mt-2 text-sm text-gray-500">No documents have been uploaded yet.</p>
              </div>
            )}


            <h2 className="text-texttertiary text-xl my-4 font-semibold">
              Certification:
            </h2>
            {console.log('Documents:', vetDetails?.certificationDocument)}
            {vetDetails?.certificationDocument && vetDetails.certificationDocument.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {vetDetails.certificationDocument.map((doc, index) => {
                  // Helper function to get document name (shortened)
                  const getDocumentName = (document, index) => {
                    let fullName = '';

                    if (typeof document === 'object' && document.name) {
                      fullName = document.name;
                    } else if (typeof document === 'string') {
                      // Extract filename from URL
                      const urlParts = document.split('/');
                      const filename = urlParts[urlParts.length - 1];
                      // Remove query parameters if any
                      fullName = filename.split('?')[0] || `Document ${index + 1}`;
                    } else {
                      return `Document ${index + 1}`;
                    }

                    // Shorten the name if it's too long
                    const maxLength = 20;
                    if (fullName.length > maxLength) {
                      const extension = fullName.split('.').pop();
                      const nameWithoutExt = fullName.substring(0, fullName.lastIndexOf('.'));
                      const shortenedName = nameWithoutExt.substring(0, maxLength - extension.length - 4);
                      return `${shortenedName}...${extension}`;
                    }

                    return fullName;
                  };

                  // Helper function to get document URL
                  const getDocumentUrl = (document) => {
                    if (typeof document === 'object' && document.url) {
                      return document.url;
                    }
                    if (typeof document === 'string') {
                      return document;
                    }
                    return null;
                  };

                  const documentName = getDocumentName(doc, index);
                  const documentUrl = getDocumentUrl(doc);

                  return (
                    <div key={index} className="border rounded-lg shadow-sm hover:shadow-md transition-shadow">
                      {documentUrl && (documentUrl.startsWith('http') || documentUrl.startsWith('data:image') || documentUrl.startsWith('/')) ? (
                        <a
                          href={documentUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="block"
                        >
                          <img
                            src={documentUrl}
                            alt={documentName}
                            className="w-full h-32 object-cover rounded-t-lg"
                            onError={(e) => {
                              e.target.style.display = 'none';
                              e.target.nextSibling.style.display = 'flex';
                            }}
                          />
                          <div
                            className="hidden h-32 items-center justify-center bg-gray-100 rounded-t-lg"
                          >
                            <span className="text-gray-500">{documentName}</span>
                          </div>
                          <div className="p-3">
                            <p className="text-sm text-gray-600 truncate" title={documentName}>
                              {documentName}
                            </p>
                          </div>
                        </a>
                      ) : (
                        <div className="p-4 bg-gray-50 rounded-lg">
                          <div className="flex items-center space-x-2">
                            <div className="w-8 h-8 bg-blue-100 rounded flex items-center justify-center">
                              <svg className="w-4 h-4 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4zm2 6a1 1 0 011-1h6a1 1 0 110 2H7a1 1 0 01-1-1zm1 3a1 1 0 100 2h6a1 1 0 100-2H7z" clipRule="evenodd" />
                              </svg>
                            </div>
                            <div>
                              <p className="text-sm font-medium text-gray-900" title={documentName}>
                                {documentName}
                              </p>
                              <p className="text-xs text-gray-500">Click to view</p>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="text-center py-8 bg-gray-50 rounded-lg border border-gray-300">
                <svg className="mx-auto h-12 w-12 text-gray-400" stroke="currentColor" fill="none" viewBox="0 0 48 48">
                  <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <p className="mt-2 text-sm text-gray-500">No documents have been uploaded yet.</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Password Modal */}
      <PasswordModalVet
        isOpen={showPasswordModal}
        onClose={() => setShowPasswordModal(false)}
      />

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
