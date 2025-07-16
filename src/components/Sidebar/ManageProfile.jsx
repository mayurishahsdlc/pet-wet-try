import React, { useEffect, useRef, useState } from 'react'
import { logoutAction } from '../../reducers/userSlice';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import userPic from "../../images/duser.png";
import Notification from "../../images/icon/Notification_icon.svg"
import arrowDown from "../../images/icon/arrow_down.svg"
import { apiGET } from '../../utils/apiHelper';
import veterinaryWithPaw from "../../images/authentication/veterinary-with-paw.svg";
import { IoIosArrowDown } from "react-icons/io";

const ManageProfile = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const [isOptionsOpen, setIsOptionsOpen] = useState(false);
    const { user } = useSelector(state => state.auth)
    console.log("User Role:", user?.role);
    console.log("User ID:", user);
    const dropdownRef = useRef(null);

    const [adminProfile, setAdminProfile] = useState(null);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await apiGET(`/admin/profile/${user?._id}`);
                if (response?.status === 200 && response?.data?.data) {
                    setAdminProfile(response.data.data);
                } else {
                    setAdminProfile({});
                }
            } catch (error) {
                console.error('Error fetching admin profile:', error);
                setAdminProfile({});
            }
        };

        if (user?._id) fetchData();
    }, []);

    const toggleOptions = () => {
        setIsOptionsOpen(prev => !prev);
    }

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsOptionsOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    return (
        <div className='relative' ref={dropdownRef}>
            <div className='flex gap-2'>
                <div className='bg-[#F0F0F0] flex justify-center px-2 md:px-[1.1rem] py-2 cursor-pointer rounded-xl'>
                    <img src={Notification} alt="bellIcon" className='w-4' />
                </div>
                <div className='md:min-w-[200px]'>
                    <div
                        // onClick={() => navigate('/clinic-profile')}
                        className="bg-[#F0F0F0] rounded-xl px-1 py-2 md:py-[5px] flex items-center justify-between md:pl-1 md:pr-2 gap-3 w-full"
                    >
                        <div className='hidden md:flex items-center gap-2'>
                            <img
                                src={adminProfile?.profileUrl?.trim() ? adminProfile?.profileUrl : veterinaryWithPaw}
                                alt="userPic"
                                className="w-10 h-10 object-cover rounded-full"
                            />
                            {user?.role === "admin" && <span className='text-textsecondary whitespace-nowrap text-xs'>{adminProfile?.surName} {" "} {adminProfile?.firstName}</span>}
                            {(user?.role === "vet" || user?.role === "nurse") && <span className='text-textsecondary whitespace-nowrap text-xs'>{user?.surName} {" "} {user?.firstName}</span>}
                            {user?.role === "superadmin" && <span className='text-textsecondary whitespace-nowrap text-xs'>{user?.username}</span>}
                        </div>
                        <IoIosArrowDown className='cursor-pointer' size={22} onClick={toggleOptions} />
                        {/* <img src={arrowDown} onClick={toggleOptions} alt="arrowDown" /> */}
                    </div>
                </div>
            </div>
            {
                isOptionsOpen &&
                <div
                    className="absolute mt-1 md:px-1 right-0.5 md:w-[140px] z-30 rounded-xl bg-primary text-textcolor border border-gray-200 shadow-lg p-1"
                >
                    {/* <button
                        className="font-medium w-full text-left  py-2 text-sm hover:bg-secondary   hover:text-white  cursor-pointer  rounded-lg"
                        onClick={() => navigate("/profile")}
                    >
                        <span className='ml-4'>

                            Profile
                        </span>
                    </button> */}
                    <button
                        className="font-medium w-full px-4 md:mx-0 py-2 text-sm hover:bg-secondary hover:text-white cursor-pointer  rounded-lg"
                        onClick={() => {
                            toast.success("Logout successfully!");
                            dispatch(logoutAction());
                            navigate(`/login/${ user?.role || "admin"}`)
                        }}
                    >
                        Logout
                    </button>
                </div>
            }
        </div>
    )
}

export default ManageProfile;


// import React, { useState } from 'react'
// import { logoutAction } from '../../reducers/userSlice';
// import { useDispatch, useSelector } from 'react-redux';
// import { toast } from 'react-toastify';
// import { useNavigate } from 'react-router-dom';
// import userPic from "../../images/duser.png";

// const ManageProfile = () => {
//     const navigate = useNavigate();
//     const dispatch = useDispatch();
//     const [isOptionsOpen, setIsOptionsOpen] = useState(false);
//     const { user } = useSelector(state => state.auth)

//     const toggleOptions = () => {
//         if (isOptionsOpen) {
//             setIsOptionsOpen(false);
//         } else {
//             setIsOptionsOpen(true);
//         }
//     }

//     return (
//         <div className=''>
//             <div onClick={() => toggleOptions()} className="bg-[#F0F0F0] relative cursor-pointer rounded-lg py-[5px] flex items-center justify-center pl-[5px] pr-[14px] gap-[14px]">
//                 <img src={userPic} alt="user profile picture" className="h-[32px] w-[32px]" />
//                 <span>Roman Clinic</span>
//             </div>
//             {
//                 isOptionsOpen &&
//                 <div className='transition-all absolute top-16 flex flex-col rounded-lg gap-4 bg-primary  text-textcolor px-4 py-2 mx-2 mr-18 '>
//                     <div className='flex justify-center items-center'
//                         onClick={() => navigate("/profile")}
//                     >
//                         {/*<img src={personIcon} alt="img" />*/}
//                         <button className=" font-medium  w-full text-xs text-center"> Profile </button>
//                         {/*<img src={arrowIcon} alt="img" />*/}
//                     </div>
//                     <div >
//                         <div className='flex justify-center items-center cursor-pointer'
//                             onClick={() => {
//                                 toast.success("Logout successfully!");
//                                 dispatch(logoutAction());
//                             }}
//                         >
//                             {/*<img src={logoutIcon} alt="img" />*/}
//                             <button className=" font-medium  w-full text-xs text-center">
//                                 Logout
//                             </button>
//                             {/*<img src={arrowIcon} alt="img" />*/}
//                         </div>
//                     </div>
//                 </div>
//             }

//         </div>

//     )
// }

// export default ManageProfile


// {/* <div className="flex mt-2 mx-2 mb-2 justify-between text-textcolor" onClick={() => toggleOptions()}>
// <div className='flex gap-2 bg-primary rounded-lg p-1 mr-1'>
//     {/*<img src={hocUserOne} alt="img" />*/}
// // <div className='flex justify-center items-center pr-1'>
// //     <button className="truncate font-medium   w-full  text-xs text-center">{user?.firstName ?  user?.firstName :"" + " "} {user?.lastName ? user?.lastName :""}</button>
// //     &nbsp;
// {/*<img src={arrowIcon} className='mr-3 transition-all' alt="img" style={{ rotate: isOptionsOpen && "-90deg" }} />*/ }
// //         &nbsp;
// //     </div>
// // </div>
// // <div>
// //     <div className='flex justify-center gap-1 mt-2'>
// //         <div className='flex bg-primary rounded-lg p-1 px-2'>
// {/* <img src={question} className='' alt="img" /> */ }
// // </div>
// // <div className='flex bg-primary rounded-lg p-1'>
// {/* <img src={bell} alt="img" /> */ }
// {/* </div>
//     </div>
// </div> */}
// {/* </div> */ } 