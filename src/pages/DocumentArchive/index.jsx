import { useEffect, useRef, useState } from 'react';
import uploadIcon from '../../images/icon/upload.svg';
import arrowDown from '../../images/icon/arrow_down.svg';
import { apiGET, apiPOST } from '../../utils/apiHelper';
import { toast } from 'react-toastify';
import CircularProgress from '@mui/material/CircularProgress';
import Box from '@mui/material/Box';
import { IoArrowBackOutline } from "react-icons/io5";
import { FiTrash2, FiEye, FiDownload } from "react-icons/fi";
import { useNavigate, useParams } from 'react-router-dom';
import ImportPatients from '../../components/ImportPatients';
import { uploadAssetToAWSWeb } from '../../utils/uploadAssetToAWSWeb';
import { HomeSharp } from '@mui/icons-material';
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
  vaccinationRecords: [],
  birthDate: '',
  weight: '',
  currentMedicine: '',
  existingInsurance: false,
  insuranceNumber: null,
  electricChipNumber: '',
  diseasesIfAny: '',
  documents: [],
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


const vaccinationStatusOptions = [
  { value: 'fully_vaccinated', label: 'Fully Vaccinated' },
  { value: 'partially_vaccinated', label: 'Partially Vaccinated' },
  { value: 'not_vaccinated', label: 'Not Vaccinated' },
  { value: 'unknown', label: 'Unknown' },
];

const DocumentArchive = () => {
  const { id } = useParams();
  const [formData, setFormData] = useState(initialFormData);
  const [vaccinationRecords, setVaccinationRecords] = useState([{ date: '', vaccineName: '' }]);
  const [loading, setLoading] = useState(false);
  const [buttonDisabled, setButtonDisabled] = useState(false);
  const [errors, setErrors] = useState({});

  const [uploadedDocuments, setUploadedDocuments] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [isCategoryOpen, setIsCategoryOpen] = useState(false);
  const [uploadLoading, setUploadLoading] = useState(false);
  const [documentDescription, setDocumentDescription] = useState('');
  const { user } = useSelector((state) => state.auth);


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
    setFormData((prev) => ({ ...prev, [name]: updatedValue }));
  };

  const dropdownRef = useRef(null);
  const vaccinationDropdownRef = useRef(null);
  const categoryDropdownRef = useRef(null);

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

  const handleCategoryClick = (category) => {
    setSelectedCategory(category.value);
    setIsCategoryOpen(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setButtonDisabled(true);

    const vaccinationList = vaccinationRecords.filter(r => r.date && r.vaccineName);
    const mostRecent = getMostRecentVaccination(vaccinationList);


    let hospitalId = ""
    if (user?.role === 'admin') {
      hospitalId = user?.hospitalDetails?._id
    }
    if (user?.role === 'vet') {
      hospitalId = user?.hospitalId
    }
    console.log(hospitalId);
    const submissionData = {
      ...formData,
      vaccinationRecords: vaccinationList,
      vaccinationStatus: formData.vaccinationStatus || determineVaccinationStatus(vaccinationList),
      lastVaccinated: mostRecent ? mostRecent.date : '',
      documents: uploadedDocuments,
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
          setSelectedVaccination(null);
          setUploadedDocuments([]);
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
          petType: data.petType || '',
          petBreed: data.petBreed || '',
          vaccinationStatus: data.vaccinationStatus || '',
          vaccinationRecords: data.vaccinationRecords || [],
          lastVaccinated: data.lastVaccinated || '',
          birthDate: data.birthDate || '',
          weight: data.weight || '',
          currentMedicine: data.currentMedicine || '',
          existingInsurance: data.existingInsurance || false,
          insuranceNumber: data.insuranceNumber || '',
          electricChipNumber: data.electricChipNumber || '',
          diseasesIfAny: data.diseasesIfAny || '',
          documents: data.documents || [],
        });

        if (data.vaccinationRecords && data.vaccinationRecords.length > 0) {
          setVaccinationRecords(data.vaccinationRecords);
        } else {
          setVaccinationRecords([{ date: '', vaccineName: '' }]);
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
        setShowInsurance(!!data.existingInsurance);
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
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    if (id) getPatientById(id);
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
          </div>

          {/* Enhanced Upload Documents Section */}
          <div className="mt-6 bg-white px-6 py-8 rounded-xl">
            <h2 className="text-lg font-semibold text-gray-800 mb-6">Pet Document Archive</h2>

            {/* Document Upload Form */}
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 mb-6">
              <h3 className="text-md font-medium text-gray-700 mb-4">Upload New Documents</h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                {/* Category Selector */}
                <div className="relative" ref={categoryDropdownRef}>
                  <label className="text-sm text-black font-medium">Document Category<span className="text-red-500">*</span></label>
                  <div
                    className={`relative w-full py-2 px-3 cursor-pointer text-sm rounded-xl bg-white text-textsecondary border-[1.5px] border-[#F2F2F6] outline-none ${isCategoryOpen ? '!border-2 border-secondary2' : ''} mt-[6px]`}
                    onClick={() => setIsCategoryOpen(!isCategoryOpen)}
                  >
                    <span>{documentCategories.find(cat => cat.value === selectedCategory)?.label || 'Select Category'}</span>
                    <span className="absolute inset-y-0 right-0 flex items-center pr-2">
                      <img src={arrowDown} alt="arrowDown" />
                    </span>
                  </div>
                  {isCategoryOpen && (
                    <ul className="absolute mt-2 w-full max-h-60 overflow-auto rounded-xl bg-white text-sm shadow-md ring-1 ring-black ring-opacity-5 focus:outline-none z-10">
                      {documentCategories.map((category) => (
                        <li
                          key={category.value}
                          className="cursor-pointer select-none py-2 pl-3 pr-4 hover:bg-primary2"
                          onClick={() => handleCategoryClick(category)}
                        >
                          {category.label}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                {/* Description */}
                <div>
                  <label className="text-sm text-black font-medium">Description (Optional)</label>
                  <input
                    type="text"
                    value={documentDescription}
                    onChange={(e) => setDocumentDescription(e.target.value)}
                    placeholder="Brief description of the document"
                    className="w-full py-2 px-3 text-sm rounded-xl bg-white text-textsecondary border-[1.5px] border-[#F2F2F6] outline-none focus:ring-2 focus:ring-secondary2 mt-[6px]"
                  />
                </div>
              </div>

              {/* File Upload */}
              <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100">
                <div className="flex flex-col items-center justify-center pt-5 pb-6">
                  <img src={uploadIcon} alt="upload" className="w-8 h-8 mb-2" />
                  <p className="mb-2 text-sm text-gray-500">
                    <span className="font-semibold">Click to upload</span> documents
                  </p>
                  <p className="text-xs text-gray-500">PNG, JPG, PDF, DICOM (MAX. 10MB each)</p>
                </div>
                <input
                  type="file"
                  multiple
                  className="hidden"
                  accept="image/*,.pdf,.dicom,.dcm"
                  onChange={handleFileUpload}
                  disabled={!selectedCategory || uploadLoading}
                />
              </label>

              {uploadLoading && (
                <div className="flex items-center justify-center mt-4">
                  <CircularProgress size={24} />
                  <span className="ml-2 text-sm">Uploading documents...</span>
                </div>
              )}
            </div>

            {/* Document Archive Display */}
            {uploadedDocuments.length > 0 && (
              <div>
                <h3 className="text-md font-medium text-gray-700 mb-4">Document Archive</h3>

                {Object.entries(groupedDocuments).map(([category, docs]) => (
                  console.log(docs) ||
                  <div key={category} className="mb-6">
                    <h4 className="text-sm font-semibold text-gray-600 mb-3 uppercase tracking-wide">
                      {documentCategories.find(cat => cat.value === category)?.label || category} ({docs.length})
                    </h4>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {docs.map((doc) => (
                        console.log(doc) ||

                        <div key={doc.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                          <div className="flex items-start justify-between mb-2">
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-medium text-gray-900 truncate">{doc.fileName}</p>
                              <p className="text-xs text-gray-500">
                                {new Date(doc.uploadDate).toLocaleDateString()} • {(doc.fileSize / 1024).toFixed(1)} KB
                              </p>
                              {doc.description && (
                                <p className="text-xs text-gray-600 mt-1">{doc.description}</p>
                              )}
                            </div>
                          </div>

                          <div className="flex space-x-2">
                            <button
                              type="button"
                              onClick={() => viewDocument(doc)}
                              className="flex items-center px-2 py-1 text-xs bg-blue-100 text-blue-700 rounded hover:bg-blue-200"
                            >
                              <FiEye className="w-3 h-3 mr-1" />
                              View
                            </button>
                            {/* <button
                              type="button"
                              onClick={() => downloadDocument(doc)}
                              className="flex items-center px-2 py-1 text-xs bg-green-100 text-green-700 rounded hover:bg-green-200"
                            >
                              <FiDownload className="w-3 h-3 mr-1" />
                              Download
                            </button> */}
                            <button
                              type="button"
                              onClick={() => removeDocument(doc?.id)}
                              className="flex items-center px-2 py-1 text-xs bg-red-100 text-red-700 rounded hover:bg-red-200"
                            >
                              <FiTrash2 className="w-3 h-3 mr-1" />
                              Remove
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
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

export default DocumentArchive;
