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

const initialFormData = {
  profilePic: null,
  fullname: '',
  email: '',
  role: 'vet',
  contactNumber: '',
  address: '',
  specialization: '',
  workingDaysHours: {
    days: [],
    hours: {
      start: dayjs(new Date(Date.now()).getTime()),
      end: dayjs(new Date(Date.now()).getTime()),
    },
  },
  calenderResource: false,
  contractBase: '',
  individualVetService: '',
  healthInsurance: '',
  birthDate: '',
  licensureDetails: '',
  divisions: '',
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
    regex: /^[A-Za-z0-9\s-]+$/,
    error: 'License should contain only letters, numbers, spaces, or hyphens',
    required: true,
  },
  language: {
    regex: /^[A-Za-z\s,]+$/,
    error: 'Enter valid languages separated by commas',
    required: false,
  },
  birthDate: {
    validate: (value) => {
      if (!value) return 'Birth date is required';
      const birthDate = new Date(value);
      const today = new Date();
      let age = today.getFullYear() - birthDate.getFullYear();
      const monthDiff = today.getMonth() - birthDate.getMonth();
      if (
        monthDiff < 0 ||
        (monthDiff === 0 && today.getDate() < birthDate.getDate())
      ) {
        age--;
      }
      return age >= 18 || 'Must be at least 18 years old';
    },
    required: true,
    error: 'Must be at least 18 years old',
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
      if (rule.validate) {
        const validationResult = rule.validate(value);
        if (validationResult !== true) return validationResult;
      }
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

  const weekDays = [
    { value: 'Monday', label: 'Monday' },
    { value: 'Tuesday', label: 'Tuesday' },
    { value: 'Wednesday', label: 'Wednesday' },
    { value: 'Thursday', label: 'Thursday' },
    { value: 'Friday', label: 'Friday' },
    { value: 'Saturday', label: 'Saturday' },
    { value: 'Sunday', label: 'Sunday' },
  ];

  // Handle weekday selection change
  const handleWeekdayChange = (selectedOptions) => {
    setFormData((prev) => ({
      ...prev,
      workingDaysHours: {
        ...prev.workingDaysHours,
        days: selectedOptions.map((option) => option.value),
      },
    }));
  };

  const handleTimeChange = (field, newValue) => {
    if (newValue) {
      setFormData((prev) => ({
        ...prev,
        workingDaysHours: {
          ...prev.workingDaysHours,
          hours: {
            ...prev.workingDaysHours.hours,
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
          <div className="bg-white p-[22px] rounded-[12px]">
            <div className="grid grid-cols-12 gap-x-8 gap-y-7">
              <div className="col-span-4">
                <FileUpload
                  title="Profile Picture"
                  onFileSelect={(file) =>
                    setFormData({ ...formData, profilePic: file })
                  }
                  error={errors.profilePic}
                />
              </div>
              <div className="col-span-8 grid grid-cols-2 gap-x-6">
                {[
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
                    name: 'calenderResource',
                    label: 'Calendar Resource (y/n)',
                    type: 'checkbox',
                  }, // Added checkbox
                ].map(({ name, label, type, required }) => (
                  <div key={name}>
                    <label htmlFor={name} className={labelStyle}>
                      {label}
                      {required && <span className="text-red-500 ml-1">*</span>}
                      :
                    </label>
                    {type === 'checkbox' ? (
                      <input
                        type="checkbox"
                        name={name}
                        id={name}
                        className="mt-9 ml-4"
                        checked={formData[name] || false}
                        onChange={(e) =>
                          setFormData({ ...formData, [name]: e.target.checked })
                        }
                      />
                    ) : (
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
                  name: 'contractBase',
                  label: 'Contract Base',
                  required: true,
                },
                {
                  name: 'individualVetService',
                  label: 'Individual Vet Services',
                },
                { name: 'healthInsurance', label: 'Health Insurance' },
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
                { name: 'divisions', label: 'Divisions' },
              ].map(({ name, label, type, required }) => (
                <div key={name}>
                  <label htmlFor={name} className={labelStyle}>
                    {label}
                    {required && <span className="text-red-500 ml-1">*</span>}:
                  </label>
                  <input
                    type={type || 'text'}
                    name={name}
                    id={name}
                    required={required || false}
                    className={styles}
                    placeholder={label}
                    value={formData[name]}
                    onChange={handleChange}
                  />
                  {errors[name] && (
                    <p className="text-red-500 text-xs mt-1">{errors[name]}</p>
                  )}
                </div>
              ))}
            </div>
            <div className="grid grid-cols-12 gap-x-8 gap-y-7 mt-7">
              <div className="col-span-8 grid grid-cols-2 gap-x-8">
                <FileUpload
                  title="Upload Certification"
                  onFileSelect={(file) =>
                    setFormData({ ...formData, certificationDocument: file })
                  }
                  error={errors.certificationDocument}
                />
                <FileUpload
                  title="Upload Documents"
                  onFileSelect={(file) =>
                    setFormData({ ...formData, documents: file })
                  }
                  error={errors.documents}
                />
              </div>
              <div className="col-span-4">
                <label
                  htmlFor="workingDays"
                  className="block font-medium text-sm mb-2"
                >
                  General Working Days
                  <span className="text-red-500 ml-1">*</span>:
                </label>
                <Select
                  id="workingDays"
                  options={weekDays}
                  isMulti
                  required={true}
                  className="w-full z-10 text-sm"
                  classNamePrefix="react-select"
                  value={weekDays.filter((day) =>
                    formData.workingDaysHours.days.includes(day.value),
                  )}
                  onChange={handleWeekdayChange}
                />
                <label className="block font-medium text-sm mt-4">
                  Working Hours:
                </label>
                <div className="flex gap-2 mt-4">
                  <LocalizationProvider dateAdapter={AdapterDayjs}>
                    <TimePicker
                      label="Start Time"
                      className="text-sm"
                      value={
                        formData.workingDaysHours.hours.start
                          ? dayjs(formData.workingDaysHours.hours.start)
                          : null
                      }
                      onChange={(newValue) =>
                        handleTimeChange('start', newValue)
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
                        formData.workingDaysHours.hours.end
                          ? dayjs(formData.workingDaysHours.hours.end)
                          : null
                      }
                      onChange={(newValue) => handleTimeChange('end', newValue)}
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
                  Address <span className="text-red-500 ml-1">*</span>:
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
                  Notes:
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
                className={`py-3 px-20 flex text-sm items-center gap-3 bg-secondary text-white font-medium opacity-80 hover:opacity-100 rounded-xl ${
                  loading ? 'opacity-80' : ''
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
