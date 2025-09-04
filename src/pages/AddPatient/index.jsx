import { useEffect, useRef, useState } from 'react';
import uploadIcon from '../../images/icon/upload.svg';
import arrowDown from '../../images/icon/arrow_down.svg';
import { apiGET, apiPOST } from '../../utils/apiHelper';
import { toast } from 'react-toastify';
import CircularProgress from '@mui/material/CircularProgress';
import Box from '@mui/material/Box';
import { IoArrowBackOutline } from "react-icons/io5";
import { FiTrash2, FiEye, FiDownload, FiAlertTriangle, FiFlag, FiPlus } from "react-icons/fi";
import { useNavigate, useParams } from 'react-router-dom';
import ImportPatients from '../../components/ImportPatients';
import { uploadAssetToAWSWeb } from '../../utils/uploadAssetToAWSWeb';
import { useSelector } from 'react-redux';

const viewDocument = (document) => {
  console.log('Document object:', document);

  if (document.fileUrl) {
    window.open(document.fileUrl, '_blank');
  } else {
    console.error('No fileUrl found in document:', document);
    toast.error('Cannot view document: No file URL available');
  }
}

const downloadDocument = (document) => {
  console.log('Downloading document:', document);

  const link = document.createElement('a');
  link.href = document.fileUrl;
  link.download = document.fileName;
  link.target = '_blank';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

const initialFormData = {
  salutation: '',
  firstname: '',
  lastname: '',
  email: '',
  mobileNumber: '',
  street: '',
  city: '',
  zipCode: '',
  petName: '',
  petSpecies: '',
  petBreed: '',
  vaccinationStatus: '',
  lastVaccinated: '',
  vaccinationRecords: [],
  birthDate: '',
  weight: '',
  currentMedicines: [{ name: '', dosage: '' }],
  existingInsurance: false,
  insuranceNumber: null,
  electricChipNumber: '',
  diseasesIfAny: '',
  documents: [],
  alertFlags: '',
  clinicId: '',
  privacyPolicyAccepted: false,
  privacyPolicyTimestamp: null,
  privacyPolicyNotes: '',
  appointmentSource: 'manual',
  fitpezUserId: '',
};

const documentCategories = [
  { value: 'ultrasound', label: 'Ultrasound Images' },
  { value: 'xray', label: 'X-Rays' },
  { value: 'blood_test', label: 'Blood Test Results' },
  { value: 'referral', label: 'Referrals' },
  { value: 'clinic_records', label: 'Other Clinic Records' },
  { value: 'vaccination', label: 'Vaccination Records' },
  { value: 'prescription', label: 'Prescriptions' },
  { value: 'other', label: 'Other Documents' },
];

const formFieldsUser = [
  { name: 'firstname', label: 'First Name', type: 'text', required: true },
  { name: 'lastname', label: 'Last Name', type: 'text', required: true },
  { name: 'email', label: 'Email', type: 'email', required: false },
  { name: 'mobileNumber', label: 'Mobile Number', type: 'number', required: true },
  { name: 'street', label: 'Street / House Number', type: 'text', required: true },
  { name: 'city', label: 'City', type: 'text', required: true },
  { name: 'zipCode', label: 'Zip Code', type: 'text', required: true },
];

const formFieldsPet = [
  { name: 'petName', label: 'Pet Name', type: 'text', required: true },
  { name: 'petBreed', label: 'Pet Breed', type: 'text', required: false },
  { name: 'birthDate', label: 'Birth Date', type: 'date', required: true },
  { name: 'weight', label: 'Weight', type: 'text', required: true },
  { name: 'diseasesIfAny', label: 'Diseases (if any)', type: 'text', required: false },
  { name: 'electricChipNumber', label: 'Electro Chip Number', type: 'text', required: false },
  { name: 'clinicId', label: 'Clinic ID', type: 'text', required: false },
];

const salutationOptions = [
  { value: 'mr', label: 'Mr.' },
  { value: 'mrs', label: 'Mrs.' },
  { value: 'ms', label: 'Ms.' },
  { value: 'dr', label: 'Dr.' },
  { value: 'prof', label: 'Prof.' },
  { value: 'mx', label: 'Mx.' },
  { value: 'rev', label: 'Rev.' },
  { value: 'sir', label: 'Sir' },
  { value: 'lady', label: 'Lady' },
  { value: 'none', label: 'Prefer not to specify' },
];

const vaccinationStatusOptions = [
  { value: 'fully_vaccinated', label: 'Fully Vaccinated' },
  { value: 'partially_vaccinated', label: 'Partially Vaccinated' },
  { value: 'not_vaccinated', label: 'Not Vaccinated' },
  { value: 'unknown', label: 'Unknown' },
];

const petSpeciesOptions = [
  { value: 'dog', label: 'Dog' },
  { value: 'cat', label: 'Cat' },
  { value: 'rodent', label: 'Rodent' },
  { value: 'exotic', label: 'Exotic Species' },
  { value: 'other', label: 'Other' },
];

const AddPatient = () => {
  const { id } = useParams();
  const [formData, setFormData] = useState(initialFormData);
  const [vaccinationRecords, setVaccinationRecords] = useState([{ date: '', vaccineName: '' }]);
  const [currentMedicines, setCurrentMedicines] = useState([{ name: '', dosage: '' }]);
  const [loading, setLoading] = useState(false);
  const [buttonDisabled, setButtonDisabled] = useState(false);
  const [errors, setErrors] = useState({});

  const [uploadedDocuments, setUploadedDocuments] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [isCategoryOpen, setIsCategoryOpen] = useState(false);
  const [uploadLoading, setUploadLoading] = useState(false);
  const [documentDescription, setDocumentDescription] = useState('');

  const [isOpen, setIsOpen] = useState(false);
  const [selected, setSelected] = useState(null);
  const [selectedVaccination, setSelectedVaccination] = useState(null);
  const [isVaccinationOpen, setIsVaccinationOpen] = useState(false);
  const [showInsurance, setShowInsurance] = useState(false);
  const { user } = useSelector((state) => state.auth);

  const [selectedSpecies, setSelectedSpecies] = useState(null);
  const [isSpeciesOpen, setIsSpeciesOpen] = useState(false);

  const [privacyPolicyChecked, setPrivacyPolicyChecked] = useState(false);

  const handleMedicineChange = (index, field, value) => {
    const updatedMedicines = [...currentMedicines];
    updatedMedicines[index][field] = value;
    setCurrentMedicines(updatedMedicines);
    setFormData(prev => ({
      ...prev,
      currentMedicines: updatedMedicines
    }));
  };

  const addMedicine = () => {
    setCurrentMedicines([...currentMedicines, { name: '', dosage: '' }]);
  };

  const removeMedicine = (index) => {
    if (currentMedicines.length > 1) {
      const updatedMedicines = currentMedicines.filter((_, i) => i !== index);
      setCurrentMedicines(updatedMedicines);
      setFormData(prev => ({
        ...prev,
        currentMedicines: updatedMedicines
      }));
    }
  };

  const getMostRecentVaccination = (records) => {
    if (!records || records.length === 0) return null;
    const valid = records.filter(r => r.date && r.vaccineName);
    if (valid.length === 0) return null;
    return valid.reduce((a, b) => new Date(a.date) > new Date(b.date) ? a : b);
  };

  const isVaccinationRecent = (dateString) => {
    if (!dateString) return false;
    const vaccinationDate = new Date(dateString);
    const currentDate = new Date();
    const diffInMonths = (currentDate - vaccinationDate) / (1000 * 60 * 60 * 24 * 30.44);
    return diffInMonths <= 18;
  };

  const determineVaccinationStatus = (records) => {
    const valid = records.filter(r => r.date && r.vaccineName);
    if (!valid.length) return 'not_vaccinated';
    const mostRecent = getMostRecentVaccination(valid);
    if (mostRecent && isVaccinationRecent(mostRecent.date)) return 'fully_vaccinated';
    return 'partially_vaccinated';
  };

  const handleFileUpload = async (event) => {
    const files = Array.from(event.target.files);
    if (files.length === 0) return;

    if (!selectedCategory) {
      toast.error('Please select a document category first');
      return;
    }

    setUploadLoading(true);

    try {
      for (const file of files) {
        const signedUrl = await uploadAssetToAWSWeb(file, 'petDocument');
        const url = signedUrl.split('?')[0];
        const timestamp = new Date().toISOString();
        const documentObject = {
          id: `doc_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
          fileName: file.name,
          fileType: file.type,
          fileSize: file.size,
          category: selectedCategory,
          description: documentDescription || '',
          uploadDate: timestamp,
          fileUrl: url,
        };
        setUploadedDocuments(prev => [...prev, documentObject]);
      }
      setSelectedCategory('');
      setDocumentDescription('');
      toast.success(`${files.length} document(s) uploaded successfully`);
    } catch (error) {
      toast.error('Error uploading documents');
      console.error('Upload error:', error);
    } finally {
      setUploadLoading(false);
    }
  };

  const convertFileToBase64 = (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(reader.result);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  };

  const removeDocument = (documentId) => {
    setUploadedDocuments(prev => prev.filter(doc => doc.id !== documentId));
    toast.success('Document removed');
  };

  const viewDocument = (document) => {
    console.log(document);

    if (document.fileType === "application/pdf") {
      window.open(document.fileUrl, "_blank");
    } else {
      const newWindow = window.open();
      if (!newWindow) return;

      newWindow.document.write(`
        <html>
          <head><title>${document.fileName}</title></head>
          <body style="margin:0; display:flex; justify-content:center; align-items:center; min-height:100vh;">
            <img src="${document.fileData || document.fileUrl}" 
                 style="max-width:100%; max-height:100%; object-fit:contain;" />
          </body>
        </html>
      `);
    }
  };

  const downloadDocument = (document) => {
    const link = document.createElement('a');
    link.href = document.fileData;
    link.download = document.originalName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const groupedDocuments = uploadedDocuments.reduce((acc, doc) => {
    if (!acc[doc.category]) {
      acc[doc.category] = [];
    }
    acc[doc.category].push(doc);
    return acc;
  }, {});

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    let updatedValue = (type === 'checkbox' ? checked : value);

    if (name === 'existingInsurance') {
      setShowInsurance(value === 'true');
      updatedValue = value === 'true';
    }

    if (name === 'privacyPolicyAccepted') {
      setPrivacyPolicyChecked(checked);
      const timestamp = checked ? new Date().toISOString() : null;
      setFormData(prev => ({
        ...prev,
        [name]: checked,
        privacyPolicyTimestamp: timestamp
      }));
      return;
    }

    setFormData((prev) => ({ ...prev, [name]: updatedValue }));
  };

  const handleVaccinationRecordChange = (index, field, value) => {
    const updatedRecords = [...vaccinationRecords];
    updatedRecords[index][field] = value;
    setVaccinationRecords(updatedRecords);
    const vStatus = determineVaccinationStatus(updatedRecords);
    const vLast = getMostRecentVaccination(updatedRecords);
    setFormData(prev => ({
      ...prev,
      vaccinationRecords: updatedRecords,
      vaccinationStatus: vStatus,
      lastVaccinated: vLast ? vLast.date : ''
    }));
    setSelectedVaccination(vaccinationStatusOptions.find(opt => opt.value === vStatus));
  };

  const addVaccinationRecord = () => setVaccinationRecords([...vaccinationRecords, { date: '', vaccineName: '' }]);

  const removeVaccinationRecord = (index) => {
    if (vaccinationRecords.length > 1) {
      const updated = vaccinationRecords.filter((_, i) => i !== index);
      setVaccinationRecords(updated);
      const vStatus = determineVaccinationStatus(updated);
      const vLast = getMostRecentVaccination(updated);
      setFormData(prev => ({
        ...prev,
        vaccinationRecords: updated,
        vaccinationStatus: vStatus,
        lastVaccinated: vLast ? vLast.date : '',
      }));
      setSelectedVaccination(vaccinationStatusOptions.find(opt => opt.value === vStatus));
    }
  };

  const dropdownRef = useRef(null);
  const vaccinationDropdownRef = useRef(null);
  const categoryDropdownRef = useRef(null);
  const speciesDropdownRef = useRef(null);

  const handleOptionClick = (option) => {
    setSelected(option);
    setIsOpen(false);
    setFormData({ ...formData, salutation: option.value });
  };

  const handleVaccinationOptionClick = (option) => {
    setSelectedVaccination(option);
    setIsVaccinationOpen(false);
    setFormData({ ...formData, vaccinationStatus: option.value });
  };

  const handleSpeciesOptionClick = (option) => {
    setSelectedSpecies(option);
    setIsSpeciesOpen(false);
    setFormData({ ...formData, petSpecies: option.value });
  };

  const handleCategoryClick = (category) => {
    setSelectedCategory(category.value);
    setIsCategoryOpen(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.privacyPolicyAccepted) {
      toast.error('Please confirm that the pet owner has accepted the privacy policy');
      return;
    }

    setLoading(true);
    setButtonDisabled(true);

    const vaccinationList = vaccinationRecords.filter(r => r.date && r.vaccineName);
    const mostRecent = getMostRecentVaccination(vaccinationList);
    const validMedicines = currentMedicines.filter(med => med.name.trim() !== '' && med.dosage.trim() !== '');


    let hospitalId = ""
    if (user?.role === 'admin') {
      hospitalId = user?.hospitalDetails?._id
    }
    if (user?.role === 'vet') {
      hospitalId = user?.hospitalId
    }
    const submissionData = {
      ...formData,
      vaccinationRecords: vaccinationList,
      vaccinationStatus: formData.vaccinationStatus || determineVaccinationStatus(vaccinationList),
      lastVaccinated: mostRecent ? mostRecent.date : '',
      documents: uploadedDocuments,
      currentMedicines: validMedicines,
      hospitalId
    };


    try {
      const endpoint = id
        ? `/admin-actions/update-petDetails/${id}`
        : '/admin-actions/add-patient';

      const resp = await apiPOST(endpoint, submissionData);

      if (resp.status === 200 || resp.status === 201) {
        toast.success(id ? 'Patient updated successfully' : 'Patient added successfully');
        if (!id) {
          setFormData(initialFormData);
          setVaccinationRecords([{ date: '', vaccineName: '' }]);
          setCurrentMedicines([{ name: '', dosage: '' }]);
          setSelectedVaccination(null);
          setUploadedDocuments([]);
          setPrivacyPolicyChecked(false);
          setSelectedSpecies(null);
        }
        setErrors({});
      } else {
        toast.error(resp?.data?.data || 'Failed to add patient');
      }
    } catch (error) {
      toast.error('Error while saving the patient details!');
    } finally {
      setLoading(false);
      setButtonDisabled(false);
    }
  };

  const getPatientById = async (id) => {
    try {
      const response = await apiGET(`/admin-actions/get-patient-by-id/${id}`);
      if (response.status === 200) {
        const data = response.data.data;
        setFormData({
          salutation: data.salutation || '',
          username: data.username || '',
          email: data.email || '',
          mobileNumber: data.mobileNumber || '',
          address: data.address || '',
          zipCode: data.zipCode || '',
          petName: data.petName || '',
          petSpecies: data.petSpecies || '',
          petBreed: data.petBreed || '',
          vaccinationStatus: data.vaccinationStatus || '',
          vaccinationRecords: data.vaccinationRecords || [],
          lastVaccinated: data.lastVaccinated || '',
          birthDate: data.birthDate || '',
          weight: data.weight || '',
          currentMedicines: data.currentMedicines || [{ name: '', dosage: '' }],
          existingInsurance: data.existingInsurance || false,
          insuranceNumber: data.insuranceNumber || '',
          electricChipNumber: data.electricChipNumber || '',
          diseasesIfAny: data.diseasesIfAny || '',
          documents: data.documents || [],
          alertFlags: data.alertFlags || '',
          clinicId: data.clinicId || '',
          privacyPolicyAccepted: data.privacyPolicyAccepted || false,
          privacyPolicyTimestamp: data.privacyPolicyTimestamp || null,
          privacyPolicyNotes: data.privacyPolicyNotes || '',
          appointmentSource: data.appointmentSource || 'manual',
          fitpezUserId: data.fitpezUserId || '',
        });

        if (data.vaccinationRecords && data.vaccinationRecords.length > 0) {
          setVaccinationRecords(data.vaccinationRecords);
        } else {
          setVaccinationRecords([{ date: '', vaccineName: '' }]);
        }

        if (data.currentMedicines && data.currentMedicines.length > 0) {
          setCurrentMedicines(data.currentMedicines);
        } else {
          setCurrentMedicines([{ name: '', dosage: '' }]);
        }

        if (data.documents && data.documents.length > 0) {
          setUploadedDocuments(data.documents);
        }

        setSelectedVaccination(
          vaccinationStatusOptions.find(option => option.value === (data.vaccinationStatus || ''))
        );
        setSelected(
          salutationOptions.find(option => option.value === (data.salutation || ''))
        );
        setSelectedSpecies(
          petSpeciesOptions.find(option => option.value === (data.petSpecies || ''))
        );
        setShowInsurance(!!data.existingInsurance);
        setPrivacyPolicyChecked(data.privacyPolicyAccepted || false);
      }
    } catch (err) {
      console.error('Error fetching patient:', err);
    }
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) setIsOpen(false);
      if (vaccinationDropdownRef.current && !vaccinationDropdownRef.current.contains(event.target)) setIsVaccinationOpen(false);
      if (categoryDropdownRef.current && !categoryDropdownRef.current.contains(event.target)) setIsCategoryOpen(false);
      if (speciesDropdownRef.current && !speciesDropdownRef.current.contains(event.target)) setIsSpeciesOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    if (id) getPatientById(id);
  }, [id]);

  useEffect(() => {
    if (!id && !formData.fitpezUserId) {
      const generateFitpezId = () => {
        const timestamp = Date.now();
        const randomNum = Math.floor(Math.random() * 1000);
        return `FPZ${timestamp}${randomNum}`;
      };

      setFormData(prev => ({
        ...prev,
        fitpezUserId: generateFitpezId()
      }));
    }
  }, [id, formData.fitpezUserId]);


  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const source = urlParams.get('source');

    if (source === 'fitpez' && !id) {
      const timestamp = new Date().toISOString();
      setFormData(prev => ({
        ...prev,
        privacyPolicyAccepted: true,
        privacyPolicyTimestamp: timestamp,
        appointmentSource: 'fitpez'
      }));
      setPrivacyPolicyChecked(true);
    }
  }, [id]);

  const navigate = useNavigate();
  const handleBack = () => navigate(-1);

  return (
    <div className="p-6 bg-primary pt-0 pb-[22px]">
      <form onSubmit={handleSubmit}>
        <div className="mt-4">
          <div className='flex items-center gap-2'>
            <button type="button" onClick={handleBack} className="text-lg text-gray-600 hover:text-black">
              <IoArrowBackOutline />
            </button>
            {!id && <p className='font-semibold text-center'>Import Patients from Excel or create one</p>}
          </div>
          <div className='flex flex-col gap-4 mt-4'>
            {!id && <ImportPatients />}
            <h2 className="text-texttertiary font-medium">Pet Owner Detail</h2>
          </div>

          {/* Pet Owner Fields */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-x-[20px] gap-y-7 mt-4 bg-white px-6 py-8 rounded-xl">
            <div>
              <label htmlFor="fitpezUserId" className="text-sm text-black font-medium">
                Fitpez User ID
              </label>
              <input
                type="text"
                name="fitpezUserId"
                id="fitpezUserId"
                className="w-full py-2 px-3 text-sm rounded-xl bg-gray-100 text-textsecondary border-[1.5px] border-[#F2F2F6] outline-none cursor-not-allowed mt-[6px]"
                placeholder="Auto-generated"
                value={formData.fitpezUserId}
                readOnly
                disabled
              />
            </div>
            <div className="w-full relative " ref={dropdownRef}>
              <label htmlFor="salutation" className="text-sm text-black font-medium">
                Salutation <span className="text-red-500">*</span>
              </label>
              <div
                className={`relative w-full py-2 px-3 cursor-pointer text-sm rounded-xl bg-white text-textsecondary border-[1.5px] border-[#F2F2F6] outline-none ${isOpen ? '!border-2 border-secondary2' : ''} mt-[6px]`}
                onClick={() => setIsOpen(!isOpen)}
              >
                <span>{selected?.label || 'Select'}</span>
                <span className="absolute inset-y-0 right-0 flex items-center pr-2">
                  <img src={arrowDown} alt="arrowDown" />
                </span>
              </div>
              {isOpen && (
                <ul className="absolute mt-2 w-full max-h-60 overflow-auto rounded-xl bg-white text-sm shadow-md ring-1 ring-black ring-opacity-5 focus:outline-none z-10">
                  {salutationOptions.map((option) => (
                    <li key={option.value}
                      className="cursor-pointer select-none py-2 pl-3 pr-4 hover:bg-primary2"
                      onClick={() => handleOptionClick(option)}
                    >{option.label}</li>
                  ))}
                </ul>
              )}
            </div>
            
            {formFieldsUser.map((field) => (
              <div key={field.name}>
                <label htmlFor={field.name} className="text-sm text-black font-medium">
                  {field.label} {field.required && <span className="text-red-500">*</span>}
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
              </div>
            ))}
          </div>

          <h2 className="text-texttertiary my-4 font-medium">Pet Detail</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-x-[20px] gap-y-7 mt-4 bg-white px-6 py-8 rounded-xl">
            {/* Pet Name */}
            <div>
              <label htmlFor="petName" className="text-sm text-black font-medium">
                Pet Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="petName"
                id="petName"
                className="w-full py-2 px-3 text-sm rounded-xl bg-white text-textsecondary border-[1.5px] border-[#F2F2F6] outline-none focus:ring-2 focus:ring-secondary2 mt-[6px]"
                placeholder="Pet Name"
                value={formData.petName}
                onChange={handleChange}
              />
            </div>

            {/* Pet Species Dropdown */}
            <div className="w-full relative" ref={speciesDropdownRef}>
              <label htmlFor="petSpecies" className="text-sm text-black font-medium">
                Pet Species <span className="text-red-500">*</span>
              </label>
              <div
                className={`relative w-full py-2 px-3 cursor-pointer text-sm rounded-xl bg-white text-textsecondary border-[1.5px] border-[#F2F2F6] outline-none ${isSpeciesOpen ? '!border-2 border-secondary2' : ''} mt-[6px]`}
                onClick={() => setIsSpeciesOpen(!isSpeciesOpen)}
              >
                <span>{selectedSpecies?.label || 'Select Species'}</span>
                <span className="absolute inset-y-0 right-0 flex items-center pr-2">
                  <img src={arrowDown} alt="arrowDown" />
                </span>
              </div>
              {isSpeciesOpen && (
                <ul className="absolute mt-2 w-full max-h-60 overflow-auto rounded-xl bg-white text-sm shadow-md ring-1 ring-black ring-opacity-5 focus:outline-none z-10">
                  {petSpeciesOptions.map((option) => (
                    <li
                      key={option.value}
                      className="cursor-pointer select-none py-2 pl-3 pr-4 hover:bg-primary2"
                      onClick={() => handleSpeciesOptionClick(option)}
                    >
                      {option.label}
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Other Pet Fields */}
            {formFieldsPet.slice(1).map((field) => (
              <div key={field.name}>
                <label htmlFor={field.name} className="text-sm text-black font-medium">
                  {field.label} {field.required && <span className="text-red-500">*</span>}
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
              </div>
            ))}

            {/* Vaccination Status Dropdown */}
            <div className="w-full relative" ref={vaccinationDropdownRef}>
              <label htmlFor="vaccinationStatus" className="text-sm text-black font-medium">
                Vaccination Status
              </label>
              <div
                className={`relative w-full py-2 px-3 cursor-pointer text-sm rounded-xl bg-white text-textsecondary border-[1.5px] border-[#F2F2F6] outline-none ${isVaccinationOpen ? '!border-2 border-secondary2' : ''} mt-[6px]`}
                onClick={() => setIsVaccinationOpen(!isVaccinationOpen)}
              >
                <span>{selectedVaccination?.label || 'Select'}</span>
                <span className="absolute inset-y-0 right-0 flex items-center pr-2">
                  <img src={arrowDown} alt="arrowDown" />
                </span>
              </div>
              {isVaccinationOpen && (
                <ul className="absolute mt-2 w-full max-h-60 overflow-auto rounded-xl bg-white text-sm shadow-md ring-1 ring-black ring-opacity-5 focus:outline-none z-10">
                  {vaccinationStatusOptions.map((option) => (
                    <li
                      key={option.value}
                      className="cursor-pointer select-none py-2 pl-3 pr-4 hover:bg-primary2"
                      onClick={() => handleVaccinationOptionClick(option)}
                    >
                      {option.label}
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Alert Flags Field */}
            <div className="md:col-span-3">
              <label htmlFor="alertFlags" className="text-sm text-black font-medium flex items-center gap-2">
                <FiAlertTriangle className="text-orange-500" />
                Alert Flags / Warnings
              </label>
              <div className="relative">
                <textarea
                  name="alertFlags"
                  id="alertFlags"
                  rows="3"
                  className="w-full py-2 px-3 pl-10 text-sm rounded-xl bg-white text-textsecondary border-[1.5px] border-[#F2F2F6] outline-none focus:ring-2 focus:ring-secondary2 mt-[6px] resize-none"
                  placeholder="e.g., Aggressive pet when touched, Allergic to Penicillin, Behavioral issues with other animals..."
                  value={formData.alertFlags}
                  onChange={handleChange}
                />
                <FiFlag className="absolute left-3 top-4 text-red-500 mt-[6px]" />
              </div>
              {formData.alertFlags && (
                <div className="mt-2 p-2 bg-red-50 border-l-4 border-red-400 rounded">
                  <p className="text-xs text-red-700 flex items-center gap-1">
                    <FiAlertTriangle className="text-red-500" />
                    This alert will be prominently displayed in the treatment area
                  </p>
                </div>
              )}
            </div>
          </div>

          <div className="mt-6 bg-white px-6 py-8 rounded-xl">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-texttertiary font-medium">Current Medicines</h2>
              <button
                type="button"
                onClick={addMedicine}
                className="px-4 py-2 bg-secondary text-white text-sm rounded-lg hover:bg-secondary/90 flex items-center gap-2"
              >
                Add Medicine
              </button>
            </div>

            {currentMedicines.map((medicine, index) => (
              <div key={index} className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4 p-4 border border-gray-200 rounded-lg">
                <div>
                  <label className="text-sm text-black font-medium">Medicine Name</label>
                  <input
                    type="text"
                    value={medicine.name}
                    onChange={(e) => handleMedicineChange(index, 'name', e.target.value)}
                    placeholder="Enter medicine name"
                    className="w-full py-2 px-3 text-sm rounded-xl bg-white text-textsecondary border-[1.5px] border-[#F2F2F6] outline-none focus:ring-2 focus:ring-secondary2 mt-[6px]"
                  />
                </div>
                <div>
                  <label className="text-sm text-black font-medium">Dosage</label>
                  <input
                    type="text"
                    value={medicine.dosage}
                    onChange={(e) => handleMedicineChange(index, 'dosage', e.target.value)}
                    placeholder="e.g., 10mg twice daily"
                    className="w-full py-2 px-3 text-sm rounded-xl bg-white text-textsecondary border-[1.5px] border-[#F2F2F6] outline-none focus:ring-2 focus:ring-secondary2 mt-[6px]"
                  />
                </div>
                <div className="flex items-end">
                  {currentMedicines.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeMedicine(index)}
                      className="px-4 py-2 bg-red-500 text-white text-sm rounded-lg hover:bg-red-600 flex items-center gap-2"
                    >
                      <FiTrash2 />
                      Remove
                    </button>
                  )}
                </div>
              </div>
            ))}

            {currentMedicines.length === 0 && (
              <div className="text-center py-4 text-gray-500">
                <p className="text-sm">No current medicines. Click "Add Medicine" to add one.</p>
              </div>
            )}
          </div>

          {/* Vaccination Records */}
          <div className="mt-6 bg-white px-6 py-8 rounded-xl">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-texttertiary font-medium">Vaccination Records</h2>
              <button
                type="button"
                onClick={addVaccinationRecord}
                className="px-4 py-2 bg-secondary text-white text-sm rounded-lg hover:bg-secondary/90"
              >
                Add Vaccination
              </button>
            </div>
            {vaccinationRecords.map((record, index) => (
              <div key={index} className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4 p-4 border border-gray-200 rounded-lg">
                <div>
                  <label className="text-sm text-black font-medium">Vaccination Date</label>
                  <input
                    type="date"
                    value={record.date}
                    onChange={(e) => handleVaccinationRecordChange(index, 'date', e.target.value)}
                    className="w-full py-2 px-3 text-sm rounded-xl bg-white text-textsecondary border-[1.5px] border-[#F2F2F6] outline-none focus:ring-2 focus:ring-secondary2 mt-[6px]"
                  />
                </div>
                <div>
                  <label className="text-sm text-black font-medium">Vaccine Name</label>
                  <input
                    type="text"
                    value={record.vaccineName}
                    onChange={(e) => handleVaccinationRecordChange(index, 'vaccineName', e.target.value)}
                    placeholder="Enter vaccine name"
                    className="w-full py-2 px-3 text-sm rounded-xl bg-white text-textsecondary border-[1.5px] border-[#F2F2F6] outline-none focus:ring-2 focus:ring-secondary2 mt-[6px]"
                  />
                </div>
                <div className="flex items-end">
                  {vaccinationRecords.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeVaccinationRecord(index)}
                      className="px-4 py-2 bg-red-500 text-white text-sm rounded-lg hover:bg-red-600 flex items-center gap-2"
                    >
                      <FiTrash2 />
                      Remove
                    </button>
                  )}
                </div>
              </div>
            ))}

            {(() => {
              const mostRecent = getMostRecentVaccination(vaccinationRecords);
              if (mostRecent) {
                return (
                  <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                    <p className="text-sm text-secondary2">
                      <strong>Most Recent Vaccination:</strong> {mostRecent.vaccineName} on{' '}
                      {new Date(mostRecent.date).toLocaleDateString()}
                      {!isVaccinationRecent(mostRecent.date) && (
                        <span className="text-red-400 ml-2">This vaccination is older than 18 months.</span>
                      )}
                    </p>
                  </div>
                );
              }
              return null;
            })()}
          </div>

          {/* Insurance Section */}
          <div className="mt-6 bg-white px-6 py-8 rounded-xl">
            <p className="text-sm text-black font-medium">Existing Insurance?</p>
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
                  value={formData.insuranceNumber || ''}
                  onChange={handleChange}
                />
              </div>
            )}
          </div>

          {/* Privacy Policy Section */}
          <div className="mt-6 bg-white px-6 py-8 rounded-xl">
            <h2 className="text-texttertiary font-medium mb-4">Privacy Policy Consent</h2>

            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <input
                  type="checkbox"
                  name="privacyPolicyAccepted"
                  id="privacyPolicyAccepted"
                  checked={privacyPolicyChecked}
                  onChange={handleChange}
                  className="mt-1 h-4 w-4 text-secondary2 focus:ring-secondary2 border-gray-300 rounded"
                  required
                />
                <label htmlFor="privacyPolicyAccepted" className="text-sm text-black font-medium">
                  Pet owner has read and accepted the clinic privacy policy
                  <span className="text-red-500 ml-1">*</span>
                </label>
              </div>

              {formData.privacyPolicyTimestamp && (
                <div className="ml-7 text-xs text-gray-600">
                  Accepted on: {new Date(formData.privacyPolicyTimestamp).toLocaleString()}
                  {formData.appointmentSource === 'fitpez' && (
                    <span className="ml-2 px-2 py-1 bg-green-100 text-green-700 rounded-full text-xs">
                      Auto-accepted via FitPez
                    </span>
                  )}
                </div>
              )}

              <div className="ml-7">
                <label htmlFor="privacyPolicyNotes" className="text-sm text-black font-medium">
                  Notes (Optional)
                </label>
                <textarea
                  name="privacyPolicyNotes"
                  id="privacyPolicyNotes"
                  rows="3"
                  value={formData.privacyPolicyNotes}
                  onChange={handleChange}
                  placeholder="Add any additional notes regarding privacy policy consent..."
                  className="w-full py-2 px-3 text-sm rounded-xl bg-white text-textsecondary border-[1.5px] border-[#F2F2F6] outline-none focus:ring-2 focus:ring-secondary2 mt-[6px] resize-none"
                />
              </div>
            </div>
          </div>

          <div className="pr-4 flex items-center justify-end mt-[20px]">
            <button
              type="submit"
              disabled={buttonDisabled}
              className={`py-3 px-20 flex text-sm items-center gap-3 bg-secondary text-white font-medium opacity-80 hover:opacity-100 rounded-xl ${loading ? 'opacity-80' : ''}`}
            >
              {id ? <span>Update</span> : <span>Add</span>}
              {loading && (
                <Box sx={{ display: 'flex' }}>
                  <CircularProgress color="inherit" size={22} />
                </Box>
              )}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default AddPatient;
