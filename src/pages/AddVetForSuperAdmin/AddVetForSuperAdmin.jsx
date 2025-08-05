import React, { useRef, useState } from 'react';
import { PaperAirplaneIcon } from '@heroicons/react/24/outline';
import { Button, Checkbox, InputLabel, ListItemText, MenuItem, Select } from '@mui/material';
import { uploadAssetToAWSWeb } from '../../utils/uploadAssetToAWSWeb';
import { apiPOST } from '../../utils/apiHelper';
import { toast } from 'react-toastify';


const ITEM_HEIGHT = 48;
const ITEM_PADDING_TOP = 8;
const MenuProps = {
    PaperProps: {
        style: {
            maxHeight: ITEM_HEIGHT * 4.5 + ITEM_PADDING_TOP,
            width: 250,
        },
    },
};

const AddVetForSuperAdmin = () => {
    const [showService, setShowService] = useState([
        'injection',
        'Pawfect Care',
        'Happy Tails',
        'Paws & Relax',
        'Tail Waggers'
    ])

    const [service, setService] = useState([]);
    const [profile, setProfile] = useState("");
    const [bgImage, setBgImage] = useState("");

    const fileInputRef = useRef(null);
    const bgFileInputRef = useRef(null);

    const [adminDetails, setAdminDetails] = useState({
        firstName: "",
        lastName: "",
        clinicname: "",
        email: "",
        profileImage: "",
        coverImage: "",
        services: [],
        about: ""
    });

    // Function to reset all form fields
    const resetForm = () => {
        setAdminDetails({
            firstName: "",
            lastName: "",
            clinicname: "",
            email: "",
            profileImage: "",
            coverImage: "",
            services: [],
            about: ""
        });
        setService([]);
        setProfile("");
        setBgImage("");

        // Reset file input refs
        if (fileInputRef.current) {
            fileInputRef.current.value = "";
        }
        if (bgFileInputRef.current) {
            bgFileInputRef.current.value = "";
        }
    };

    const handleChanges = (e) => {
        const { name, value } = e.target;
        setAdminDetails((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleRemove = () => {
        setProfile("");
        setAdminDetails((prev) => ({
            ...prev,
            profileImage: '',
        }));
        if (fileInputRef.current) {
            fileInputRef.current.value = "";
        }
    };

    const handleBgRemove = () => {
        setBgImage("");
        setAdminDetails((prev) => ({
            ...prev,
            coverImage: '',
        }));
        if (bgFileInputRef.current) {
            bgFileInputRef.current.value = "";
        }
    };

    const handleSelectChange = (event) => {
        const {
            target: { value },
        } = event;
        setService(
            // On autofill we get a stringified value.
            typeof value === 'string' ? value.split(',') : value,
        );
    };

    const handlePhotoUpload = async (file) => {
        const url = await uploadAssetToAWSWeb(file, 'profileImage');
        return url;
    };

    const handleCoverUpload = async (file) => {
        const url = await uploadAssetToAWSWeb(file, 'coverImage');
        return url;
    };

    const validateForm = () => {
        if (!adminDetails.firstName.trim()) {
            return false;
        }
        if (!adminDetails.lastName.trim()) {
            return false;
        }
        if (!adminDetails.clinicname.trim()) {
            return false;
        }
        if (!adminDetails.email.trim()) {
            return false;
        }
        if (!adminDetails.about.trim()) {
            return false;
        }
        if (service.length === 0) {
            return false;
        }
        return true;
    };

    const submitForm = async () => {
        if (!validateForm()) {
            toast.error('Please fill all required fields');
            return;
        }

        try {
            const payload = {
                firstName: adminDetails.firstName,
                lastName: adminDetails.lastName,
                clinicname: adminDetails.clinicname,
                email: adminDetails.email,
                profileImage: adminDetails.profileImage,
                coverImage: adminDetails.coverImage,
                services: service,
                about: adminDetails.about
            };

            const response = await apiPOST("admin/register-admin-by-superadmin", payload);
            console.log(response);

            if (response?.data?.code === 201) {
                toast.success('Vet added successfully');
                // Reset form after successful submission
                resetForm();
            } else {
                toast.error(response?.data?.data || 'Failed to add vet');
            }
        } catch (error) {
            console.error('Error submitting form:', error);
            toast.error('An error occurred while submitting the form');
        }
    };

    return (
        <div>
            <div className="m-2 sm:m-4 p-3 sm:p-4 bg-white rounded-xl shadow-md space-y-4">
                <h2 className="font-medium text-black mb-[13px]">
                    Admin Details 
                </h2>

                <div>
                    <h1 className='text-sm font-normal mb-2'>
                        First Name<span className="text-red-600">*</span>
                    </h1>
                    <p className="text-[#838383] text-sm font-normal mb-6">
                        <input
                            name="firstName" // or "lastName"
                            type="text"
                            placeholder="First Name"
                            value={adminDetails.firstName} // or adminDetails.lastName
                            onChange={handleChanges}
                            onInput={(e) => {
                                e.target.value = e.target.value.replace(/[^A-Za-z]/g, '').slice(0, 30);
                            }}
                            className={`w-full border-2 rounded-xl p-2 outline-none  
    ${!true ? 'bg-gray-100 hover:bg-gray-200' : 'hover:border-secondary2'}`}
                            pattern="^[A-Za-z]{2,30}$"
                            minLength={2}
                            maxLength={30}
                            title="Only letters allowed, 2–30 characters"
                        />

                    </p>
                </div>

                <div>
                    <h1 className='text-sm font-normal mb-2'>
                        Last Name<span className="text-red-600">*</span>
                    </h1>
                    <p className="text-[#838383] text-sm font-normal mb-6">
                        <input
                            name="lastName"
                            type="text"
                            placeholder="Last Name"
                            value={adminDetails.lastName}
                            onChange={handleChanges}
                            onInput={(e) => {
                                e.target.value = e.target.value.replace(/[^A-Za-z]/g, '').slice(0, 30);
                            }}
                            className={`w-full border-2 rounded-xl p-2 outline-none  
    ${!true ? 'bg-gray-100 hover:bg-gray-200' : 'hover:border-secondary2'}`}
                            pattern="^[A-Za-z]{2,30}$"
                            minLength={2}
                            maxLength={30}
                            title="Only letters allowed, 2–30 characters"
                        />

                    </p>
                </div>

                <div>
                    <h1 className='text-sm font-normal mb-2'>
                        Clinic Name<span className="text-red-600">*</span>
                    </h1>
                    <p className="text-[#838383] text-sm font-normal mb-6">
                        <input
                            name="clinicname"
                            type="text"
                            placeholder="Clinic Name"
                            value={adminDetails.clinicname}
                            onChange={handleChanges}
                            onInput={(e) => {
                                e.target.value = e.target.value
                                    .replace(/[^A-Za-z0-9\-\' ]/g, '') 
                                    .slice(0, 50); 
                            }}
                            className={`w-full border-2 rounded-xl p-2 outline-none  
                             ${!true ? 'bg-gray-100 hover:bg-gray-200' : 'hover:border-secondary2'}`}
                            pattern="^[A-Za-z0-9\-\' ]{3,50}$"
                            minLength={3}
                            maxLength={50}
                            title="Clinic name must be 3–50 characters and can include letters, numbers, spaces, hyphens (-), and apostrophes (')"
                        />

                    </p>
                </div>

                <div>
                    <h1 className='text-sm font-normal mb-2'>
                        Email<span className="text-red-600">*</span>
                    </h1>
                    <p className="text-[#838383] text-sm font-normal mb-6">
                        <input
                            name="email"
                            type="email"
                            placeholder="Email"
                            value={adminDetails.email}
                            onChange={handleChanges}
                            onInput={(e) => {
                                e.target.value = e.target.value.replace(/[^a-zA-Z0-9@._-]/g, '');
                            }}
                            className="w-full border-2 rounded-xl p-2 outline-none hover:border-secondary2"
                            pattern="^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$"
                            title="Enter a valid email like user@example.com. No spaces or special characters."
                        />

                    </p>
                </div>
                <hr className="h-px my-8 bg-gray-200 border-0 dark:bg-gray-700" />
                <h2 className="font-medium text-black mb-[13px]">
                    Hospital Details<span className="text-red-600">*</span>
                </h2>
                <p className="text-[#838383] text-sm font-normal mb-6">
                    <textarea
                        name="about"
                        className={`w-full border-2 rounded-xl p-2 outline-none
                        ${!true
                                ? 'bg-gray-100 hover:bg-gray-200'
                                : 'hover:border-secondary2'
                            }`}
                        placeholder="write about your hospital"
                        rows={2}
                        required={true}
                        value={adminDetails.about}
                        onChange={handleChanges}
                    />
                </p>
                <div>
    <h1 className='font-medium text-black'>Services</h1>
    <Select
        labelId="demo-multiple-checkbox-label"
        id="demo-multiple-checkbox"
        className='w-full sm:w-1/2 border-2 rounded-xl outline-none'
        multiple
        value={service}
        onChange={handleSelectChange}
        displayEmpty
        renderValue={(selected) => {
            if (selected.length === 0) {
                return <span style={{ color: '#999' }}>Select services...</span>;
            }
            return selected.join(', ');
        }}
        MenuProps={MenuProps}
    >
        {showService.map((name) => (
            <MenuItem key={name} value={name}>
                <Checkbox checked={service.includes(name)} />
                <ListItemText primary={name} />
            </MenuItem>
        ))}
    </Select>
</div>

                <div className='flex flex-col lg:flex-row lg:flex-wrap gap-4 lg:gap-0'>
                    <div className="space-y-3 w-full lg:w-1/2">
                        <h2 className="font-medium text-black mb-[13px]">Select Profile Image</h2>
                        <div className="w-full lg:w-11/12 h-50 relative border-2 border-dashed border-gray-500 rounded-md flex items-center justify-center">
                            {!profile ? (
                                <label className="w-full h-full flex items-center justify-center cursor-pointer" htmlFor="imageUpload">
                                    <svg
                                        className="w-10 h-10 text-gray-400"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="1.5"
                                        viewBox="0 0 24 24"
                                    >
                                        <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                                        <circle cx="8.5" cy="8.5" r="1.5" />
                                        <path d="M21 15l-5-5L5 21" />
                                    </svg>
                                    <input
                                        id="imageUpload"
                                        type="file"
                                        accept="image/*"
                                        name="photo"
                                        className='hidden'
                                        ref={fileInputRef}
                                        onChange={async (e) => {
                                            const file = e.target.files[0];
                                            if (file) {
                                                const url = await handlePhotoUpload(file);
                                                setAdminDetails((prev) => ({
                                                    ...prev,
                                                    profileImage: url,
                                                }));
                                                setProfile(url);
                                            }
                                        }}
                                    />
                                </label>
                            ) : (
                                <>
                                    <img
                                        src={profile}
                                        alt="Preview"
                                        className="object-cover rounded-md h-[98%]"
                                    />
                                    <button
                                        className="absolute top-1 right-1 bg-red-600 hover:bg-red-700 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm"
                                        onClick={handleRemove}
                                    >
                                        ✕
                                    </button>
                                </>
                            )}
                        </div>
                    </div>
                    <div className="space-y-3 w-full lg:w-1/2">
                        <h2 className="font-medium text-black mb-[13px]">Select Background Image</h2>
                        <div className="w-full lg:w-11/12 h-50 relative border-2 border-dashed border-gray-500 rounded-md flex items-center justify-center">
                            {!bgImage ? (
                                <label className="w-full h-full flex items-center justify-center cursor-pointer" htmlFor="imageBgUpload">
                                    <svg
                                        className="w-10 h-10 text-gray-400"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="1.5"
                                        viewBox="0 0 24 24"
                                    >
                                        <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                                        <circle cx="8.5" cy="8.5" r="1.5" />
                                        <path d="M21 15l-5-5L5 21" />
                                    </svg>
                                    <input
                                        id="imageBgUpload"
                                        type="file"
                                        accept="image/*"
                                        name="photo"
                                        className='hidden'
                                        ref={bgFileInputRef}
                                        onChange={async (e) => {
                                            const file = e.target.files[0];
                                            if (file) {
                                                const url = await handleCoverUpload(file);
                                                setAdminDetails((prev) => ({
                                                    ...prev,
                                                    coverImage: url,
                                                }));
                                                setBgImage(url);
                                            }
                                        }}
                                    />
                                </label>
                            ) : (
                                <>
                                    <img
                                        src={bgImage}
                                        alt="Preview"
                                        className="object-cover rounded-md h-[98%]"
                                    />
                                    <button
                                        className="absolute top-1 right-1 bg-red-600 hover:bg-red-700 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm"
                                        onClick={handleBgRemove}
                                    >
                                        ✕
                                    </button>
                                </>
                            )}
                        </div>
                    </div>
                    <div className="mt-5 flex justify-end w-full">
                        <button
                            className="bg-secondary text-white font-semibold py-2 px-4 rounded flex items-center hover:bg-secondary/90 transition"
                            onClick={submitForm}
                        >
                            Submit
                            {/* <PaperAirplaneIcon className="ml-2 w-4 h-4" /> */}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AddVetForSuperAdmin;