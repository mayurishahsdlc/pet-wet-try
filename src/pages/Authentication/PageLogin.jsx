// PageLogin.js
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { AiOutlineEye, AiOutlineEyeInvisible } from 'react-icons/ai';
import { loginUser } from '../../reducers/userSlice';
import { useDispatch } from 'react-redux';
import { toast } from 'react-toastify';
// import googleLogo from '../../images/logo/google-logo.svg';
// import linkedinLogo from '../../images/logo/linkedin-logo.svg';
import AuthBaseLayout from '../../layout/AuthBaseLayout';
import adminIcon from '../../images/authentication/adminIcon.svg'

const PageLogin = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch(); 
    const [loading, setLoading] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');
    const [showPassword, setShowPassword] = useState(true);
    const [isChecked, setIsChecked] = useState(false);
    const [userDetails, setUserDetails] = useState({
        email: '',
        password: '',
    });
    const [errorState, setErrorState] = useState({
        email: false,
        password: false,
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setUserDetails((prevDetails) => ({
            ...prevDetails,
            [name]: value,
        }));
    };

    const checkValidation = (userDetails) => {
        const { email, password } = userDetails;
        if (!email || !password) {
            setErrorMessage('Please provide your sign in credentials!');
            setErrorState({ email: !email, password: !password });
            setLoading(false);
            return false;
        }
        setErrorState({ email: false, password: false });
        return true;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const validated = checkValidation(userDetails);
        if (validated) {
            try {
                await dispatch(loginUser(userDetails)).unwrap();
                navigate('/dashboard');
                toast.success('Sign In Successful');
            } catch (errorMessage) {
                console.error(errorMessage);
                toast.error(errorMessage || 'Failed to Sign In');
            }
        }
    };

    useEffect(() => {
        const accessToken = localStorage.getItem('accesstoken');
        if (accessToken) {
            navigate('/dashboard');
        }
    }, [navigate]);

    return (
        <AuthBaseLayout>
            <h2 className="text-3xl text-center font-semibold text-textcolor mb-2">Welcome to FitPez</h2>
            <p className="text-textgray text-md mb-8 text-center">
                We are happy to see you again, Enter your Email and Password
            </p>
            <div className='flex justify-center items-center gap-4 mb-4'>
                <img src={adminIcon} alt="" />
                <span className='font-bold'>ADMINSTRATOR</span>
            </div>
            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="sr-only">Email</label>
                    <input
                        type="email"
                        name="email"
                        placeholder="Email"
                        value={userDetails.email}
                        onChange={handleChange}
                        className={`w-full px-4 py-2 rounded-md bg-primary text-textcolor outline-none focus:ring-2 focus:ring-secondary ${errorState.email ? 'border border-red-700' : ''
                            }`}
                    />
                </div>
                <div className="relative">
                    <input
                        type={showPassword ? 'password' : 'text'}
                        name="password"
                        placeholder="Password"
                        value={userDetails.password}
                        onChange={handleChange}
                        className="w-full px-4 py-2 rounded-md bg-primary text-textcolor outline-none focus:ring-2 focus:ring-secondary"
                    />
                    <button
                        type="button"
                        onClick={() => setShowPassword((prev) => !prev)}
                        className="absolute right-3 top-3 text-gray-400"
                        aria-label="Toggle password visibility"
                    >
                        {showPassword ? <AiOutlineEyeInvisible size={20} /> : <AiOutlineEye size={20} />}
                    </button>
                </div>
                <div className="flex items-center justify-between text-gray-400">
                    <label className="flex items-center space-x-2">
                        <input
                            type="checkbox"
                            checked={isChecked}
                            onChange={() => setIsChecked(!isChecked)}
                            className="text-secondary"
                        />
                        <span className="text-xs text-textgray font-medium">Remember for 30 days</span>
                    </label>
                    <span onClick={() => navigate('/forget-password')} className="text-secondary font-medium text-xs cursor-pointer">
                        Forget Password?
                    </span>
                </div>
                <button
                    type="submit"
                    className="w-full py-2 rounded-md bg-secondary text-white font-medium"
                    disabled={loading}
                >
                    {loading ? 'Signing in...' : 'Sign In'}
                </button>
                {errorMessage && <p className="text-red-500 text-center mt-4">{errorMessage}</p>}
                {/* <div className="flex items-center my-4">
                    <hr className="flex-grow border-graylight" />
                    <span className="mx-8 text-sm text-textcolor font-medium">OR</span>
                    <hr className="flex-grow border-graylight" />
                </div> */}
                {/* <button
                    type="button"
                    className="w-full py-2 rounded-lg bg-secondary text-white text-sm border border-white hover:bg-gray-100 flex items-center justify-center space-x-2"
                >
                    <span>Continue with Google</span>
                </button>
                <button
                    type="button"
                    className="w-full py-2 rounded-lg bg-secondary text-white text-sm border border-white hover:bg-gray-800 flex items-center justify-center space-x-2 mt-2"
                >
                    <span>Continue with LinkedIn</span>
                </button> */}
            </form>
            <p className="text-center text-textgray mt-8 font-medium">
                Login as an <span onClick={() => navigate('/signup')} className="text-secondary cursor-pointer">Employee</span>
            </p>
        </AuthBaseLayout>
    );
};

export default PageLogin;
