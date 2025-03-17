import React, { useState } from 'react'
import { logoutAction } from '../../reducers/userSlice';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-toastify';
// import personIcon from "../../images/icon/myprofile/person-icon.svg"
// import logoutIcon from "../../images/icon/myprofile/logout-icon.svg"
// import arrowIcon from "../../images/icon/myprofile/arrow-icon.svg"
// import question from "../../images/icon/myprofile/question.svg"
// import bell from "../../images/icon/myprofile/bell.svg"
// import caretIcon from "../../images/icon/myprofile/caret-icon.svg"
// import hocUserOne from "../../images/user/hoc-user-one.png"
import { useNavigate } from 'react-router-dom';

const ManageProfile = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const [isOptionsOpen, setIsOptionsOpen] = useState(false);
    const {user } = useSelector(state=>state.auth)

    const toggleOptions = () => {
        if (isOptionsOpen) {
            setIsOptionsOpen(false);
        } else {
            setIsOptionsOpen(true);
        }
    }

    return (
        <div className=''>
            {
                isOptionsOpen &&
                <div className='transition-all flex flex-col rounded-lg gap-4 bg-primary text-textcolor px-4 py-2 mx-2 mr-18 '>
                    <div className='flex justify-center items-center'
                    onClick={()=> navigate("/profile")}
                    >
                        {/*<img src={personIcon} alt="img" />*/}
                        <button className=" font-medium  w-full text-xs text-center"> Profile </button>
                        {/*<img src={arrowIcon} alt="img" />*/}
                    </div>
                    <div >
                        <div className='flex justify-center items-center cursor-pointer'
                            onClick={() => {
                                toast.success("Logout successfully!");
                                dispatch(logoutAction());
                            }}
                        >
                            {/*<img src={logoutIcon} alt="img" />*/}
                            <button className=" font-medium  w-full text-xs text-center">
                                Logout
                            </button>
                            {/*<img src={arrowIcon} alt="img" />*/}
                        </div>
                    </div>
                </div>
            }
            <div className="flex mt-2 mx-2 mb-2 justify-between text-textcolor" onClick={() => toggleOptions()}>
                <div className='flex gap-2 bg-primary rounded-lg p-1 mr-1'>
                    {/*<img src={hocUserOne} alt="img" />*/}
                    <div className='flex justify-center items-center pr-1'>
                        <button className="truncate font-medium   w-full  text-xs text-center">{user?.firstName ?  user?.firstName :"" + " "} {user?.lastName ? user?.lastName :""}</button>
                        &nbsp;
                        {/*<img src={arrowIcon} className='mr-3 transition-all' alt="img" style={{ rotate: isOptionsOpen && "-90deg" }} />*/}
                        &nbsp;
                    </div>
                </div>
                <div>
                    <div className='flex justify-center gap-1 mt-2'>
                        <div className='flex bg-primary rounded-lg p-1 px-2'>
                            {/*<img src={question} className='' alt="img" />*/}
                        </div>
                        <div className='flex bg-primary rounded-lg p-1'>
                            {/*<img src={bell} alt="img" />*/}
                        </div>
                    </div>
                </div>
            </div>
        </div>

    )
}

export default ManageProfile
