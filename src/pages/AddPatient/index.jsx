import { useState } from 'react';
import uploadIcon from "../../images/icon/upload.svg";

const AddPatient = () => {
  const [formData, setFormData] = useState({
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
    existingInsurance: '',
    existingInsuranceStatus: false,
    insuranceNumber: '',
    electricChipNumber: '',
    diseasesIfAny: '',
    documents: '',
  });

  const [image, setImage] = useState(null);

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

  const [errors, setErrors] = useState({});
  const [showInsurance, setShowInsurance] = useState(false);

  const formFieldsUser = [
    { name: "username", label: "Username", type: "text", required: true },
    { name: "email", label: "Email", type: "email", required: true },
    { name: "mobileNumber", label: "Mobile Number", type: "text", required: true },
    { name: "address", label: "Address", type: "text", required: true },
    { name: "zipCode", label: "Zip Code", type: "text", required: true },
  ]
  const formFieldsPet = [
    { name: "petName", label: "Pet Name", type: "text", required: true },
    { name: "petType", label: "Pet Type", type: "text", required: true },
    { name: "petBreed", label: "Pet Breed", type: "text", required: true },
    { name: "vaccinationStatus", label: "Vaccination Status", type: "text", required: true },
    { name: "lastVaccinated", label: "Last Vaccinated", type: "date", required: true },
    { name: "birthDate", label: "Birth Date", type: "date", required: true },
    { name: "weight", label: "Weight", type: "text", required: true },
    { name: "currentMedicine", label: "Current Medicines", type: "text", required: false },
    { name: "diseasesIfAny", label: "Diseases (if any)", type: "text", required: false },
    { name: "electricChipNumber", label: "Electro Chip Number", type: "text", required: false },
  ];

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (name === 'existingInsurance') {
      setShowInsurance(value === 'true');
      setFormData({ ...formData, existingInsurance: value === 'true' });
    } else {
      setFormData({ ...formData, [name]: type === 'checkbox' ? checked : value });
    }
  };

  const validate = () => {
    let newErrors = {};

    formFieldsUser.forEach(field => {
      if (field.required && !formData[field.name]) {
        newErrors[field.name] = `${field.label} is required`;
      }
    });

    formFieldsPet.forEach(field => {
      if (field.required && !formData[field.name]) {
        newErrors[field.name] = `${field.label} is required`;
      }
    });

    if (!/^\d{10}$/.test(formData.mobileNumber))
      newErrors.mobileNumber = 'Mobile number must be 10 digits';
    if (!formData.email.includes('@'))
      newErrors.email = 'Invalid email format';
    if (!/^\d{5}$/.test(formData.zipCode))
      newErrors.zipCode = 'ZIP must be 5 digits';
    if (formData.existingInsurance && !formData.insuranceNumber)
      newErrors.insuranceNumber = 'Insurance number is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      console.log(formData);
    }
  };

  const [isOpen, setIsOpen] = useState(false);
  const [selected, setSelected] = useState(false);
  const [error, setError] = useState(false);

  const options = [
    { value: "mr", label: "Mr" },
    { value: "mrs", label: "Mrs" }
  ];

  const styles =
    'w-full py-2 px-3 rounded-xl text-sm bg-white text-textsecondary border-[1.5px] border-[#F2F2F6] outline-none focus:ring-2 focus:ring-secondary2 mt-[6px]';

  return (
    <div className="p-6 bg-primary pt-0 pb-[22px]">
      <form onSubmit={handleSubmit}>
        <div className="">
          <h2 className="text-texttertiary font-medium">Pet Owner Detail</h2>
          <div className="">
            <div className='grid grid-cols-3 gap-x-[20px] gap-y-7 mt-4 bg-white px-6 py-8 rounded-xl'>
              <div className="w-full relative">
                <label htmlFor="salutation" className="text-sm text-black font-medium">
                  Salutation <span className="text-red-500">*</span>
                </label>
                <div
                  className="relative w-full cursor-pointer rounded-lg border border-gray-300 bg-white py-2 pl-3 pr-10 text-left text-sm shadow-sm focus:outline-none"
                  onClick={() => setIsOpen(!isOpen)}
                >
                  <span>{selected?.label || "Select"}</span>
                  <span className="absolute inset-y-0 right-0 flex items-center pr-2">
                    ▼
                  </span>
                </div>
                {isOpen && (
                  <ul className="absolute mt-1 w-full max-h-60 overflow-auto rounded-md bg-white py-1 text-sm shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none">
                    {options.map((option) => (
                      <li
                        key={option.value}
                        className="cursor-pointer select-none py-2 pl-3 pr-4 hover:bg-blue-100"
                        onClick={() => {
                          setSelected(option);
                          setIsOpen(false);
                        }}
                      >
                        {option.label}
                      </li>
                    ))}
                  </ul>
                )}
                {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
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
                  {errors[field.name] && <p className="text-red-500 text-xs mt-1">{errors[field.name]}</p>}
                </div>
              ))}
            </div>
            <h2 className="text-texttertiary my-4 font-medium">Pet Detail</h2>
            <div className='grid grid-cols-3 gap-x-[20px] gap-y-7 mt-4 bg-white px-6 py-8 rounded-xl'>
              {formFieldsPet.map((field) => (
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
                  {errors[field.name] && <p className="text-red-500 text-xs mt-1">{errors[field.name]}</p>}
                </div>
              ))}
              <div>
                <p className="text-sm text-black font-medium">Existing Insurance?</p>
                <div className="flex gap-4 text-sm mt-4">
                  <label className="flex items-center space-x-2 cursor-pointer">
                    <input type="radio" name="existingInsurance" value="true" checked={showInsurance} onChange={handleChange} />
                    <span>Yes</span>
                  </label>
                  <label className="flex items-center space-x-2 cursor-pointer">
                    <input type="radio" name="existingInsurance" value="false" checked={!showInsurance} onChange={handleChange} />
                    <span>No</span>
                  </label>
                </div>
                {showInsurance && (
                  <div className="mt-5">
                    <input type="text" name="insuranceNumber"
                      className="w-full py-2 px-3 text-sm rounded-xl bg-white text-textsecondary border-[1.5px] border-[#F2F2F6] outline-none focus:ring-2 focus:ring-secondary2 mt-[6px]"
                      placeholder="Insurance Number" onChange={handleChange} />
                    {errors.insuranceNumber && <p className="text-red-500 text-xs mt-1 mt-1">{errors.insuranceNumber}</p>}
                  </div>
                )}
              </div>

              <div className=''>
                <h2 className="text-sm text-black font-medium">Upload Documents</h2>
                <label className="mt-2 p-[12px] relative flex flex-col items-center justify-center w-73 h-56 border-2 border-gray-200 border-dashed rounded-xl bg-white cursor-pointer">
                  {/* Hidden File Input */}
                  <input
                    type="file"
                    accept="image/*"
                    className="peer hidden"
                    name="documents"
                    onChange={handleFileChange}
                  />
                  {errors['documents'] && (
                    <p className="text-red-500 text-xs mt-1">{errors['documents']}</p>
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

                <div className="flex justify-end mt-10 mr-4">
                  <button type="submit" className="py-3 px-26 bg-secondary text-white text-sm font-medium rounded-[12px]">
                    Add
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
