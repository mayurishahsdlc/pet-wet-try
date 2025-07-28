import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { AiOutlineEye, AiOutlineEyeInvisible } from 'react-icons/ai';
import { apiPOST } from '../../utils/apiHelper';
import { toast } from 'react-toastify';
import AuthBaseLayout from '../../layout/AuthBaseLayout';
import BackToLogin from '../../common/BackToLogin.jsx';

const PageSignUp = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(true);
  const [showConfirmPassword, setConfirmShowPassword] = useState(true);
  const nameRegex = /^[a-zA-Z\s]+$/;
  const nameRegexWithEmtyString = /^[a-zA-Z\s]*$/;
  const emailRegex = /^[\w.-]+@([\w-]+\.)+[a-zA-Z]{2,}$/;
  const passwordRegex =
    /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
  const initialState = {
    clinicname: '',
    email: '',
    password: '',
    confirmPassword: '',
  };

  const [userDetails, setUserDetails] = useState(initialState);

  const [errorState, setErrorState] = useState({
    clinicname: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [errorMessages, setErrorMessages] = useState({
    clinicname: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === 'clinicname') {
      if (!nameRegexWithEmtyString.test(value)) {
        return;
      }
    }
    setUserDetails((prevDetails) => ({
      ...prevDetails,
      [name]: value,
    }));
    setErrorState((prev) => ({ ...prev, [name]: false }));
    setErrorMessages((prev) => ({ ...prev, [name]: '' }));
  };

  const checkValidation = (userDetails) => {
    const { email, password, clinicname, confirmPassword } = userDetails;

    const errors = {
      clinicname: '',
      email: '',
      password: '',
      confirmPassword: '',
    };

    let isValid = true;

    if (!clinicname || !nameRegex.test(clinicname)) {
      errors.clinicname = 'Enter a valid Clinic Name';
      isValid = false;
    }

    if (!email) {
      errors.email = 'Email is required';
      isValid = false;
    } else if (!emailRegex.test(email)) {
      errors.email = 'Invalid email format';
      isValid = false;
    }

    if (!password) {
      errors.password = 'Password is required';
      isValid = false;
    } else if (!passwordRegex.test(password)) {
      errors.password =
        'Password must contain at least 8 characters, 1 number, 1 special character (!@#$%&*)';
      isValid = false;
    }

    if (!confirmPassword) {
      errors.confirmPassword = 'Confirm Password is required';
      isValid = false;
    } else if (!passwordRegex.test(confirmPassword)) {
      errors.confirmPassword =
        'Confirm password must contain at least 8 characters, 1 number, 1 special character (!@#$%&*)';
      isValid = false;
    } else if (password !== confirmPassword) {
      errors.confirmPassword = 'Passwords do not match';
      isValid = false;
    }

    setErrorState({
      clinicname: !!errors.clinicname,
      email: !!errors.email,
      password: !!errors.password,
      confirmPassword: !!errors.confirmPassword,
    });
    setErrorMessages(errors);
    return isValid;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validated = checkValidation(userDetails);
    if (!validated) {
      return;
    }
    setLoading(true);
    try {
      const validated = checkValidation(userDetails);

      if (validated) {
        const response = await apiPOST(`/admin/register-admin`, {
          clinicname: userDetails.clinicname,
          email: userDetails.email,
          password: userDetails.password,
          role: 'admin',
        });
        const result = response?.data;

        if (result?.status) {
          const token = result?.data?.otpResult?.data?.token;
          const email = userDetails.email;
          navigate(`/verify-email-registration/${token}`, {
            state: { email },
          });
          toast.success('Signup Successful');
        } else {
          toast.error(result?.data || 'Failed to Signup');
          setErrorMessages(result?.message);
          setErrorState(true);
        }
      }
    } catch (error) {
      console.error('error', error);
      setErrorMessages('An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const accessToken = localStorage.getItem('accesstoken');
    if (accessToken) {
      navigate('/dashboard');
    }
  }, [navigate]);

  return (
    // <AuthBaseLayout>
      <div className="relative flex flex-col items-center justify-center w-full max-w-[414px] mx-auto min-h-screen px-4 py-8 md:px-6 lg:px-8">
        <div className="text-start sm:text-center mb-[37px] w-full">
          <h1 className="text-xl sm:text-[32px] font-semibold mb-2 font-poppins text-textcolor tracking-[0.64px]">
            Create an account
          </h1>
          <p className="text-lg sm:text-[16px] font-medium tracking-[0.32px] text-textgray">
           Create your FitPez account... it takes less than a minute
          </p>
        </div>
        <form onSubmit={handleSubmit} className="w-full">
          <input
            type="text"
            name="clinicname"
            maxLength={30}
            minLength={3}
            placeholder="Clinic Name"
            value={userDetails.clinicname}
            onChange={(e) => handleChange(e)}
            className={
              'w-full px-[16px] py-[10px] text-[14px] font-medium rounded-lg bg-primary text-textcolor outline-none focus:ring-2 focus:ring-secondary '
            }
          />
          {errorState.clinicname && (
            <p className="text-red-500 text-sm mt-1">
              {errorMessages.clinicname}
            </p>
          )}
          <div className="mt-[20px]">
            <label className="sr-only">Email</label>
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={userDetails.email}
              minLength={5}
              maxLength={30}
              onChange={(e) => handleChange(e)}
              className={
                'w-full px-[16px] py-[10px] text-[14px] font-medium rounded-lg bg-primary text-textcolor outline-none focus:ring-2 focus:ring-secondary'
              }
            />
            {errorState.email && (
              <p className="text-red-500 text-sm mt-1">{errorMessages.email}</p>
            )}
          </div>
          <div className="relative mt-[20px] ">
            <input
              type={showPassword ? 'password' : 'text'}
              name="password"
              placeholder="Password"
              minLength={8}
              maxLength={30}
              value={userDetails.password}
              onChange={(e) => handleChange(e)}
              className={
                'w-full px-[16px] pr-[40px] py-[10px] text-[14px] font-medium rounded-lg bg-primary text-textcolor outline-none focus:ring-2 focus:ring-secondary'
              }
            />
            {errorState.password && (
              <p className="text-red-500 text-sm mt-1">
                {errorMessages.password}
              </p>
            )}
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
          </div>
          <div className="relative mt-[20px] ">
            <input
              type={showConfirmPassword ? 'password' : 'text'}
              name="confirmPassword"
              placeholder="Re-Type Password"
              value={userDetails.confirmPassword}
              minLength={8}
              maxLength={30}
              onChange={(e) => handleChange(e)}
              className={
                'w-full px-[16px] pr-[40px] py-[10px] text-[14px] font-medium rounded-lg bg-primary text-textcolor outline-none focus:ring-2 focus:ring-secondary'
              }
            />
            {errorState.confirmPassword && (
              <p className="text-red-500 text-sm mt-1">
                {errorMessages.confirmPassword}
              </p>
            )}
            <button
              type="button"
              onClick={() => setConfirmShowPassword((prev) => !prev)}
              className="absolute right-3 top-3 text-gray-400"
              aria-label="Toggle password visibility"
            >
              {showConfirmPassword ? (
                <AiOutlineEyeInvisible size={20} />
              ) : (
                <AiOutlineEye size={20} />
              )}
            </button>
          </div>
          <div className="mt-[20px]"> 
            <span className="text-textgray block px-[20px] text-center text-[12px] tracking-[0.24px] font-medium">
              By creating an account, you agree to our{' '}
              <span className="text-secondary underline cursor-pointer font-normal">
                Privacy Policy{' '}
              </span>{' '}
              and{' '}
              <span className="text-secondary underline cursor-pointer font-normal">
                {' '}
                Terms of Service{' '}
              </span>
            </span>
          </div>
          <button
            type="submit"
            className="w-full py-[10px]  mt-[31px] rounded-[20px] bg-secondary text-white font-medium"
            disabled={loading}
          >
            {loading ? 'Creating account...' : 'Create Account'}
          </button>
          {/* {errorMessages && (
            <p className="text-red-500 text-center mt-4">{errorMessages}</p>
          )} */}
        </form>
        <BackToLogin />
      </div>
    // </AuthBaseLayout>
  );
};

export default PageSignUp;