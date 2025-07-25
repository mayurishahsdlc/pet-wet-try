import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { AiOutlineEye, AiOutlineEyeInvisible } from 'react-icons/ai';
import { loginUser } from '../../reducers/userSlice';
import { useDispatch } from 'react-redux';
import { toast } from 'react-toastify';
import adminIcon from '../../images/authentication/adminIcon.svg';
import Fitpez from '../../images/icon/FitPez_For_Vets.png';

const PageLogin = () => {
  const { pathname } = useLocation();
  const validRoles = ['admin', 'superadmin', 'vet', 'nurse'];

  const extractedRole = pathname.split('/login/')[1] || '';
  const [role, setRole] = useState(
    validRoles.includes(extractedRole) ? extractedRole : ''
  );

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [showPassword, setShowPassword] = useState(true);
  const [isChecked, setIsChecked] = useState(false);
  const [userDetails, setUserDetails] = useState({
    email: '',
    password: '',
    role: role,
  });

  const [errorState, setErrorState] = useState({
    email: { hasError: false, message: '' },
    password: { hasError: false, message: '' },
  });

  useEffect(() => {
    const updatedRole = pathname.split('/login/')[1] || '';
    if (validRoles.includes(updatedRole)) {
      setRole(updatedRole);
      setUserDetails((prevDetails) => ({
        ...prevDetails,
        role: updatedRole,
      }));
    }
  }, [pathname]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setUserDetails((prevDetails) => ({
      ...prevDetails,
      [name]: value,
    }));

    setErrorMessage('');
    setErrorState((prevState) => ({
      ...prevState,
      [name]: { hasError: false, message: '' },
    }));
  };

  const checkValidation = (userDetails) => {
    const { email, password } = userDetails;
    let isValid = true;
    const errors = {
      email: { hasError: false, message: '' },
      password: { hasError: false, message: '' },
    };

    if (!email) {
      errors.email = { hasError: true, message: 'Email is required' };
      isValid = false;
    }

    if (!password) {
      errors.password = { hasError: true, message: 'Password is required' };
      isValid = false;
    }

    setErrorState(errors);
    return isValid;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validated = checkValidation(userDetails);

    if (validated) {
      try {
        setLoading(true);
        const response = await dispatch(loginUser({ userDetails })).unwrap();
        if (response.status === "success") {

          if (response?.role === 'superadmin') navigate('/superadmin-dashboard');
          else if (response?.role === 'admin') navigate('/dashboard');
          else if (response?.role === 'vet') navigate('/vet-schedule');
          toast.success('Sign In Successful');
        } else if (response.status === 'otp_required') {
          navigate(`/verify-email-registration/${response.token}`, {
            state: { email: response.email },
          });
        }
      } catch (errorMessage) {
        console.error(errorMessage);
        toast.error(errorMessage || 'Failed to Sign In');
        setUserDetails(prevDetails => ({
          ...prevDetails,
          password: ''
        }));
      } finally {
        setLoading(false);
      }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-8 max-w-[414px]">
      <div className="">
        <div className="text-center mb-8">
          <div className="pt-3 pl-12 sm:hidden flex items-center justify-center gap-2 mb-4">
            <img src={Fitpez} onClick={() => navigate("/")} className='cursor-pointer w-16' alt="Pet-Vet logo" />
            <p className="font-semibold text-base"></p>
          </div>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-semibold font-poppins text-textcolor tracking-wide mb-2">
            Welcome to the FitPez Portal
          </h1>
          <p className="text-sm sm:text-base font-medium text-textgray tracking-wide">
            We are happy to see you again
          </p>
        </div>

        {['admin', 'superadmin'].includes(role) ? (
          <div className="flex items-center justify-center w-full mb-8">
            <img src={adminIcon} alt="icon" className="mr-3 w-6 h-6 sm:w-8 sm:h-8" />
            <span className="uppercase text-base sm:text-lg font-semibold text-textcolor">
              {role === 'superadmin' ? 'Executive Admin' : 'Administrator'}
            </span>
          </div>
        ) : (
          <div className="relative flex items-center justify-center w-full mb-8 bg-primary rounded-full p-1">
            <button
              className={`w-1/2 py-2 sm:py-3 text-center text-xs sm:text-sm font-medium rounded-full transition-all duration-300 ${role === 'vet'
                ? 'bg-secondary text-white shadow-md'
                : 'text-textTertiary hover:text-textcolor'
                }`}
              onClick={() => {
                setRole('vet');
                navigate('/login/vet');
              }}
            >
              Veterinarian
            </button>
            <button
              className={`w-1/2 py-2 sm:py-3 text-center text-xs sm:text-sm font-medium rounded-full transition-all duration-300 ${role === 'nurse'
                ? 'bg-secondary text-white shadow-md'
                : 'text-textTertiary hover:text-textcolor'
                }`}
              onClick={() => {
                setRole('nurse');
                navigate('/login/nurse');
              }}
            >
              Nurse
            </button>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="sr-only">Email</label>
            <input
              type="email"
              name="email"
              placeholder="Email"
              maxLength={30}
              minLength={5}
              value={userDetails.email}
              onChange={handleChange}
              className={`w-full px-4 py-3 text-sm sm:text-sm font-medium rounded-lg bg-primary text-textcolor outline-none focus:ring-2 focus:ring-secondary transition-all duration-200 ${errorState.email.hasError ? 'border-2 border-red-500 focus:border-red-500' : 'border-2 border-transparent'
                }`}
            />
            {errorState.email.hasError && (
              <p className="text-red-600 text-sm mt-1">
                {errorState.email.message}
              </p>
            )}
          </div>

          <div className="relative">
            <input
              type={showPassword ? 'password' : 'text'}
              name="password"
              placeholder="Password"
              value={userDetails.password}
              maxLength={30}
              minLength={5}
              onChange={handleChange}
              className={`w-full pr-12 px-4 py-3 text-sm sm:text-base font-medium rounded-lg bg-primary text-textcolor outline-none focus:ring-2 focus:ring-secondary transition-all duration-200 ${errorState.password.hasError ? 'border-2 border-red-500 focus:border-red-500' : 'border-2 border-transparent'
                }`}
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors duration-200"
              aria-label="Toggle password visibility"
            >
              {showPassword ? (
                <AiOutlineEyeInvisible size={20} />
              ) : (
                <AiOutlineEye size={20} />
              )}
            </button>
            {errorState.password.hasError && (
              <p className="text-red-600 text-sm mt-1">
                {errorState.password.message}
              </p>
            )}
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-0 text-gray-400 mt-6">
            <label className="flex items-center space-x-2 cursor-pointer">
              <input
                type="checkbox"
                checked={isChecked}
                onChange={() => setIsChecked(!isChecked)}
                className="text-secondary ring-secondary rounded focus:ring-2 focus:ring-secondary"
              />
              <span className="text-xs sm:text-sm text-textgray font-medium">
                Remember for 30 days
              </span>
            </label>
            <span
              onClick={() => navigate('/forget-password')}
              className="text-secondary font-medium text-xs sm:text-sm cursor-pointer hover:underline transition-all duration-200"
            >
              Forget Password?
            </span>
          </div>

          <button
            type="submit"
            className="w-full py-3 sm:py-4 mt-6 rounded-3xl bg-secondary text-white text-sm sm:text-base font-semibold hover:bg-secondary/90 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            disabled={loading}
          >
            {loading ? 'Signing in...' : 'Sign In'}
          </button>

          {errorMessage && (
            <p className="text-red-500 text-center text-sm mt-4">{errorMessage}</p>
          )}
        </form>

        <div className="mt-6 sm:mt-8 text-center space-y-3">
          {role === 'superadmin' && (
            <div className="text-sm sm:text-base font-medium text-textgray">
              Login as an{' '}
              <a
                href="#"
                className="text-secondary underline hover:text-secondary/80 transition-colors duration-200"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/login/admin');
                }}
              >
                Admin
              </a>
            </div>
          )}
          {role === 'admin' && (
            <div className="text-sm sm:text-base font-medium text-textgray">
              Login as a{' '}
              <a
                href="#"
                className="text-secondary underline hover:text-secondary/80 transition-colors duration-200"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/login/superadmin');
                }}
              >
                Executive Admin
              </a>
            </div>
          )}
          {['vet', 'nurse'].includes(role) && (
            <div className="text-sm sm:text-base font-medium text-textgray">
              Login as an{' '}
              <a
                href="#"
                className="text-secondary underline hover:text-secondary/80 transition-colors duration-200"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/login/admin');
                }}
              >
                Admin
              </a>
            </div>
          )}

          {['admin', 'superadmin'].includes(role) && (
            <div className="text-sm sm:text-base font-medium text-textgray">
              Don't have an account?{' '}
              <a
                href="#"
                className="text-secondary hover:text-secondary/80 transition-colors duration-200"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/signup');
                }}
              >
                Create one
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PageLogin;