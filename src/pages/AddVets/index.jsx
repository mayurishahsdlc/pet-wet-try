import { useState } from 'react';
import uploadIcon from "../../images/icon/upload.svg";
import FileUpload from '../../components/FileUpload/index.jsx';

const AddVets = () => {
  const [formData, setFormData] = useState({
    profilePic:null,
    name: '',
    email: '',
    mobile: '',
    address: '',
    specialization: '',
    workingHours:'',
    calenderResource: "",
    contractBase: "",
    individualVetService:"",
    healthInsurance:"",
    birthDate: '',
    license: '',
    division: '',
    language: '',
    certificationDocument: null,
    documents: null,
    notes: ''
  });

  const [errors, setErrors] = useState({});

  const validate = () => {

    // let newErrors = {};
    // if (!formData.name) newErrors.name = 'Name is required';
    // if (!formData.email.includes('@')) newErrors.email = 'Invalid email';
    // if (!/^\d{10}$/.test(formData.mobile))
    //   newErrors.mobile = 'Mobile number must be 10 digits';
    // if (!formData.address) newErrors.address = 'Address is required';
    // if (!/^\d{5}$/.test(formData.specialization)) newErrors.specialization = 'Specialization is required';
    // if (!formData.workingHours) newErrors.workingHours = 'Pet name is required';
    // if (!formData.calenderResource) newErrors.calenderResource = 'Pet type is required';
    // if (!formData.contractBase) newErrors.contractBase = 'Pet breed is required';
    // if (!formData.documents)
    //   newErrors.documents = 'Upload at least one document';
    // setErrors(newErrors);
    // return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      console.log(formData);
    }
  };

  const styles =
    'w-full py-3 px-[18px] rounded-[10px] bg-white text-textsecondary  border-[1.5px] border-[#F2F2F6]  outline-none focus:ring-2 focus:ring-secondary2 mt-[6px]';
  const labelStyle = "text-[18px] text-black font-medium";

  return (
    <>
      <div className="p-6 bg-primary pt-0 pb-[22px]">
        <form onSubmit={handleSubmit}>
          <div className="bg-white p-[22px] rounded-[12px]">
            <div>
              <div className="grid grid-cols-12 gap-x-8 gap-y-7">
                <div className="col-span-4">
                  <FileUpload title="Profile Picture" onFileSelect={(file) => setFormData({ ...formData, profilePic: file })} error={errors['profilePic']} />
                </div>
                <div className="col-span-8">
                  <div className="grid grid-cols-2 gap-x-[20px] gap-y-7">
                    <div>
                      <label htmlFor="name" className={labelStyle}>Full Name:</label>
                      <input
                        type="text"
                        name="name"
                        id="name"
                        className={styles}
                        placeholder="Full Name"
                      />
                      {errors['name'] && (
                        <p className="text-red-500">{errors['name']}</p>
                      )}
                    </div>
                    <div>
                      <label htmlFor="mobile" className={labelStyle}>Contact Number:</label>
                      <input
                        type="text"
                        name="mobile"
                        id="mobile"
                        className={styles}
                        placeholder="Contact Number"
                      />
                      {errors['mobile'] && (
                        <p className="text-red-500">{errors['mobile']}</p>
                      )}
                    </div>
                    <div>
                      <label htmlFor="email" className={labelStyle}>Email Address:</label>
                      <input
                        type="email"
                        name="email"
                        id="email"
                        className={styles}
                        placeholder="Email Address"
                      />
                      {errors['email'] && (
                        <p className="text-red-500">{errors['email']}</p>
                      )}
                    </div>
                    <div>
                      <label htmlFor="specialization" className={labelStyle}>Specialization</label>
                      <input
                        type="date"
                        name="specialization"
                        id="specialization"
                        className={styles}
                        placeholder="Specialization"
                      />
                      {errors['specialization'] && (
                        <p className="text-red-500">{errors['specialization']}</p>
                      )}
                    </div>
                    <div>
                      <label htmlFor="workingHours" className={labelStyle}>General working days/hours</label>
                      <input
                        type="text"
                        name="workingHours"
                        id="workingHours"
                        className={styles}
                        placeholder="General working days/hours"
                      />
                      {errors['workingHours'] && (
                        <p className="text-red-500">{errors['workingHours']}</p>
                      )}
                    </div>
                    <div>
                      <label htmlFor="calenderResource" className={labelStyle}>Calendar resource(y/n)</label>
                      <input
                        type="text"
                        name="calenderResource"
                        id="calenderResource"
                        className={styles}
                        placeholder="Calendar resource(y/n)"
                      />
                      {errors['calenderResource'] && (
                        <p className="text-red-500">{errors['calenderResource']}</p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-x-[20px] gap-y-7 mt-[22px]">
                <div>
                  <label htmlFor="contractBase" className={labelStyle}>
                    Contract base
                  </label>
                  <input
                    type="text"
                    name="contractBase"
                    id="contractBase"
                    className={styles}
                    placeholder="Contract base"
                  />
                  {errors['contractBase'] && (
                    <p className="text-red-500">{errors['contractBase']}</p>
                  )}
                </div>
                <div>
                  <label htmlFor="individualVetService" className={labelStyle}>Individual Vet Services</label>
                  <input
                    type="text"
                    name="individualVetService"
                    id="individualVetService"
                    className={styles}
                    placeholder="Individual Vet Services"
                  />
                  {errors['individualVetService'] && (
                    <p className="text-red-500">{errors['individualVetService']}</p>
                  )}
                </div>
                <div>
                  <label htmlFor="healthInsurance" className={labelStyle}>Health insurance</label>
                  <input
                    type="text"
                    name="healthInsurance"
                    id="healthInsurance"
                    className={styles}
                    placeholder="Health insurance"
                  />
                </div>
                <div>
                  <label htmlFor="birthDate" className={labelStyle}>Birthday</label>
                  <input
                    type="date"
                    name="birthDate"
                    id="birthDate"
                    className={styles}
                    placeholder="Birthday"
                  />
                </div>
                <div>
                  <label htmlFor="license" className={labelStyle}>Licensure (State/Country & License Number)</label>
                  <input
                    type="text"
                    name="license"
                    id="license"
                    className={styles}
                    placeholder="Licensure (State/Country & License Number)"
                  />
                </div>
                <div>
                  <label htmlFor="division" className={labelStyle}>Divisions</label>
                  <input
                    type="text"
                    name="division"
                    id="division"
                    className={styles}
                    placeholder="Divisions"
                  />
                </div>
              </div>
              <div className="grid grid-cols-12 gap-x-8 gap-y-7">
                <div className="col-span-8">
                  <div>
                    <label htmlFor="address" className={labelStyle}>Address</label>
                    <input
                      type="text"
                      name="address"
                      id="address"
                      className={styles}
                      placeholder="Address"
                    />
                  </div>
                </div>
                <div className="col-span-4">
                  <div>
                    <label htmlFor="language" className={labelStyle}>Language</label>
                    <input
                      type="text"
                      name="language"
                      id="language"
                      className={styles}
                      placeholder="Language"
                    />
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-12 gap-x-8 gap-y-7 mt-7">
                <div className="col-span-3">
                  <FileUpload title="Upload Certification" onFileSelect={(file) => setFormData({ ...formData, certificationDocument: file })} error={errors['certificationDocument']} />
                </div>
                <div className="col-span-3">
                  <FileUpload title="Upload Documents" onFileSelect={(file) => setFormData({ ...formData, documents: file })} error={errors['documents']} />
                </div>
              </div>
              <div className="grid grid-cols-12 gap-x-8 gap-y-7 mt-7">
                <div className="col-span-8">
                  <label htmlFor="language" className={labelStyle}>Notes</label>
                  <textarea
                    name="note"
                    id="note"
                    className={`${styles} h-30`}
                    placeholder="Enter Notes"
                  />
                </div>
              </div>
            </div>
            <div className="pr-16 flex items-center justify-end mt-[40px]">
              <button type="submit" className="py-[12px] px-[90px] bg-secondary text-white text-[18px] font-medium rounded-[12px]">Add</button>
            </div>
          </div>
        </form>
      </div>
    </>
  );
};

export default AddVets;
