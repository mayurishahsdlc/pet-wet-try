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
    const [data, setData] = useState({
        clinic_name: "",
        email: "",
        about: ""
    })
    const [service, setService] = useState([]);
    const [profile, setProfile] = useState("");
    const [bgImage, setBgImage] = useState("");

    const handleChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setProfile({
                file,
                url: URL.createObjectURL(file),
            });
        }
    };


    // console.log("profile", profile)
    const fileInputRef = useRef(null);
    const handleRemove = () => {
        setProfile(null);
    };

    const handleBgChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setBgImage({
                file,
                url: URL.createObjectURL(file),
            });
        }
    };

    const handleBgRemove = () => {
        setBgImage(null);
        setAdminDetails((prev) => ({
            ...prev,
            coverImage: '',
        }));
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

    const submitForm = async () => {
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
        const response = await apiPOST("admin/register-admin-by-superadmin", payload)
        console.log(response)
        if (response?.data?.code === 201) {
            toast.success('Vet added successfully');
        } else {
            toast.error(response?.data?.data || 'Failed to add vet');
        }
    };


    const validateForm = () => {
        if (!data.clinic_name.trim()) {
            return false;
        }
        if (!data.email.trim()) {
            return false;
        }
        if (!data.about.trim()) {
            return false;
        }
        if (service.length == 0) {
            return false;
        }
        return true;
    };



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

    // console.log("adminDetails", adminDetails);


    const handleChanges = (e) => {
        const { name, value } = e.target;
        setAdminDetails((prev) => ({
            ...prev,
            [name]: value,
        }));
    };


    const handlePhotoUpload = async (file) => {
        const url = await uploadAssetToAWSWeb(file, 'profileImage');
        // console.log("url::: response", url)
        return url;
    };

    const handleCoverUpload = async (file) => {
        const url = await uploadAssetToAWSWeb(file, 'coverImage');
        // console.log("url::: response", url)
        return url;
    };



    return (
        <div>
            <div className="m-4 p-4 bg-white rounded-xl shadow-md space-y-4">
                <h2 className="font-medium text-black mb-[13px]">
                    Admin Details <span className="text-red-600">*</span>
                </h2>

                <div>
                    <h1 className='text-sm font-normal mb-2'>
                        First Name <span className="text-red-600">*</span>
                    </h1>
                    <p className="text-[#838383] text-sm font-normal mb-6">
                        <input
                            name="firstName"
                            type="text"
                            placeholder="First Name"
                            value={adminDetails.firstName}
                            onChange={handleChanges}

                            className={`w-full border-2 rounded-xl p-2 outline-none  
                    ${!true ? 'bg-gray-100 hover:bg-gray-200' : 'hover:border-secondary2'
                                }`}
                        />
                    </p>
                </div>

                <div>
                    <h1 className='text-sm font-normal mb-2'>
                        Last Name <span className="text-red-600">*</span>
                    </h1>
                <p className="text-[#838383] text-sm font-normal mb-6">
                    <input
                        name="lastName"
                        type="text"
                        placeholder="Last Name"
                        value={adminDetails.lastName}
                        onChange={handleChanges}

                        className={`w-full border-2 rounded-xl p-2 outline-none  
                    ${!true ? 'bg-gray-100 hover:bg-gray-200' : 'hover:border-secondary2'
                            }`}
                    />
                </p>
                </div>

                <div>
                <h1 className='text-sm font-normal mb-2'>
                        Clinic Name <span className="text-red-600">*</span>
                    </h1> 
                <p className="text-[#838383] text-sm font-normal mb-6">
                    <input
                        name="clinicname"
                        type="text"
                        placeholder="Clinic Name"
                        value={adminDetails.clinicname}
                        onChange={handleChanges}

                        className={`w-full border-2 rounded-xl p-2 outline-none  
                    ${!true ? 'bg-gray-100 hover:bg-gray-200' : 'hover:border-secondary2'
                            }`}
                    />
                </p>
                </div>

                <div>
                <h1 className='text-sm font-normal mb-2'>
                        Email <span className="text-red-600">*</span>
                    </h1>
                <p className="text-[#838383] text-sm font-normal mb-6">
                    <input
                        name="email"
                        type="email"
                        placeholder="Email"
                        value={adminDetails.email}
                        onChange={handleChanges}
                        className="w-full border-2 rounded-xl p-2 outline-none hover:border-secondary2"
                    />
                </p>
                </div>
                <hr className="h-px my-8 bg-gray-200 border-0 dark:bg-gray-700" />
                <h2 className="font-medium text-black mb-[13px]">
                    Hospital Details <span className="text-red-600">*</span>
                </h2>
                <p className="text-[#838383] text-sm font-normal mb-6">
                    <textarea
                        className={`w-full border-2 rounded-xl p-2 outline-none
                        ${!true
                                ? 'bg-gray-100 hover:bg-gray-200'
                                : 'hover:border-secondary2'
                            }`}
                        placeholder="write about your hospital"
                        rows={2}
                        required={true}
                        value={data.about}
                        onChange={(e) => setData({ ...data, 'about': e.target.value })}
                    />
                </p>
                <div>
                    <h1 className='font-medium text-black'>Services</h1>
                    <Select
                        labelId="demo-multiple-checkbox-label"
                        id="demo-multiple-checkbox"
                        className='w-1/2 border-2 rounded-xl outline-none '
                        multiple
                        value={service}
                        onChange={handleSelectChange}
                        // input={<OutlinedInput label="Service" />}
                        renderValue={(selected) => selected.join(', ')}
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

                <div className='flex flex-wrap'>
                    <div className="space-y-3 w-1/2">
                        <h2 className="font-medium text-black mb-[13px]">Select Profile Image</h2>
                        <div className="w-11/12 h-50 relative border-2 border-dashed border-gray-500 rounded-md flex items-center justify-center">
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
                                    {/* <input
                                        id="imageUpload"
                                        type="file"
                                        accept="image/*"
                                        className="hidden"
                                        onChange={handleChange}
                                    /> */}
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
                                                // setLoading(true);
                                                const url = await handlePhotoUpload(file);
                                                setAdminDetails((prev) => ({
                                                    ...prev,
                                                    profileImage: url,
                                                }));
                                                setProfile(url)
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
                    <div className="space-y-3 w-1/2">
                        <h2 className="font-medium text-black mb-[13px]">Select Backgroung Image</h2>
                        <div className="w-11/12 h-50 relative border-2 border-dashed border-gray-500 rounded-md flex items-center justify-center">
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
                                    {/* <input
                                        id="imageBgUpload"
                                        type="file"
                                        accept="image/*"
                                        className="hidden"
                                        onChange={handleBgChange}
                                    /> */}
                                    <input
                                        id="imageBgUpload"
                                        type="file"
                                        accept="image/*"
                                        name="photo"
                                        className='hidden'
                                        ref={fileInputRef}
                                        onChange={async (e) => {
                                            const file = e.target.files[0];
                                            if (file) {
                                                // setLoading(true);
                                                const url = await handleCoverUpload(file);
                                                setAdminDetails((prev) => ({
                                                    ...prev,
                                                    coverImage: url,
                                                }));
                                                setBgImage({ file, url });
                                            }
                                        }}

                                    />
                                </label>
                            ) : (
                                <>
                                    <img
                                        src={bgImage.url}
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
                            onClick={() => {
                                submitForm();
                            }}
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
