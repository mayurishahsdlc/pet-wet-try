import { useEffect, useState } from 'react';
import uploadIcon from '../../images/icon/upload.svg';
import FileUpload from '../../components/FileUpload/index.jsx';
import { apiGET, apiPOST } from '../../utils/apiHelper.js';
import { toast } from 'react-toastify';
import Select from 'react-select';
import dayjs from 'dayjs';
import 'dayjs/locale/en';
import { LocalizationProvider, TimePicker } from '@mui/x-date-pickers';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { TextField } from '@mui/material';
import CircularProgress from '@mui/material/CircularProgress';
import Box from '@mui/material/Box';
import { useNavigate, useParams } from 'react-router-dom';
import FileUploadToAWS from '../../components/FileUploadToAWS/index.jsx';
import WorkingTimeModal from '../../components/WorkingTimeModal';
import { IoArrowBackOutline } from 'react-icons/io5';

const initialFormData = {
  profilePic: null,
  title: '',
  firstName: '',
  surName: '',
  email: '',
  role: 'vet',
  contactNumber: '',
  gender: '',
  street: '',
  zipcode: '',
  city: '',
  specialization: '',
  regularDaysWorkingHrs: {
    active: false,
    weeklySchedule: {}
  },
  certainDaysWorkingHrs: {
    active: false,
    weeklySchedule: {}
  },
  calenderResource: false,
  onlineVisible: false,
  contractBase: '',
  individualVetService: '',
  healthInsurance: '',
  birthDate: '',
  licensureDetails: '',
  divisions: '',
  taxNumber: '',
  socialSecurityNumber: '',
  bankDetailsIBAN: '',
  bankDetailsBIC: '',
  assignedLocation: '',
  workingHoursPerWeek: '',
  salaryOrHourlyRate: '',
  vacationEntitlement: '',
  trialPeriodEnd: '',
  contractStartDate: null,
  contractEndDate: null,
  noContractEndDate: false,
  pensionScheme: '',
  language: '',
  certificationDocument: null,
  documents: null,
  notes: '',
};

const validationRules = {
  firstName: {
    regex: /^[A-Za-z\s]+$/, // Only letters and spaces allowed
    error: 'Name should contain only letters and spaces',
    required: true,
  },
  surName: {
    regex: /^[A-Za-z\s]+$/, // Only letters and spaces allowed
    error: 'Name should contain only letters and spaces',
    required: true,
  },
  email: {
    regex: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, // Standard email format
    error: 'Enter a valid email address',
    required: true,
  },
  contactNumber: {
    regex: /^[+]?[\d]{10,15}$/, // 10 to 15 digits, optional leading "+"
    error:
      'Contact number must be between 10-15 digits (only numbers and + allowed)',
    required: true,
  },
  // address: {
  //   minLength: 5,
  //   error: 'Address must be at least 5 characters long',
  //   required: true,
  // },
  specialization: {
    required: true,
    error: 'Specialization is required',
  },
  workingHours: {
    required: true,
    error: 'Working hours are required',
  },
  // calenderResource: {
  //   required: true,
  //   error: "Calendar resource is required"
  // },
  contractBase: {
    required: true,
    error: 'Contract base is required',
  },
  // documents: {
  //   required: true,
  //   error: "Upload at least one document"
  // },
  // licensureDetails: {
  //   regex: /^[A-Za-z0-9\s-]+$/, // Letters, numbers, spaces, and hyphens
  //   error: 'License should contain only letters, numbers, spaces, or hyphens',
  //   required: true,
  // },
  language: {
    regex: /^[A-Za-z\s,]+$/, // Comma-separated list of languages
    error: 'Enter valid languages separated by commas',
    required: false,
  },
};

const AddNurse = () => {
  const { id } = useParams();

  const [formData, setFormData] = useState(initialFormData);

  const [loading, setLoading] = useState(false);

  const [buttonDisabled, setButtonDisabled] = useState(false);

  const [errors, setErrors] = useState({});

  const [modalOpen, setModalOpen] = useState(false);

  const getVetById = async (id) => {
    try {
      const response = await apiGET(`/vet/get-vet-by-id/${id}`);

      if (response.status == 200) {
        const data = response.data.data;
        setFormData({
          profilePic: data.profilePic || null,
          title: data.title || '',
          firstName: data.firstName || '',
          surName: data.surName || '',
          email: data.email || '',
          role: data.role || 'nurse',
          contactNumber: data.contactNumber || '',
          gender: data.gender || '',
          street: data.street || '',
          zipcode: data.zipcode || '',
          city: data.city || '',
          specialization: data.specialization || '',
          regularDaysWorkingHrs: {
            active: data.regularDaysWorkingHrs?.active || false,
            weeklySchedule: data.regularDaysWorkingHrs?.weeklySchedule || {},
          },
          certainDaysWorkingHrs: {
            active: data.certainDaysWorkingHrs?.active || false,
            weeklySchedule: data.certainDaysWorkingHrs?.weeklySchedule || {},
          },
          calenderResource: data.calenderResource || false,
          onlineVisible: data.onlineVisible || false,
          contractBase: data.contractBase || '',
          individualVetService: data.individualVetService || '',
          healthInsurance: data.healthInsurance || '',
          birthDate: data.birthDate || '',
          licensureDetails: data.licensureDetails || '',
          divisions: data.divisions || '',
          taxNumber: data.taxNumber || '',
          socialSecurityNumber: data.socialSecurityNumber || '',
          bankDetailsIBAN: data.bankDetailsIBAN || '',
          bankDetailsBIC: data.bankDetailsBIC || '',
          assignedLocation: data.assignedLocation || '',
          workingHoursPerWeek: data.workingHoursPerWeek || '',
          salaryOrHourlyRate: data.salaryOrHourlyRate || '',
          vacationEntitlement: data.vacationEntitlement || '',
          trialPeriodEnd: data.trialPeriodEnd || '',
          contractStartDate: data.contractStartDate || null,
          contractEndDate: data.contractEndDate || null,
          noContractEndDate: data.noContractEndDate || false,
          pensionScheme: data.pensionScheme || '',
          language: data.language || '',
          certificationDocument: data.certificationDocument || null,
          documents: data.documents || null,
          notes: data.notes || '',
        });
      }
    } catch (error) {
      console.error('Error fetching file details:', error.message);
    }
  };

  const validateInput = (name, value) => {
    if (typeof value !== 'string') {
      value = value ? String(value) : '';
    }

    const rule = validationRules[name];

    if (rule) {
      if (rule.required && !value?.trim()) return 'This field is required';
      if (rule.regex && !rule.regex.test(value)) return rule.error;
      if (rule.minLength && value.length < rule.minLength) return rule.error;
    }

    return '';
  };

  const validateForm = () => {
    let newErrors = {};

    Object.keys(formData).forEach((key) => {
      const error = validateInput(key, formData[key]);
      if (error) newErrors[key] = error;
    });

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });

    // Validate on change
    const errorMsg = validateInput(name, value);
    setErrors((prev) => ({ ...prev, [name]: errorMsg }));
  };

  console.log(formData?.regularDaysWorkingHrs);


  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      setButtonDisabled(true);
      const isValid = validateForm();

      if (!isValid) return toast.error('Please fill mandatory fields!');


      if (Object.keys(formData.regularDaysWorkingHrs.weeklySchedule).length === 0) {
        return toast.error('Please fill regular working hours!');
      }

      if (id) {
        const response = await apiPOST(
          `/vet/update-vetDetails/${id}`,
          formData,
        );
        console.log(response);
        console.log(response.status);

        if (response.status === 200) {
          toast.success('Nurse updated successfully');
          getVetById(id);
          setErrors({});
        } else {
          toast.error(response?.data?.data || 'Failed to update nurse');
        }
      } else {
        const response = await apiPOST('/vet/add-vetDetails', formData);
        console.log(response);

        if (response.status === 201) {
          toast.success('Nurse added successfully');
          setFormData(initialFormData);
          setErrors({});
        } else {
          toast.error(response?.data?.data || 'Failed to nurse vet');
        }
      }
    } catch (error) {
      console.error('Error:', error);
      toast.error('Error while saving the nurse details!');
    } finally {
      setLoading(false);
      setButtonDisabled(false);
    }
  };

  const handleWorkingTimeChange = (type, data) => {
    setFormData((prev) => ({
      ...prev,
      [type]: data
    }));
  };

  useEffect(() => {
    if (id) {
      getVetById(id);
    }
  }, []);

  const styles =
    'w-full py-2 px-2 rounded-[10px] bg-white text-textsecondary text-sm border-[1.5px] border-[#F2F2F6]  outline-none focus:ring-2 focus:ring-secondary2 mt-[6px]';
  const labelStyle = 'text-sm text-black font-medium';


  const navigate = useNavigate();

  const handleBack = () => {
    navigate(-1);
  };

  return (
    <>
      <div className="p-6 bg-primary pt-0 pb-[22px] px-3 sm:px-6">
        <div className='flex items-center my-4 gap-2'>
          <button
            type="button"
            onClick={handleBack}
            className="text-lg text-gray-600 hover:text-black"
          >
            <IoArrowBackOutline />
          </button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="bg-white p-4 sm:p-[22px] rounded-[12px]">
            <div className="grid grid-cols-12 gap-x-4 sm:gap-x-8 gap-y-7">
              <div className="col-span-12 md:col-span-4">
                <FileUploadToAWS
                  title="Profile Picture"
                  initialUrl={formData.profilePic}
                  type={["image"]}
                  isProfilePic={true}
                  multiple={false}
                  onFileSelect={(url) => setFormData({ ...formData, profilePic: url })}
                  error={errors.profilePic}
                />
              </div>
              <div className="col-span-12 md:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-x-6">
                {[
                  {
                    name: 'firstName',
                    label: 'First Name',
                    type: 'text',
                    required: true,
                  },
                  {
                    name: 'surName',
                    label: 'Surname',
                    type: 'text',
                    required: true,
                  },
                  {
                    name: 'title',
                    label: 'Title',
                    type: 'select',
                    required: false,
                    options: [' ', 'Dr.', 'Dr. Med.', 'Vet.', 'PhD', 'Dipl. ACVS', 'Dipl. ECVS'],
                  },
                  {
                    name: 'contactNumber',
                    label: 'Contact Number',
                    type: 'text',
                    required: true,
                  },
                  {
                    name: 'email',
                    label: 'Email Address',
                    type: 'email',
                    required: true,
                  },
                  {
                    name: 'specialization',
                    label: 'Specialization',
                    type: 'text',
                    required: true,
                  },
                  {
                    name: 'language',
                    label: 'Language',
                    type: 'text',
                    required: true,
                  },
                  {
                    name: 'gender',
                    label: 'Gender',
                    type: 'select',
                    required: true,
                    options: ['Male', 'Female', 'Diverse'],
                  },
                  {
                    name: 'calenderResource',
                    label: 'Calendar Resource',
                    type: 'checkbox',
                  }, // Added checkbox
                ].map(({ name, label, type, required, options }) => (
                  <div key={name} className='mb-2'>
                    <label htmlFor={name} className={labelStyle}>
                      {label !== "Calendar Resource" ? label : ""}
                      {required && <span className="text-red-500 ml-1">*</span>}
                    </label>
                    {type === 'checkbox' ? (

                      <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6 mt-2">
                        <div className="flex items-center gap-2">
                          <input
                            type="checkbox"
                            name={name}
                            id={name}
                            className="cursor-pointer"
                            checked={formData[name] || false}
                            onChange={(e) =>
                              setFormData({ ...formData, [name]: e.target.checked })
                            }
                          />
                          <label htmlFor={name} className={labelStyle}>
                            {label}
                          </label>
                        </div>

                        {formData[name] && (
                          <div className="flex items-center gap-2">
                            <input
                              type="checkbox"
                              id="onlineVisible"
                              name="onlineVisible"
                              className="cursor-pointer"
                              checked={formData.onlineVisible || false}
                              onChange={(e) =>
                                setFormData({ ...formData, onlineVisible: e.target.checked })
                              }
                            />
                            <label htmlFor="onlineVisible" className={labelStyle}>
                              Online Visible
                            </label>
                          </div>
                        )}
                      </div>
                    ) : type === 'select' ? (
                      <select
                        name={name}
                        id={name}
                        required={required || false}
                        className={styles}
                        value={formData[name] || ""}
                        onChange={handleChange}
                      >
                        <option value="" disabled>
                          {label === 'Gender' ? 'Select Gender' : `Select ${label}`}
                        </option>
                        {(options || []).map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    )
                      : (
                        <input
                          type={type}
                          name={name}
                          id={name}
                          required={required || false}
                          className={styles}
                          placeholder={label}
                          value={formData[name]}
                          onChange={handleChange}
                        />
                      )}
                    {errors[name] && (
                      <p className="text-red-500 text-xs mt-1">
                        {errors[name]}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-4 mt-[22px]">
              {[

                {
                  name: 'individualVetService',
                  label: 'Individual Nurse Skills',
                },
                {
                  name: 'birthDate',
                  label: 'Birthday',
                  type: 'date',
                  required: true,
                },
                {
                  name: 'licensureDetails',
                  label: 'Licensure (State/Country & License Number)',
                  required: false,
                },
                {
                  name: 'contractBase',
                  label: 'Contract Base',
                  required: true,
                },
                {
                  name: 'contractStartDate',
                  label: 'Contract Start Date',
                  type: 'date',
                  required: false,
                },
                {
                  name: 'contractEndDate',
                  label: 'Contract End Date',
                  type: 'date',
                  required: false,
                },
                {
                  name: 'healthInsurance',
                  label: 'Health Insurance Provider',
                  type: 'text',
                },
                {
                  name: 'taxNumber',
                  label: 'Tax Number',
                  type: 'text',
                },
                {
                  name: 'socialSecurityNumber',
                  label: 'Social Security Number',
                  type: 'text',
                },

                {
                  name: 'bankDetailsIBAN',
                  label: 'Bank Details (IBAN)',
                  type: 'text',
                  required: false,
                },
                {
                  name: 'bankDetailsBIC',
                  label: 'Bank Details (BIC)',
                  type: 'text',
                  required: false,
                },
                { name: 'assignedLocation', label: 'Assigned Practice Location / Branch' },
                { name: 'divisions', label: 'Divisions' },
                {
                  name: 'workingHoursPerWeek',
                  label: 'Working Hours per Week',
                  type: 'text',
                  required: false,
                },
                {
                  name: 'salaryOrHourlyRate',
                  label: 'Salary / Hourly Rate (Gross/Net)',
                  type: 'text',
                  required: false,
                  note: 'Please indicate whether the amount is gross or net.',
                },
                {
                  name: 'vacationEntitlement',
                  label: 'Vacation Entitlement (Annual Vacation Days)',
                  type: 'text',
                  required: false,
                },
                {
                  name: 'pensionScheme',
                  label: 'Pension Scheme',
                  type: 'text',
                  required: false,
                },
                {
                  name: 'trialPeriodEnd',
                  label: 'End of Trial Period',
                  type: 'date',
                  required: false,
                }
              ].map(({ name, label, type, required }) => (
                <div key={name}>
                  <label htmlFor={name} className={labelStyle}>
                    {label}
                    {required && <span className="text-red-500 ml-1">*</span>}
                    {name === 'contractEndDate' && (

                      <div className="inline-flex items-center ml-2 sm:ml-10 gap-2 flex-wrap">
                        <input
                          type="checkbox"
                          id="noContractEndDate"
                          name="noContractEndDate"
                          checked={formData.noContractEndDate || false}
                          onChange={(e) => {
                            setFormData({
                              ...formData,
                              noContractEndDate: e.target.checked,
                              contractEndDate: e.target.checked ? null : formData.contractEndDate,
                            });
                          }}
                        />
                        <label htmlFor="noContractEndDate" className="text-sm">No End Date</label>
                      </div>
                    )}
                  </label>
                  <div className="flex items-center gap-4">
                    <input
                      type={type || 'text'}
                      name={name}
                      id={name}
                      required={required && !(name === 'contractEndDate' && formData.noContractEndDate)}
                      className={styles}
                      placeholder={label}
                      disabled={name === 'contractEndDate' && formData.noContractEndDate}
                      value={
                        type === 'date' && formData[name]
                          ? new Date(formData[name]).toISOString().split('T')[0]
                          : formData[name] || ''
                      }
                      onChange={handleChange}
                    />
                  </div>
                  {type === 'text' && name === 'salaryOrHourlyRate' && (
                    <p className="text-xs text-gray-500 mt-1">
                      Please indicate whether the amount is gross or net.
                    </p>
                  )}

                  {errors[name] && (
                    <p className="text-red-500 text-xs mt-1">{errors[name]}</p>
                  )}
                </div>
              ))}
            </div>
            <div className="grid grid-cols-12 gap-x-4 sm:gap-x-8 gap-y-7 mt-7">
              <div className="col-span-12 lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-x-8 relative z-0">
                <FileUploadToAWS
                  title="Upload Certification"
                  initialUrl={formData.certificationDocument}
                  type={["image", "document"]}
                  multiple={true}
                  onFileSelect={(urls) =>
                    setFormData({ ...formData, certificationDocument: urls })
                  }
                  error={errors.certificationDocument}
                />
                <FileUploadToAWS
                  title="Upload Documents"
                  initialUrl={formData.documents}
                  type={["image", "document"]}
                  multiple={true}
                  onFileSelect={(urls) =>
                    setFormData({ ...formData, documents: urls })
                  }
                  error={errors.documents}
                />
              </div>
              <div className="col-span-12 lg:col-span-4 relative z-0 -mt-4">
                <div className="p-3 sm:p-6 mt-4">
                  <span
                    onClick={() => setModalOpen('regular')}
                    className="py-4 px-4 flex text-sm items-center cursor-pointer gap-3 bg-secondary text-white font-medium opacity-80 hover:opacity-100 rounded-xl"
                  >
                    <span>Regular Working Hours/Days <span className="text-red-500 ml-1">*</span></span>
                  </span>
                  <WorkingTimeModal
                    open={modalOpen === 'regular'}
                    onClose={() => setModalOpen(null)}
                    type="regularDaysWorkingHrs"
                    value={formData.regularDaysWorkingHrs}
                    onChange={handleWorkingTimeChange}
                  />

                </div>

                <div className="px-3 sm:px-6">
                  <span
                    onClick={() => setModalOpen('certain')}
                    className="py-4 px-4 flex text-sm items-center cursor-pointer gap-3 bg-secondary text-white font-medium opacity-80 hover:opacity-100 rounded-xl"
                  >
                    <span>Working Hours Certain Days</span>
                  </span>
                  <WorkingTimeModal
                    open={modalOpen === 'certain'}
                    onClose={() => setModalOpen(null)}
                    type="certainDaysWorkingHrs"
                    value={formData.certainDaysWorkingHrs}
                    onChange={handleWorkingTimeChange}
                  />
                </div>
              </div>
              <div className="col-span-12 flex flex-col sm:flex-row justify-between gap-4 sm:gap-8">
                <div className='w-full sm:w-1/3'>
                  <label htmlFor="street" className={labelStyle}>
                    Street <span className="text-red-500 ml-1">*</span>
                  </label>
                  <input
                    type="text"
                    name="street"
                    required={true}
                    id="street"
                    className={styles}
                    placeholder="Street"
                    value={formData.street}
                    onChange={handleChange}
                  />
                  {/* {errors.street && (
                    <p className="text-red-500 text-xs mt-1">{errors.street}</p>
                  )} */}
                </div>
                <div className='w-full sm:w-1/3'>
                  <label htmlFor="zipcode" className={labelStyle}>
                    Zip Code <span className="text-red-500 ml-1">*</span>
                  </label>
                  <input
                    type="text"
                    name="zipcode"
                    required={true}
                    id="zipcode"
                    className={styles}
                    placeholder="Zip Code"
                    value={formData.zipcode}
                    onChange={handleChange}
                  />
                  {/* {errors.zipcode && (
                    <p className="text-red-500 text-xs mt-1">{errors.zipcode}</p>
                  )} */}
                </div>
                <div className='w-full sm:w-1/3'>
                  <label htmlFor="city" className={labelStyle}>
                    City <span className="text-red-500 ml-1">*</span>
                  </label>
                  <input
                    type="text"
                    name="city"
                    required={true}
                    id="city"
                    className={styles}
                    placeholder="City"
                    value={formData.city}
                    onChange={handleChange}
                  />
                  {/* {errors.city && (
                    <p className="text-red-500 text-xs mt-1">{errors.city}</p>
                  )} */}
                </div>
              </div>
            </div>
            <div className="grid grid-cols-12 gap-x-4 sm:gap-x-8 gap-y-7 mt-4">
              <div className="col-span-12 lg:col-span-8">
                <label htmlFor="notes" className={labelStyle}>
                  Notes
                </label>
                <textarea
                  type="textarea"
                  name="notes"
                  id="notes"
                  className={styles}
                  placeholder="Notes"
                  value={formData.notes}
                  onChange={handleChange}
                />
                {errors.notes && (
                  <p className="text-red-500 text-xs mt-1">{errors.notes}</p>
                )}
              </div>
            </div>
            <div className="pr-0 sm:pr-4 flex items-center justify-center sm:justify-end mt-[20px]">
              <button
                type="submit"
                disabled={buttonDisabled}
                className={`py-3 px-8 sm:px-20 flex text-sm items-center gap-3 bg-secondary text-white font-medium opacity-80 hover:opacity-100 rounded-xl ${loading ? 'opacity-80' : ''
                  }`}
              >
                <span>{id ? 'Update' : 'Add'}</span>
                {loading && (
                  <Box sx={{ display: 'flex' }}>
                    <CircularProgress color="white" size={22} />
                  </Box>
                )}
              </button>
            </div>
          </div>
        </form>
      </div>
    </>
  );
};

export default AddNurse;































// import { useState } from 'react';
// import FileUpload from '../../components/FileUpload';
// import { apiPOST } from '../../utils/apiHelper';
// import { toast } from 'react-toastify';
// import Select from "react-select";
// import dayjs from 'dayjs';
// import 'dayjs/locale/en';
// import { LocalizationProvider, TimePicker } from '@mui/x-date-pickers';
// import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
// import { TextField } from "@mui/material";
// import CircularProgress from '@mui/material/CircularProgress';
// import Box from '@mui/material/Box';

// const initialFormData = {
//   profilePic: null,
//   fullname: '',
//   email: '',
//   role: 'nurse',
//   contactNumber: '',
//   address: '',
//   specialization: '',
//   workingDaysHours: {
//     days: [],
//     hours: {
//       start: dayjs(new Date(Date.now()).getTime()),
//       end: dayjs(new Date(Date.now()).getTime()),
//     },
//   },
//   calenderResource: false,
//   contractBase: '',
//   individualVetService: '',
//   healthInsurance: '',
//   birthDate: '',
//   licensureDetails: '',
//   divisions: '',
//   language: '',
//   certificationDocument: null,
//   documents: null,
//   notes: '',
// };

// const validationRules = {
//   fullname: {
//     regex: /^[A-Za-z\s]+$/, // Only letters and spaces allowed
//     error: 'Name should contain only letters and spaces',
//     required: true,
//   },
//   email: {
//     regex: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, // Standard email format
//     error: 'Enter a valid email address',
//     required: true,
//   },
//   contactNumber: {
//     regex: /^[+]?[\d]{10,15}$/, // 10 to 15 digits, optional leading "+"
//     error:
//       'Contact number must be between 10-15 digits (only numbers and + allowed)',
//     required: true,
//   },
//   address: {
//     minLength: 5,
//     error: 'Address must be at least 5 characters long',
//     required: true,
//   },
//   specialization: {
//     required: true,
//     error: 'Specialization is required',
//   },
//   workingHours: {
//     required: true,
//     error: 'Working hours are required',
//   },
//   // calenderResource: {
//   //   required: true,
//   //   error: "Calendar resource is required"
//   // },
//   contractBase: {
//     required: true,
//     error: 'Contract base is required',
//   },
//   // documents: {
//   //   required: true,
//   //   error: "Upload at least one document"
//   // },
//   licensureDetails: {
//     regex: /^[A-Za-z0-9\s-]+$/, // Letters, numbers, spaces, and hyphens
//     error: 'License should contain only letters, numbers, spaces, or hyphens',
//     required: true,
//   },
//   language: {
//     regex: /^[A-Za-z\s,]+$/, // Comma-separated list of languages
//     error: 'Enter valid languages separated by commas',
//     required: false,
//   },
// };

// const AddNurse = () => {
//   const [formData, setFormData] = useState(initialFormData);

//   const [loading, setLoading] = useState(false);

//   const [buttonDisabled, setButtonDisabled] = useState(false);

//   const [errors, setErrors] = useState({});

//   const validateInput = (name, value) => {
//     if (typeof value !== 'string') {
//       value = value ? String(value) : '';
//     }

//     const rule = validationRules[name];

//     if (rule) {
//       if (rule.required && !value?.trim()) return 'This field is required';
//       if (rule.regex && !rule.regex.test(value)) return rule.error;
//       if (rule.minLength && value.length < rule.minLength) return rule.error;
//     }

//     return '';
//   };

//   const validateForm = () => {
//     let newErrors = {};

//     Object.keys(formData).forEach((key) => {
//       const error = validateInput(key, formData[key]);
//       if (error) newErrors[key] = error;
//     });

//     setErrors(newErrors);

//     return Object.keys(newErrors).length === 0;
//   };

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData({ ...formData, [name]: value });

//     // Validate on change
//     const errorMsg = validateInput(name, value);
//     setErrors((prev) => ({ ...prev, [name]: errorMsg }));
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       setLoading(true);
//       setButtonDisabled(true);
//       const isValid = validateForm();

//       if (!isValid) return toast.error('Please fill mandatory fields!');

//       const response = await apiPOST('/vet/add-vetDetails', formData);

//       if (response.status === 201) {
//         toast.success('Nurse added successfully');
//         setFormData(initialFormData);
//         setErrors({});
//       } else {
//         toast.error(response?.data?.data || 'Failed to add Nurse');
//       }
//     } catch (error) {
//       console.error('Error:', error);
//       toast.error('Error while saving the Nurse details!');
//     } finally {
//       setLoading(false);
//       setButtonDisabled(false);
//     }
//   };

//   const [value, setValue] = useState(dayjs());

//   const weekDays = [
//     { value: 'Monday', label: 'Monday' },
//     { value: 'Tuesday', label: 'Tuesday' },
//     { value: 'Wednesday', label: 'Wednesday' },
//     { value: 'Thursday', label: 'Thursday' },
//     { value: 'Friday', label: 'Friday' },
//     { value: 'Saturday', label: 'Saturday' },
//     { value: 'Sunday', label: 'Sunday' },
//   ];

//   // Handle weekday selection change
//   const handleWeekdayChange = (selectedOptions) => {
//     setFormData((prev) => ({
//       ...prev,
//       workingDaysHours: {
//         ...prev.workingDaysHours,
//         days: selectedOptions.map((option) => option.value),
//       },
//     }));
//   };

//   const handleTimeChange = (field, newValue) => {
//     if (newValue) {
//       setFormData((prev) => ({
//         ...prev,
//         workingDaysHours: {
//           ...prev.workingDaysHours,
//           hours: {
//             ...prev.workingDaysHours.hours,
//             [field]: newValue.toISOString(), // Convert to ISO 8601 format
//           },
//         },
//       }));
//     }
//   };

//   const styles =
//     'w-full py-2 px-2 rounded-[10px] bg-white text-textsecondary text-sm border-[1.5px] border-[#F2F2F6]  outline-none focus:ring-2 focus:ring-secondary2 mt-[6px]';
//   const labelStyle = 'text-sm text-black font-medium';

//   return (
//     <>
//       <div className="p-6 bg-primary pt-0 pb-[22px]">
//         <form onSubmit={handleSubmit}>
//           <div className="bg-white p-[22px] rounded-[12px] mt-6">
//             <div className="grid grid-cols-12 gap-x-8 gap-y-7">
//               <div className="col-span-4">
//                 <FileUpload
//                   title="Profile Picture"
//                   onFileSelect={(file) =>
//                     setFormData({ ...formData, profilePic: file })
//                   }
//                   error={errors.profilePic}
//                 />
//               </div>
//               <div className="col-span-8 grid grid-cols-2 gap-x-6">
//                 {[
//                   {
//                     name: 'fullname',
//                     label: 'Full Name',
//                     type: 'text',
//                     required: true,
//                   },
//                   {
//                     name: 'contactNumber',
//                     label: 'Contact Number',
//                     type: 'text',
//                     required: true,
//                   },
//                   {
//                     name: 'email',
//                     label: 'Email Address',
//                     type: 'email',
//                     required: true,
//                   },
//                   {
//                     name: 'specialization',
//                     label: 'Specialization',
//                     type: 'text',
//                     required: true,
//                   },
//                   {
//                     name: 'language',
//                     label: 'Language',
//                     type: 'text',
//                     required: true,
//                   },
//                   {
//                     name: 'calenderResource',
//                     label: 'Calendar Resource (y/n)',
//                     type: 'checkbox',
//                   }, // Added checkbox
//                 ].map(({ name, label, type, required }) => (
//                   <div key={name}>
//                     <label htmlFor={name} className={labelStyle}>
//                       {label}
//                       {required && <span className="text-red-500 ml-1">*</span>}
//                     </label>
//                     {type === 'checkbox' ? (
//                       <input
//                         type="checkbox"
//                         name={name}
//                         id={name}
//                         className="mt-9 ml-4"
//                         checked={formData[name] || false}
//                         onChange={(e) =>
//                           setFormData({ ...formData, [name]: e.target.checked })
//                         }
//                       />
//                     ) : (
//                       <input
//                         type={type}
//                         name={name}
//                         id={name}
//                         required={required || false}
//                         className={styles}
//                         placeholder={label}
//                         value={formData[name]}
//                         onChange={handleChange}
//                       />
//                     )}
//                     {errors[name] && (
//                       <p className="text-red-500 text-xs mt-1">
//                         {errors[name]}
//                       </p>
//                     )}
//                   </div>
//                 ))}
//               </div>
//             </div>

//             <div className="grid grid-cols-3 gap-x-6 gap-y-4 mt-[22px]">
//               {[
//                 {
//                   name: 'contractBase',
//                   label: 'Contract Base',
//                   required: true,
//                 },
//                 {
//                   name: 'individualVetService',
//                   label: 'Individual Vet Services',
//                 },
//                 { name: 'healthInsurance', label: 'Health Insurance' },
//                 {
//                   name: 'birthDate',
//                   label: 'Birthday',
//                   type: 'date',
//                   required: true,
//                 },
//                 {
//                   name: 'licensureDetails',
//                   label: 'Licensure (State/Country & License Number)',
//                   required: true,
//                 },
//                 { name: 'divisions', label: 'Divisions' },
//               ].map(({ name, label, type, required }) => (
//                 <div key={name}>
//                   <label htmlFor={name} className={labelStyle}>
//                     {label}
//                     {required && <span className="text-red-500 ml-1">*</span>}
//                   </label>
//                   <input
//                     type={type || 'text'}
//                     name={name}
//                     id={name}
//                     required={required || false}
//                     className={styles}
//                     placeholder={label}
//                     value={formData[name]}
//                     onChange={handleChange}
//                   />
//                   {errors[name] && (
//                     <p className="text-red-500 text-xs mt-1">{errors[name]}</p>
//                   )}
//                 </div>
//               ))}
//             </div>
//             <div className="grid grid-cols-12 gap-x-8 gap-y-7 mt-7">
//               <div className="col-span-8 grid grid-cols-2 gap-x-8">
//                 <FileUpload
//                   title="Upload Certification"
//                   onFileSelect={(file) =>
//                     setFormData({ ...formData, certificationDocument: file })
//                   }
//                   error={errors.certificationDocument}
//                 />
//                 <FileUpload
//                   title="Upload Documents"
//                   onFileSelect={(file) =>
//                     setFormData({ ...formData, documents: file })
//                   }
//                   error={errors.documents}
//                 />
//               </div>
//               <div className="col-span-4">
//                 <label
//                   htmlFor="workingDays"
//                   className="block font-medium text-sm mb-2"
//                 >
//                   General Working Days
//                   <span className="text-red-500 ml-1">*</span>:
//                 </label>
//                 <Select
//                   id="workingDays"
//                   options={weekDays}
//                   isMulti
//                   required={true}
//                   className="w-full z-10 text-sm"
//                   classNamePrefix="react-select"
//                   value={weekDays.filter((day) =>
//                     formData.workingDaysHours.days.includes(day.value),
//                   )}
//                   onChange={handleWeekdayChange}
//                 />
//                 <label className="block font-medium text-sm mt-4">
//                   Working Hours:
//                 </label>
//                 <div className="flex gap-2 mt-4">
//                   <LocalizationProvider dateAdapter={AdapterDayjs}>
//                     <TimePicker
//                       label="Start Time"
//                       className="text-sm"
//                       value={
//                         formData.workingDaysHours.hours.start
//                           ? dayjs(formData.workingDaysHours.hours.start)
//                           : null
//                       }
//                       onChange={(newValue) =>
//                         handleTimeChange('start', newValue)
//                       }
//                       ampm={
//                         new Intl.DateTimeFormat().resolvedOptions()
//                           .hourCycle === 'h12'
//                       }
//                       renderInput={(params) => <TextField {...params} />}
//                     />
//                     <TimePicker
//                       label="End Time"
//                       className="text-sm"
//                       value={
//                         formData.workingDaysHours.hours.end
//                           ? dayjs(formData.workingDaysHours.hours.end)
//                           : null
//                       }
//                       onChange={(newValue) => handleTimeChange('end', newValue)}
//                       ampm={
//                         new Intl.DateTimeFormat().resolvedOptions()
//                           .hourCycle === 'h12'
//                       }
//                       renderInput={(params) => <TextField {...params} />}
//                     />
//                   </LocalizationProvider>
//                 </div>
//               </div>
//               <div className="col-span-8">
//                 <label htmlFor="address" className={labelStyle}>
//                   Address<span className="text-red-500 ml-1">*</span>:
//                 </label>
//                 <input
//                   type="text"
//                   name="address"
//                   required={true}
//                   id="address"
//                   className={styles}
//                   placeholder="Address"
//                   value={formData.address}
//                   onChange={handleChange}
//                 />
//                 {errors.address && (
//                   <p className="text-red-500 text-xs mt-1">{errors.address}</p>
//                 )}
//               </div>
//             </div>
//             <div className="grid grid-cols-12 gap-x-8 gap-y-7 mt-4">
//               <div className="col-span-8">
//                 <label htmlFor="notes" className={labelStyle}>
//                   Notes:
//                 </label>
//                 <textarea
//                   type="textarea"
//                   name="notes"
//                   id="notes"
//                   className={styles}
//                   placeholder="Notes"
//                   value={formData.notes}
//                   onChange={handleChange}
//                 />
//                 {errors.notes && (
//                   <p className="text-red-500 text-xs mt-1">{errors.notes}</p>
//                 )}
//               </div>
//             </div>
//             <div className="pr-4 flex items-center justify-end mt-[20px]">
//               <button
//                 type="submit"
//                 disabled={buttonDisabled}
//                 className={`py-3 px-20 flex text-sm items-center gap-3 bg-secondary text-white font-medium opacity-80 hover:opacity-100 rounded-xl ${
//                   loading ? 'opacity-80' : ''
//                 }`}
//               >
//                 <span>Add</span>
//                 {loading && (
//                   <Box sx={{ display: 'flex' }}>
//                     <CircularProgress color="white" size={22} />
//                   </Box>
//                 )}
//               </button>
//             </div>
//           </div>
//         </form>
//       </div>
//     </>
//   );
// };

// export default AddNurse;
