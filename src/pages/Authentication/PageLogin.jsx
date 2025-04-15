import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { AiOutlineEye, AiOutlineEyeInvisible } from 'react-icons/ai';
import { loginUser } from '../../reducers/userSlice';
import { useDispatch } from 'react-redux';
import { toast } from 'react-toastify';
import AuthBaseLayout from '../../layout/AuthBaseLayout';
import adminIcon from '../../images/authentication/adminIcon.svg';

const PageLogin = () => {
  const { pathname } = useLocation();
  const validRoles = ['admin', 'vet', 'nurse'];

  const extractedRole = pathname.split('/login/')[1] || '';
  const [role, setRole] = useState(
    validRoles.includes(extractedRole) ? extractedRole : '',
  );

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
        const response = await dispatch(loginUser({ userDetails })).unwrap();
        console.log(response);

        if (response.status === 'success') {
          if (response?.role === "admin") navigate('/dashboard');
          if (response?.role === "vet") navigate('/vet-Schedule');
          toast.success('Sign In Successful');
        } else if (response.status === 'otp_required') {
          navigate(`/verify-email-registration/${response.token}`, {
            state: { email: response.email },
          });
        }
      } catch (errorMessage) {
        console.error(errorMessage);
        toast.error(errorMessage || 'Failed to Sign In');
      }
    }
    // } else {
    //   toast.error('Invalid Role');
    // }
  };

  useEffect(() => {
    const accessToken = localStorage.getItem('accesstoken');
    if (accessToken) {
      navigate('/dashboard');
    }
  }, [navigate]);

  return (
    <AuthBaseLayout>
      <div className="relative flex flex-col items-center justify-center w-[414px] mx-auto h-screen">
        <div className="text-start sm:text-center">
          <h1 className="text-[32px] font-semibold font-poppins text-textcolor tracking-[0.64px]">
            Welcome to Fitpiz
          </h1>
          <p className="text-[16px] font-medium mb-[29px] text-textgray tracking-[0.32px]">
            We are happy to see you again, Enter your Email and Password
          </p>
          {role !== 'admin' ? (
            <>
              <div className="relative flex items-center justify-center w-full pb-[45px] pt-[35px]">
                <button
                  className={`absolute left-[15px] w-1/2 py-[10px] text-center text-[14px] font-medium rounded-full transition-all duration-300 ${role === 'vet'
                      ? 'bg-secondary text-white z-10'
                      : 'text-textTertiary z-0 bg-primary'
                    }`}
                  onClick={() => {
                    setRole('vet');
                    navigate('/login/vet');
                  }}
                >
                  Veterinarian
                </button>
                <button
                  className={`absolute right-[15px] w-1/2 py-[10px] text-center text-[14px] font-medium rounded-full transition-all duration-300 ${role === 'nurse'
                      ? 'bg-secondary text-white z-10'
                      : 'text-textTertiary z-0 bg-primary'
                    }`}
                  onClick={() => {
                    setRole('nurse');
                    navigate('/login/nurse');
                  }}
                >
                  Nurse
                </button>
              </div>
            </>
          ) : (
            <div className="flex items-center justify-center w-full mb-[45px]">
              <img src={adminIcon} alt="icon" className="mr-3" />
              <span className="uppercase text-[18px] font-semibold text-textcolor">
                Administrator
              </span>
            </div>
          )}
        </div>
        <form onSubmit={handleSubmit} className="w-full">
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
              className={`w-full px-[16px] py-[10px] text-[14px] font-medium mb-[4px] rounded-lg bg-primary text-textcolor outline-none focus:ring-2 focus:ring-secondary ${errorState.email.hasError ? 'border border-red-700' : ''
                }`}
            />
            {errorState.email.hasError && (
              <p className="text-red-600 text-sm mb-[16px]">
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
              className={`w-full pr-[40px] px-[16px] py-[10px] text-[14px] font-medium mb-[4px] rounded-lg bg-primary text-textcolor outline-none focus:ring-2 focus:ring-secondary ${errorState.password.hasError ? 'border border-red-700' : ''
                }`}
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              className="absolute right-3 top-3 text-gray-400"
              aria-label="Toggle password visibility"
            >
              {showPassword ? (
                <AiOutlineEyeInvisible size={20} />
              ) : (
                <AiOutlineEye size={20} />
              )}
            </button>
            {errorState.password.hasError && (
              <p className="text-red-600 text-sm mb-[16px]">
                {errorState.password.message}
              </p>
            )}
          </div>
          <div className="flex items-center justify-between text-gray-400 mb-[32px]">
            <label className="flex items-center space-x-2">
              <input
                type="checkbox"
                checked={isChecked}
                onChange={() => setIsChecked(!isChecked)}
                className="text-secondary ring-secondary"
              />
              <span className="text-xs text-textgray font-medium">
                Remember for 30 days
              </span>
            </label>
            <span
              onClick={() => navigate('/forget-password')}
              className="text-secondary font-medium text-xs cursor-pointer"
            >
              Forget Password?
            </span>
          </div>
          <button
            type="submit"
            className="w-full py-[10px] rounded-3xl bg-secondary text-white text-[16px] font-semibold "
            disabled={loading}
          >
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
          {errorMessage && (
            <p className="text-red-500 text-center mt-4">{errorMessage}</p>
          )}
        </form>
        <div className="mt-[31px] flex flex-col items-center">
          {role === 'admin' && (
            <div className="text-lg underline font-medium text-textgray">
              Login as an{' '}
              <a
                href="#"
                className="text-secondary"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/login/vet');
                }}
              >
                Employee
              </a>
            </div>
          )}
          {role === 'vet' && (
            <div className="text-lg font-medium text-textgray">
              Login as an{' '}
              <a
                href="#"
                className="text-secondary"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/login/admin');
                }}
              >
                Admin
              </a>
            </div>
          )}
          {role === 'nurse' && (
            <div className="text-lg font-medium text-textgray">
              Login as an{' '}
              <a
                href="#"
                className="text-secondary"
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
            <div className="mt-4 font-medium text-textgray">
              Don't have an account ?{' '}
              <a
                href="#"
                className="text-secondary"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/signup');
                }}
              >
                Create an account
              </a>
            </div>
          )}
        </div>
      </div>
    </AuthBaseLayout>
  );
};

export default PageLogin;
