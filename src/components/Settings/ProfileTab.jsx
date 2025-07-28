import React, { useEffect, useState, useRef } from 'react';
import { FiUpload, FiCamera, FiUser } from 'react-icons/fi';
import { uploadAssetToAWSWeb } from '../../utils/uploadAssetToAWSWeb';

const ProfileTab = ({
  profileData,
  setProfileData,
  profileImage,
  setProfileImage,
  setIsProfileValid,
}) => {
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const fileInputRef = useRef(null);

  const profileFormConfig = [
    {
      key: 'title',
      label: 'Title',
      type: 'dropdown',
      options: [' ', 'Dr.', 'Dr. Med.', 'Vet.', 'PhD', 'Dipl. ACVS', 'Dipl. ECVS'],
      required: false,
    },
    {
      key: 'firstName',
      label: 'First Name',
      type: 'text',
      required: true,
      validation: {
        pattern: /^[A-Za-z\s]{0,30}$/,
        message: 'First name must be 2-30 letters only',
      },
    },
    {
      key: 'surName',
      label: 'Surname',
      type: 'text',
      required: true,
      validation: {
        pattern: /^[A-Za-z\s]{0,30}$/,
        message: 'Surname must be 2-30 letters only',
      },
    },
    {
      key: 'clinicname',
      label: 'Clinic Name',
      type: 'text',
      required: true,
    },
    {
      key: 'email',
      label: 'Email Address',
      type: 'email',
      required: true,
      validation: {
        pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        message: 'Invalid email address',
      },
    },
    {
      key: 'phone',
      label: 'Phone Number',
      type: 'text',
      required: true,
      validation: {
        pattern: /^\+?\d+$/,
        message: 'Phone should contain only numbers and "+"',
      },
    },
    {
      key: 'emergencyPhone',
      label: 'Emergency Phone',
      type: 'text',
      required: false,
      validation: {
        pattern: /^\+?\d*$/,
        message: 'Phone should contain only numbers and "+"',
      },
    },
    {
      key: 'openingHours',
      label: 'Opening Hours',
      type: 'text',
      required: false,
    },
    {
      key: 'street',
      label: 'Street',
      type: 'text',
      required: false,
      validation: {
        pattern: /^[A-Za-z0-9\s,\.\-]{3,100}$/,
        message: 'Street should contain only letters, numbers, commas, dots, or hyphens (3–100 characters)',
      }
    },
    {
      key: 'zipcode',
      label: 'Zip Code',
      type: 'text',
      required: false,
      validation: {
        pattern: /^\d{4,10}$/,
        message: 'ZIP code should contain only numbers (4 to 10 digits)',
      },
    },
    {
      key: 'city',
      label: 'City',
      type: 'text',
      required: false,
      validation: {
        pattern: /^[A-Za-z\s\-]{2,50}$/,
        message: 'City name should contain only letters, spaces, or hyphens (2–50 characters)',
      }
    },
  ];

  const styles =
    'w-full py-2 px-2 rounded-[10px] bg-white text-textsecondary text-sm border border-gray-200 outline-none focus:ring-2 focus:ring-secondary2 mt-[6px]';
  const labelStyle = 'text-sm text-black font-medium';

  const validateField = (key, value, required, validation) => {
    if (required && !value?.trim()) return 'This field is required';
    if (validation && value && !validation.pattern.test(value)) return validation.message;
    return '';
  };

  const handleChange = (key, value) => {
    // Apply input restrictions based on field type
    let filteredValue = value;
    
    // Fields that should only allow numbers (and + for phone fields)
    if (key === 'phone' || key === 'emergencyPhone') {
      filteredValue = value.replace(/[^0-9+]/g, '');
    }
    // Fields that should only allow numbers
    else if (key === 'zipcode') {
      filteredValue = value.replace(/[^0-9]/g, '');
    }
    // Fields that should only allow letters and spaces
    else if (key === 'firstName' || key === 'surName') {
      filteredValue = value.replace(/[^A-Za-z\s]/g, '');
    }
    // City field - letters, spaces, and hyphens only
    else if (key === 'city') {
      filteredValue = value.replace(/[^A-Za-z\s\-]/g, '');
    }
    // Street field - letters, numbers, spaces, commas, dots, and hyphens
    else if (key === 'street') {
      filteredValue = value.replace(/[^A-Za-z0-9\s,.\-]/g, '');
    }
    
    // Update the state with filtered value
    setProfileData(prev => ({ ...prev, [key]: filteredValue }));
    
    // Then validate and show errors
    const field = profileFormConfig.find(f => f.key === key);
    const errorMsg = validateField(key, filteredValue, field.required, field.validation);
    setErrors(prev => ({ ...prev, [key]: errorMsg }));
  };

  const handleUpload = async (file) => {
    setLoading(true);
    try {
      const url = await uploadAssetToAWSWeb(file, 'photo');
      setProfileImage(file); // for preview
      setProfileData(prev => ({ ...prev, profileUrl: url }));
    } catch (err) {
      console.error('Upload error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      handleUpload(file);
    }
  };

  const removeImage = () => {
    setProfileImage(null);
    setProfileData(prev => ({ ...prev, profileUrl: '' }));
  };

  useEffect(() => {
    const isValid = profileFormConfig.every(({ key, required, validation }) => {
      const value = profileData[key] || '';
      const error = validateField(key, value, required, validation);
      return error === '';
    });
    setIsProfileValid(isValid);
  }, [profileData]);

  return (
    <div className="max-w-3xl">
      <div className="flex items-center mb-4 sm:mb-6 gap-4 sm:gap-6 border-b pb-4 sm:pb-6 border-gray-100 px-2 sm:px-0">
        <div className="relative flex-shrink-0">
          <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gray-200 border overflow-hidden relative flex justify-center items-center">
            {loading ? (
              <div className="text-xs sm:text-sm text-gray-500">Uploading...</div>
            ) : profileImage ? (
              <img src={URL.createObjectURL(profileImage)} className="w-full h-full object-cover" alt="preview" />
            ) : profileData.profileUrl ? (
              <img src={profileData.profileUrl} className="w-full h-full object-cover" alt="uploaded" />
            ) : (
              <FiUser className="w-8 h-8 sm:w-10 sm:h-10 text-gray-500" />
            )}
            <button
              className="absolute bottom-1 right-1 bg-white rounded-full p-1 shadow hover:bg-gray-100 touch-manipulation"
              onClick={() => fileInputRef.current.click()}
            >
              <FiUpload className="w-3 h-3 sm:w-4 sm:h-4 text-gray-500" />
            </button>
            {profileData.profileUrl && (
              <button
                className="absolute -top-0 sm:-top-0 -right-0 sm:right-0 bg-red-500 text-white text-xs w-4 h-4 rounded-full flex justify-center items-center touch-manipulation"
                onClick={removeImage}
                title="Remove"
              >
                ×
              </button>
            )}
            <input
              type="file"
              accept="image/*"
              ref={fileInputRef}
              onChange={handleFileChange}
              className="hidden"
            />
          </div>
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold text-gray-800">Admin</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-2">
        {profileFormConfig.map(({ key, label, type, required, options, validation }) => (
          <div key={key}>
            <label className={labelStyle}>
              {label}
              {required && <span className="text-red-500">*</span>}
            </label>
            {type === 'dropdown' ? (
              <select
                value={profileData[key] || ''}
                onChange={(e) => handleChange(key, e.target.value)}
                className={styles}
              >
                <option value="">Select</option>
                {options.map(option => (
                  <option key={option} value={option}>{option}</option>
                ))}
              </select>
            ) : (
              <input
                type={type}
                value={profileData[key] || ''}
                onChange={(e) => handleChange(key, e.target.value)}
                className={styles}
              />
            )}
            {errors[key] && <p className="text-xs text-red-500 mt-1">{errors[key]}</p>}
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProfileTab;