import { useEffect, useRef, useState } from 'react';
import uploadIcon from '../../images/icon/upload.svg';
import arrowDown from '../../images/icon/arrow_down.svg';
import { apiGET, apiPOST } from '../../utils/apiHelper';
import { toast } from 'react-toastify';
import CircularProgress from '@mui/material/CircularProgress';
import Box from '@mui/material/Box';
import { IoArrowBackOutline } from "react-icons/io5";
import { Navigate, useNavigate, useParams } from 'react-router-dom';
import ImportPatients from '../../components/ImportPatients';
import { da } from 'date-fns/locale';

const initialFormData = {
  salutation: '',
  username: '',
  email: '',
  mobileNumber: '',
  address: '',
  zipCode: '',
  petName: '',
  petType: '',
  petBreed: '',
  vaccinationStatus: '',
  lastVaccinated: '',
  birthDate: '',
  weight: '',
  currentMedicine: '',
  existingInsurance: false,
  insuranceNumber: null,
  electricChipNumber: '',
  diseasesIfAny: '',
  documents: null,
};

const formFieldsUser = [
  { name: 'username', label: 'Username', type: 'text', required: true },
  { name: 'email', label: 'Email', type: 'email', required: true },
  {
    name: 'mobileNumber',
    label: 'Mobile Number',
    type: 'number',
    required: true,
  },
  { name: 'address', label: 'Address', type: 'text', required: true },
  { name: 'zipCode', label: 'Zip Code', type: 'text', required: true },
];
const formFieldsPet = [
  { name: 'petName', label: 'Pet Name', type: 'text', required: true },
  { name: 'petType', label: 'Pet Type', type: 'text', required: true },
  { name: 'petBreed', label: 'Pet Breed', type: 'text', required: true },
  {
    name: 'vaccinationStatus',
    label: 'Vaccination Status',
    type: 'text',
    required: true,
  },
  {
    name: 'lastVaccinated',
    label: 'Last Vaccinated',
    type: 'date',
    required: true,
  },
  { name: 'birthDate', label: 'Birth Date', type: 'date', required: true },
  { name: 'weight', label: 'Weight', type: 'text', required: true },
  {
    name: 'currentMedicine',
    label: 'Current Medicines',
    type: 'text',
    required: true,
  },
  {
    name: 'diseasesIfAny',
    label: 'Diseases (if any)',
    type: 'text',
    required: true,
  },
  {
    name: 'electricChipNumber',
    label: 'Electro Chip Number',
    type: 'text',
    required: true,
  },
];

const options = [
  { value: 'mr', label: 'Mr.' },
  { value: 'mrs', label: 'Mrs.' },
];

const AddPatient = () => {
  const { id } = useParams();

  const [formData, setFormData] = useState(initialFormData);

  const [loading, setLoading] = useState(false);

  const [buttonDisabled, setButtonDisabled] = useState(false);

  const [errors, setErrors] = useState({});

  const [image, setImage] = useState(null);
  const [isOpen, setIsOpen] = useState(false);
  const [selected, setSelected] = useState(false);
  const [showInsurance, setShowInsurance] = useState(false);

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result);
        setFormData({ ...formData, documents: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    let updatedValue = type === 'checkbox' ? checked : value;

    if (name === 'existingInsurance') {
      setShowInsurance(value === 'true');
      updatedValue = value === 'true';
    }
    setFormData((prev) => ({ ...prev, [name]: updatedValue }));
    const errorMsg = validateInput(name, updatedValue);
    setErrors((prev) => ({ ...prev, [name]: errorMsg }));
  };

  const validationRules = {
    salutation: {
      required: true,
      error: 'Salutation is required',
    },
    username: {
      regex: /^[A-Za-z\s]+$/, // Only letters and spaces allowed
      error: 'Name should contain only letters and spaces',
      required: true,
    },
    email: {
      regex: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
      error: 'Invalid email format',
      required: true,
    },
    mobileNumber: {
      regex: /^[+]?[\d]{10,15}$/, // 10 to 15 digits, optional leading "+"
      error:
        'Mobile number must be between 10-15 digits (only numbers and + allowed)',
      required: true,
    },
    address: {
      minLength: 5,
      error: 'Address must be at least 5 characters long',
      required: true,
    },
    zipCode: {
      regex: /^\d{5}$/,
      error: 'ZIP must be 5 digits',
      required: true,
    },
    insuranceNumber: {
      required: formData.existingInsurance,
      error: 'Insurance number is required',
    },
  };

  const validateInput = (name, value) => {
    if (typeof value !== 'string') {
      value = value ? String(value) : '';
    }

    const rule = validationRules[name];
    if (rule) {
      if (rule.required && !value.trim()) return 'This field is required';
      if (rule.regex && !rule.regex.test(value)) return rule.error;
      if (rule.minLength && value.length < rule.minLength) return rule.error;
    }
    return '';
  };

  const validateForm = () => {
    let newErrors = {};

    // Validate required fields
    [...formFieldsUser, ...formFieldsPet].forEach((field) => {
      if (field.required && !formData[field.name]) {
        newErrors[field.name] = `${field.label} is required`;
      }
    });

    // Validate Salutation
    if (!formData.salutation) {
      newErrors['salutation'] = 'Salutation is required';
    }

    // Validate other fields based on regex/minLength
    Object.keys(validationRules).forEach((key) => {
      const error = validateInput(key, formData[key]);
      if (error) newErrors[key] = error;
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    console.log(formData);

    console.log(errors);

    try {
      setLoading(true);
      setButtonDisabled(true);
      const isValid = validateForm();

      if (!isValid) return toast.warn('Please fill mandatory fields !');

      const endpoint = id
        ? `/admin-actions/update-petDetails/${id}`
        : '/admin-actions/add-patient';

      const successMessage = id ? 'Patient updated successfully' : 'Patient added successfully';
      const errorMessage = id ? 'Failed to update patient' : 'Failed to add patient';

      const response = await apiPOST(endpoint, formData);

      if (response.status === 200 || response.status === 201) {
        toast.success(successMessage);
        if (!id) {
          setFormData(initialFormData);
        }
        setErrors({});
      } else {
        toast.error(response?.data?.data || errorMessage);
      }
    } catch (error) {
      console.error('Error:', error);
      toast.error('Error while saving the vet details!');
    } finally {
      setLoading(false);
      setButtonDisabled(false);
    }
  };

  const getPatientById = async (id) => {
    try {
      const response = await apiGET(`/admin-actions/get-patient-by-id/${id}`);

      if (response.status == 200) {
        const data = response.data.data;
        console.log(data, "data from api");

        setFormData({
          salutation: data.salutation || '',
          username: data.username || '',
          email: data.email || '',
          mobileNumber: data.mobileNumber || '',
          address: data.address || '',
          zipCode: data.zipCode || '',
          petName: data.petName || '',
          petType: data.petType || '',
          petBreed: data.petBreed || '',
          vaccinationStatus: data.vaccinationStatus || '',
          lastVaccinated: data.lastVaccinated || '',
          birthDate: data.birthDate || '',
          weight: data.weight || '',
          currentMedicine: data.currentMedicine || '',
          existingInsurance: data.existingInsurance || false,
          insuranceNumber: data.insuranceNumber || '',
          electricChipNumber: data.electricChipNumber || '',
          diseasesIfAny: data.diseasesIfAny || '',
          documents: data.documents || null,
        });
      }
    } catch (error) {
      console.error('Error fetching file details:', error.message);
    }
  };

  const dropdownRef = useRef(null);

  const handleOptionClick = (option) => {
    setSelected(option);
    setIsOpen(false);
    // Optional: setFormData({ ...formData, title: option.value });
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      console.log(dropdownRef.current, "abc", event.target, "check data")
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        console.log("click outside the dropdown")
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    getPatientById(id);
  }, []);

  const navigate = useNavigate();

  const handleBack = () => {
    navigate(-1);
  };


  return (
    <div className="p-6 bg-primary pt-0 pb-[22px]">
      <form onSubmit={handleSubmit}>
        <div className="mt-4">

          <div className='flex items-center gap-2'>
            <button
              type="button"
              onClick={handleBack}
              className="text-lg text-gray-600 hover:text-black"
            >
              <IoArrowBackOutline />
            </button>
            {
              !id &&
              <p className='font-semibold text-center'>Import Patients from Excel or create one</p>
            }
          </div>
          <div className='flex flex-col gap-4 mt-4'>
            {
              !id &&
              <ImportPatients />
            }
            <h2 className="text-texttertiary font-medium">Pet Owner Detail</h2>
          </div>
          <div className="">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-x-[20px] gap-y-7 mt-4 bg-white px-6 py-8 rounded-xl">
              <div className="w-full relative " ref={dropdownRef}>
                <label
                  htmlFor="salutation"
                  className="text-sm text-black font-medium"
                >
                  Salutation <span className="text-red-500">*</span>
                </label>
                <div
                  className={`relative w-full py-2 px-3 cursor-pointer text-sm rounded-xl bg-white text-textsecondary border-[1.5px] border-[#F2F2F6] outline-none ${isOpen ? '!border-2 border-secondary2' : ''
                    } mt-[6px]`}
                  onClick={() => setIsOpen(!isOpen)}
                >
                  <span>{selected?.label || 'Select'}</span>
                  <span className="absolute inset-y-0 right-0 flex items-center pr-2">
                    <img src={arrowDown} alt="arrowDown" />
                  </span>
                </div>
                {isOpen && (
                  <ul className="absolute mt-2 w-full max-h-60 overflow-auto rounded-xl bg-white text-sm shadow-md ring-1 ring-black ring-opacity-5 focus:outline-none">
                    {options.map((option) => (
                      <li
                        key={option.value}
                        className="cursor-pointer select-none py-2 pl-3 pr-4 hover:bg-primary2"
                        onClick={() => {
                          setSelected(option);
                          setIsOpen(false);
                          setFormData({
                            ...formData,
                            salutation: option.value,
                          });
                        }}
                      >
                        {option.label}
                      </li>
                    ))}
                  </ul>
                )}
                {errors['salutation'] && (
                  <p className="text-red-500 text-xs mt-1">
                    {errors['salutation']}
                  </p>
                )}
              </div>
              {formFieldsUser.map((field) => (
                <div key={field.name}>
                  <label
                    htmlFor={field.name}
                    className="text-sm text-black font-medium"
                  >
                    {field.label}{' '}
                    {field.required && <span className="text-red-500">*</span>}
                  </label>
                  <input
                    type={field.type}
                    name={field.name}
                    id={field.name}
                    className="w-full py-2 px-3 text-sm rounded-xl bg-white text-textsecondary border-[1.5px] border-[#F2F2F6] outline-none focus:ring-2 focus:ring-secondary2 mt-[6px]"
                    placeholder={field.label}
                    value={formData[field.name]}
                    onChange={handleChange}
                  />
                  {errors[field.name] && (
                    <p className="text-red-500 text-xs mt-1">
                      {errors[field.name]}
                    </p>
                  )}
                </div>
              ))}
            </div>
            <h2 className="text-texttertiary my-4 font-medium">Pet Detail</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-x-[20px] gap-y-7 mt-4 bg-white px-6 py-8 rounded-xl">
              {formFieldsPet.map((field) => (
                <div key={field.name}>
                  <label
                    htmlFor={field.name}
                    className="text-sm text-black font-medium"
                  >
                    {field.label}{' '}
                    {field.required && <span className="text-red-500">*</span>}
                  </label>
                  <input
                    type={field.type}
                    name={field.name}
                    id={field.name}
                    className="w-full py-2 px-3 text-sm rounded-xl bg-white text-textsecondary border-[1.5px] border-[#F2F2F6] outline-none focus:ring-2 focus:ring-secondary2 mt-[6px]"
                    placeholder={field.label}
                    value={formData[field.name]}
                    onChange={handleChange}
                  />
                  {errors[field.name] && (
                    <p className="text-red-500 text-xs mt-1">
                      {errors[field.name]}
                    </p>
                  )}
                </div>
              ))}
              <div>
                <p className="text-sm text-black font-medium">
                  Existing Insurance?
                </p>
                <div className="flex gap-4 text-sm mt-4">
                  <label className="flex items-center space-x-2 cursor-pointer">
                    <input
                      type="radio"
                      name="existingInsurance"
                      value="true"
                      checked={showInsurance}
                      onChange={handleChange}
                    />
                    <span>Yes</span>
                  </label>
                  <label className="flex items-center space-x-2 cursor-pointer">
                    <input
                      type="radio"
                      name="existingInsurance"
                      value="false"
                      checked={!showInsurance}
                      onChange={handleChange}
                    />
                    <span>No</span>
                  </label>
                </div>
                {showInsurance && (
                  <div className="mt-5">
                    <input
                      type="text"
                      name="insuranceNumber"
                      className="w-full py-2 px-3 text-sm rounded-xl bg-white text-textsecondary border-[1.5px] border-[#F2F2F6] outline-none focus:ring-2 focus:ring-secondary2 mt-[6px]"
                      placeholder="Insurance Number"
                      onChange={handleChange}
                    />
                    {errors.insuranceNumber && (
                      <p className="text-red-500 text-xs mt-1">
                        {errors.insuranceNumber}
                      </p>
                    )}
                  </div>
                )}
              </div>

              <div className="">
                <h2 className="text-sm text-black font-medium">
                  Upload Documents
                </h2>
                <label className="mt-2 p-[12px] relative flex flex-col items-center justify-center w-full sm:w-72 h-56 sm:h-56 border-2 border-gray-200 border-dashed rounded-xl bg-white cursor-pointer">
                  {/* Hidden File Input */}
                  <input
                    type="file"
                    accept="image/*"
                    className="peer hidden"
                    name="documents"
                    onChange={handleFileChange}
                  />
                  {errors['documents'] && (
                    <p className="text-red-500 text-xs mt-1">
                      {errors['documents']}
                    </p>
                  )}

                  {/* Thumbnail Preview */}
                  {image ? (
                    <img
                      src={image}
                      alt="Uploaded"
                      className="w-full h-full object-cover rounded-lg shadow-md top-6 left-6"
                    />
                  ) : (
                    <>
                      {/* Upload Icon */}
                      <img src={uploadIcon} alt="" />
                      {/* File Formats */}
                      <p className="text-[#CCCCCCBA] mt-2 peer-hover:text-gray-400 transition text-[18px]">
                        JPG, PNG, SVG, PDF
                      </p>
                    </>
                  )}
                </label>

                <div className="pr-4 flex items-center justify-end mt-[20px]">
                  <button
                    type="submit"
                    disabled={buttonDisabled}
                    className={`py-3 px-20 flex text-sm items-center gap-3 bg-secondary text-white font-medium opacity-80 hover:opacity-100 rounded-xl ${loading ? 'opacity-80' : ''
                      }`}
                  >
                    {
                      id ?
                        <span>Update</span> :
                        <span>Add</span>
                    }
                    {loading && (
                      <Box sx={{ display: 'flex' }}>
                        <CircularProgress color="white" size={22} />
                      </Box>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};

export default AddPatient;
