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
import { useParams } from 'react-router-dom';
import FileUploadToAWS from '../../components/FileUploadToAWS/index.jsx';

const initialFormData = {
  profilePic: null,
  title: '',
  fullname: '',
  email: '',
  role: 'vet',
  contactNumber: '',
  gender: '',
  address: '',
  specialization: '',
  genWorkingDaysHours: {
    days: [],
    hours: {
      start: dayjs(new Date()),
      end: dayjs(new Date()),
    },
  },
  regWorkingDaysHours: {
    days: [],
    hours: {
      start: dayjs(new Date()),
      end: dayjs(new Date()),
    },
  },
  specWorkingDaysHours: {
    days: [],
    hours: {
      start: dayjs(new Date()),
      end: dayjs(new Date()),
    },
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
  bankDetails: '',
  assignedLocation: '',
  workingHoursPerWeek: '',
  salaryOrHourlyRate: '',
  vacationEntitlement: '',
  trialPeriodEnd: '',
  contractStartDate: null,
  contractEndDate: null,
  pensionScheme: '',
  language: '',
  certificationDocument: null,
  documents: null,
  notes: '',
};

const validationRules = {
  fullname: {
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
  address: {
    minLength: 5,
    error: 'Address must be at least 5 characters long',
    required: true,
  },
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
  licensureDetails: {
    regex: /^[A-Za-z0-9\s-]+$/, // Letters, numbers, spaces, and hyphens
    error: 'License should contain only letters, numbers, spaces, or hyphens',
    required: true,
  },
  language: {
    regex: /^[A-Za-z\s,]+$/, // Comma-separated list of languages
    error: 'Enter valid languages separated by commas',
    required: false,
  },
};

const AddVets = () => {
  const { id } = useParams();

  const [formData, setFormData] = useState(initialFormData);

  const [loading, setLoading] = useState(false);

  const [buttonDisabled, setButtonDisabled] = useState(false);

  const [errors, setErrors] = useState({});

  const getVetById = async (id) => {
    try {
      const response = await apiGET(`/vet/get-vet-by-id/${id}`);

      if (response.status == 200) {
        const data = response.data.data;
        setFormData({
          profilePic: data.profilePic || null,
          title: data.title || '',
          fullname: data.fullname || '',
          email: data.email || '',
          role: data.role || 'vet',
          contactNumber: data.contactNumber || '',
          gender: data.gender || '',
          address: data.address || '',
          specialization: data.specialization || '',
          genWorkingDaysHours: {
            days: data.genWorkingDaysHours?.days || [],
            hours: {
              start: dayjs(data.genWorkingDaysHours?.hours?.start || new Date()),
              end: dayjs(data.genWkingDaysHours?.hours?.end || new Date()),
            },
          },
          regWorkingDaysHours: {
            days: data.regWorkingDaysHours?.days || [],
            hours: {
              start: dayjs(data.regWorkingDaysHours?.hours?.start || new Date()),
              end: dayjs(data.regWorkingDaysHours?.hours?.end || new Date()),
            },
          },
          specWorkingDaysHours: {
            days: data.specWorkingDaysHours?.days || [],
            hours: {
              start: dayjs(data.specWorkingDaysHours?.hours?.start || new Date()),
              end: dayjs(data.specWorkingDaysHours?.hours?.end || new Date()),
            },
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
          bankDetails: data.bankDetails || '',
          assignedLocation: data.assignedLocation || '',
          workingHoursPerWeek: data.workingHoursPerWeek || '',
          salaryOrHourlyRate: data.salaryOrHourlyRate || '',
          vacationEntitlement: data.vacationEntitlement || '',
          trialPeriodEnd: data.trialPeriodEnd || '',
          contractStartDate: data.contractStartDate || null,
          contractEndDate: data.contractEndDate || null,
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

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      setButtonDisabled(true);
      const isValid = validateForm();

      if (!isValid) return toast.error('Please fill mandatory fields!');

      if (id) {
        const response = await apiPOST(
          `/vet/update-vetDetails/${id}`,
          formData,
        );
        console.log(response);
        console.log(response.status);

        if (response.status === 200) {
          toast.success('Vet updated successfully');
          getVetById(id);
          setErrors({});
        } else {
          toast.error(response?.data?.data || 'Failed to update vet');
        }
      } else {
        const response = await apiPOST('/vet/add-vetDetails', formData);
        console.log(response);

        if (response.status === 201) {
          toast.success('Vet added successfully');
          setFormData(initialFormData);
          setErrors({});
        } else {
          toast.error(response?.data?.data || 'Failed to add vet');
        }
      }
    } catch (error) {
      console.error('Error:', error);
      toast.error('Error while saving the vet details!');
    } finally {
      setLoading(false);
      setButtonDisabled(false);
    }
  };

  const [value, setValue] = useState(dayjs());

  const generalWeekDays = [
    { value: 'Monday', label: 'Monday' },
    { value: 'Tuesday', label: 'Tuesday' },
    { value: 'Wednesday', label: 'Wednesday' },
    { value: 'Thursday', label: 'Thursday' },
    { value: 'Friday', label: 'Friday' },
    { value: 'Saturday', label: 'Saturday' },
    { value: 'Sunday', label: 'Sunday' },
  ];

  const regularWeekDays = [
    { value: 'Monday', label: 'Monday' },
    { value: 'Tuesday', label: 'Tuesday' },
    { value: 'Wednesday', label: 'Wednesday' },
    { value: 'Thursday', label: 'Thursday' },
    { value: 'Friday', label: 'Friday' },
    { value: 'Saturday', label: 'Saturday' },
    { value: 'Sunday', label: 'Sunday' },
  ];

  const specificWeekDays = [
    { value: 'Monday', label: 'Monday' },
    { value: 'Tuesday', label: 'Tuesday' },
    { value: 'Wednesday', label: 'Wednesday' },
    { value: 'Thursday', label: 'Thursday' },
    { value: 'Friday', label: 'Friday' },
    { value: 'Saturday', label: 'Saturday' },
    { value: 'Sunday', label: 'Sunday' },
  ];

  // Handle weekday selection change
  const handleGenWeekdayChange = (selectedOptions) => {
    setFormData((prev) => ({
      ...prev,
      genWorkingDaysHours: {
        ...prev.genWorkingDaysHours,
        days: selectedOptions.map((option) => option.value),
      },
    }));
  };

  const handleRegWeekdayChange = (selectedOptions) => {
    setFormData((prev) => ({
      ...prev,
      regWorkingDaysHours: {
        ...prev.regWorkingDaysHours,
        days: selectedOptions.map((option) => option.value),
      },
    }));
  };

  const handleSpecWeekdayChange = (selectedOptions) => {
    setFormData((prev) => ({
      ...prev,
      specWorkingDaysHours: {
        ...prev.specWorkingDaysHours,
        days: selectedOptions.map((option) => option.value),
      },
    }));
  };

  const handleGenTimeChange = (field, newValue) => {
    if (newValue) {
      setFormData((prev) => ({
        ...prev,
        genWorkingDaysHours: {
          ...prev.genWorkingDaysHours,
          hours: {
            ...prev.genWorkingDaysHours.hours,
            [field]: newValue.toISOString(), // Convert to ISO 8601 format
          },
        },
      }));
    }
  };
  const handleRegTimeChange = (field, newValue) => {
    if (newValue) {
      setFormData((prev) => ({
        ...prev,
        regWorkingDaysHours: {
          ...prev.regWorkingDaysHours,
          hours: {
            ...prev.regWorkingDaysHours.hours,
            [field]: newValue.toISOString(), // Convert to ISO 8601 format
          },
        },
      }));
    }
  };
  const handleSpecTimeChange = (field, newValue) => {
    if (newValue) {
      setFormData((prev) => ({
        ...prev,
        specWorkingDaysHours: {
          ...prev.specWorkingDaysHours,
          hours: {
            ...prev.specWorkingDaysHours.hours,
            [field]: newValue.toISOString(), // Convert to ISO 8601 format
          },
        },
      }));
    }
  };

  useEffect(() => {
    if (id) {
      getVetById(id);
    }
  }, []);

  const styles =
    'w-full py-2 px-2 rounded-[10px] bg-white text-textsecondary text-sm border-[1.5px] border-[#F2F2F6]  outline-none focus:ring-2 focus:ring-secondary2 mt-[6px]';
  const labelStyle = 'text-sm text-black font-medium';

  return (
    <>
      <div className="p-6 bg-primary pt-0 pb-[22px]">
        <form onSubmit={handleSubmit}>
          <div className="bg-white p-[22px] rounded-[12px] mt-6">
            <div className="grid grid-cols-12 gap-x-8 gap-y-7">
              <div className="col-span-4">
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
              <div className="col-span-8 grid grid-cols-2 gap-x-6">
                {[
                  {
                    name: 'title',
                    label: 'Title',
                    type: 'select',
                    required: false,
                    options: ['Dr.', 'Dr. Med.', 'Vet.', 'PhD', 'Dipl. ACVS', 'Dipl. ECVS'],
                  },
                  {
                    name: 'fullname',
                    label: 'Full Name',
                    type: 'text',
                    required: true,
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
                    label: 'Calendar Resource (y/n)',
                    type: 'checkbox',
                  }, // Added checkbox
                ].map(({ name, label, type, required, options }) => (
                  <div key={name}>
                    <label htmlFor={name} className={labelStyle}>
                      {label}
                      {required && <span className="text-red-500 ml-1">*</span>}
                    </label>
                    {type === 'checkbox' ? (
                      <>
                        <input
                          type="checkbox"
                          name={name}
                          id={name}
                          className="mt-7 ml-4"
                          checked={formData[name] || false}
                          onChange={(e) =>
                            setFormData({ ...formData, [name]: e.target.checked })
                          }
                        />
                        {formData[name] && (
                          <div className="mt-1">
                            <label htmlFor="onlineVisible" className={labelStyle}>Online Visible (y/n)</label>
                            <input
                              type="checkbox"
                              id="onlineVisible"
                              className='ml-14'
                              name="onlineVisible"
                              checked={formData.onlineVisible || false}
                              onChange={(e) =>
                                setFormData({ ...formData, onlineVisible: e.target.checked })
                              }
                            />
                          </div>
                        )}
                      </>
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

            <div className="grid grid-cols-3 gap-x-6 gap-y-4 mt-[22px]">
              {[

                {
                  name: 'individualVetService',
                  label: 'Individual Vet Services',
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
                  required: true,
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
                  name: 'bankDetails',
                  label: 'Bank Details (IBAN/BIC)',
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
                  </label>
                  <input
                    type={type || 'text'}
                    name={name}
                    id={name}
                    required={required || false}
                    className={styles}
                    placeholder={label}
                    value={
                      type === 'date' && formData[name]
                        ? new Date(formData[name]).toISOString().split('T')[0]
                        : formData[name] || ''
                    }

                    onChange={handleChange}
                  />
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
            <div className="grid grid-cols-12 gap-x-8 gap-y-7 mt-7">
              <div className="col-span-8 grid grid-cols-2 gap-x-8 relative z-0">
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
              <div className="col-span-4 relative z-0 -mt-24">
                <label
                  htmlFor="generalWorkingDays"
                  className="block font-medium text-sm mb-2"
                >
                  General Working Days
                  <span className="text-red-500 ml-1">*</span>
                </label>
                <Select
                  id="generalWorkingDays"
                  options={generalWeekDays}
                  isMulti
                  required={true}
                  className="w-full z-30 text-sm"
                  classNamePrefix="react-select"
                  value={generalWeekDays.filter((day) =>
                    formData.genWorkingDaysHours.days.includes(day.value),
                  )}
                  onChange={handleGenWeekdayChange}
                />
                <label
                  htmlFor="regularWorkingDays"
                  className="block font-medium text-sm my-2"
                >
                  Regular Working Days
                  <span className="text-red-500 ml-1">*</span>
                </label>
                <Select
                  id="regularWorkingDays"
                  options={regularWeekDays}
                  isMulti
                  required={true}
                  className="w-full z-20 text-sm"
                  classNamePrefix="react-select"
                  value={regularWeekDays.filter((day) =>
                    formData.regWorkingDaysHours.days.includes(day.value),
                  )}
                  onChange={handleRegWeekdayChange}
                />
                <label
                  htmlFor="specificWorkingDays"
                  className="block font-medium text-sm my-2"
                >
                  Specific Working Days
                  <span className="text-red-500 ml-1">*</span>
                </label>
                <Select
                  id="regularWorkingDays"
                  options={specificWeekDays}
                  isMulti
                  required={true}
                  className="w-full z-10 text-sm"
                  classNamePrefix="react-select"
                  value={specificWeekDays.filter((day) =>
                    formData.specWorkingDaysHours.days.includes(day.value),
                  )}
                  onChange={handleSpecWeekdayChange}
                />
                {/* <Select
                  id="specificWorkingDays"
                  options={weekDays}
                  isMulti
                  required={true}
                  className="w-full text-sm"
                  classNamePrefix="react-select"
                  value={weekDays.filter((day) =>
                    formData.workingDaysHours.days.includes(day.value),
                  )}
                  onChange={handleWeekdayChange}
                  menuPortalTarget={document.body}
                  styles={{
                    menuPortal: (base) => ({ ...base, zIndex: 9999 }),
                    menu: (base) => ({ ...base, zIndex: 9999 }),
                  }}
                /> */}

                <label className="block font-medium text-sm mt-4">
                  Working Hours:
                </label>
                <div className="flex gap-2 mt-4">
                  <LocalizationProvider dateAdapter={AdapterDayjs}>
                    <TimePicker
                      label="Start Time"
                      className="text-sm"
                      value={
                        formData.genWorkingDaysHours.hours.start
                          ? dayjs(formData.genWorkingDaysHours.hours.start)
                          : null
                      }
                      onChange={(newValue) =>
                        handleGenTimeChange('start', newValue)
                      }
                      ampm={
                        new Intl.DateTimeFormat().resolvedOptions()
                          .hourCycle === 'h12'
                      }
                      renderInput={(params) => <TextField {...params} />}
                    />
                    <TimePicker
                      label="End Time"
                      className="text-sm"
                      value={
                        formData.genWorkingDaysHours.hours.end
                          ? dayjs(formData.genWorkingDaysHours.hours.end)
                          : null
                      }
                      onChange={(newValue) => handleGenTimeChange('end', newValue)}
                      ampm={
                        new Intl.DateTimeFormat().resolvedOptions()
                          .hourCycle === 'h12'
                      }
                      renderInput={(params) => <TextField {...params} />}
                    />
                  </LocalizationProvider>
                </div>
              </div>
              <div className="col-span-8">
                <label htmlFor="address" className={labelStyle}>
                  Address <span className="text-red-500 ml-1">*</span>
                </label>
                <input
                  type="text"
                  name="address"
                  required={true}
                  id="address"
                  className={styles}
                  placeholder="Address"
                  value={formData.address}
                  onChange={handleChange}
                />
                {errors.address && (
                  <p className="text-red-500 text-xs mt-1">{errors.address}</p>
                )}
              </div>
            </div>
            <div className="grid grid-cols-12 gap-x-8 gap-y-7 mt-4">
              <div className="col-span-8">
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
            <div className="pr-4 flex items-center justify-end mt-[20px]">
              <button
                type="submit"
                disabled={buttonDisabled}
                className={`py-3 px-20 flex text-sm items-center gap-3 bg-secondary text-white font-medium opacity-80 hover:opacity-100 rounded-xl ${loading ? 'opacity-80' : ''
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

export default AddVets;
