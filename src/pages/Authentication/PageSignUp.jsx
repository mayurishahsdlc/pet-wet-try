
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { AiOutlineEye, AiOutlineEyeInvisible } from 'react-icons/ai';
import { apiPOST } from '../../utils/apiHelper';
import { toast } from 'react-toastify';
// import googleLogo from '../../images/logo/google-logo.svg'
// import linkedinLogo from '../../images/logo/linkedin-logo.svg'
import AuthBaseLayout from '../../layout/AuthBaseLayout';

const PageSignUp = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [showPassword, setShowPassword] = useState(true);
  const [showConfirmPassword, setConfirmShowPassword] = useState(true);
  const nameRegex = /^[a-zA-Z\s]+$/;
  const nameRegexWithEmtyString = /^[a-zA-Z\s]*$/;
  const emailRegex = /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/;
  const passwordRegex = /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
  const [userDetails, setUserDetails] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
  })
  const [errorState, setErrorState] = useState({
    firstName: false,
    lastName: false,
    email: false,
    password: false,
    confirmPassword: false,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
  
    if (name === 'firstName' || name === 'lastName') {
      if (!nameRegexWithEmtyString.test(value)) {
        return;
      }
    }  
    setUserDetails((prevDetails) => ({
      ...prevDetails,
      [name]: value,
    }));
  };
  

  const checkValidation = (userDetails) => {
    const { email, password, firstName, lastName, confirmPassword } = userDetails;

    if (!email || !password) {
      setErrorMessage('Please provide your credentials!');
      setErrorState({ email: !email, password: !password });
      setLoading(false);
      return false;
    }
    if (!nameRegex.test(firstName)) {
      setErrorMessage('Enter first name');
      setErrorState({ firstName: true, lastName: false, email: false, password: false });
      setLoading(false);
      return false;
    }
    if (!nameRegex.test(lastName)) {
      setErrorMessage('Enter last name');
      setErrorState({ firstName: false, lastName: true });
      setLoading(false);
      return false;
    }

    if (!emailRegex.test(email)) {
      setErrorMessage('Invalid email format!');
      setErrorState({ email: true, password: false });
      setLoading(false);
      return false;
    }

    if (!passwordRegex.test(password)) {
      setErrorMessage('Password must include uppercase, lowercase, a symbol, and a number.');
      setErrorState({ email: false, password: true, firstName: false, lastName: false, confirmPassword: false });
      setLoading(false);
      return false;
    }
    if (!passwordRegex.test(confirmPassword)) {
      setErrorMessage('Confirm Password must include uppercase, lowercase, a symbol, and a number.');
      setErrorState({ email: false, confirmPassword: true, firstName: false, lastName: false, password: false });
      setLoading(false);
      return false;
    }

    if (!(password === confirmPassword)) {
      setErrorMessage("Passwords do not match!")
      setErrorState({ email: false, confirmPassword: true, firstName: false, lastName: false, password: true });
      return false;
    }
    // If all validations pass
    setErrorState({ email: false, password: false, confirmPassword: false, firstName: false, lastName: false });
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const validated = checkValidation(userDetails);

      if (validated) {
        const response = await apiPOST(`/v1/auth/signup`, {
          firstName: userDetails.firstName,
          lastName: userDetails.lastName,
          email: userDetails.email,
          password: userDetails.password,
          cPassword: userDetails.confirmPassword,
        });

        const result = response?.data;
        console.log("result", result);

        if (result?.status) {
          // localStorage.setItem('accesstoken', result.data.tokens.access.token);
          // localStorage.setItem('refreshToken', result.data.tokens.refresh.token);
          navigate("/login");
          toast.success("Signup Successful");
        } else {
          toast.error(result?.message || "Failed to Signup")
          setErrorMessage(result?.message);
          setErrorState(true);
        }
      }
    } catch (error) {
      console.error("error", error);
      setErrorMessage("An error occurred. Please try again.");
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
    <AuthBaseLayout>
      <h2 className="text-textcolor text-3xl text-center font-semibold mb-2">Create an account</h2>
      <p className="text-textgray text-center text-md mb-8">Create your account in House Of Companies, it takes less than a minute. </p>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className='flex gap-4'>
          <input
            type="text"
            name="firstName"
            placeholder="First Name"
            value={userDetails.firstName}
            onChange={(e) => handleChange(e)}
            className={`w-full px-4 py-2 rounded-md bg-primary text-textcolor placeholder:text-textgray outline-none focus:ring-2 focus:ring-secondary ${errorState.firstName ? 'border border-red-700' : ''}`}
          />
          <input
            type="text"
            name="lastName"
            placeholder="Last Name"
            value={userDetails.lastName}
            onChange={(e) => handleChange(e)}
            className={`w-full px-4 py-2 rounded-md bg-primary text-textcolor placeholder:text-textgray outline-none focus:ring-2 focus:ring-secondary ${errorState.lastName ? 'border border-red-700' : ''}`}
          />
        </div>
        <div>
          <label className="sr-only">Email</label>
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={userDetails.email}
            onChange={(e) => handleChange(e)}
            className={`w-full px-4 py-2 rounded-md bg-primary text-textcolor placeholder:text-textgray outline-none focus:ring-2 focus:ring-secondary ${errorState.email ? 'border border-red-700' : ''}`}
          />
        </div>
        <div className="relative">
          <input
            type={showPassword ? "password" : "text"}
            name="password"
            placeholder="Password"
            value={userDetails.password}
            onChange={(e) => handleChange(e)}
            className={`w-full px-4 py-2 rounded-md bg-primary text-textcolor placeholder:text-textgray outline-none focus:ring-2 focus:ring-secondary ${errorState.password ? 'border border-red-700' : ''}`}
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
        <div className="relative">
          <input
            type={showConfirmPassword ? "password" : "text"}
            name="confirmPassword"
            placeholder="Re-Type Password"
            value={userDetails.confirmPassword}
            onChange={(e) => handleChange(e)}
            className={`w-full px-4 py-2 rounded-md bg-primary text-textcolor placeholder:text-textgray outline-none focus:ring-2 focus:ring-secondary ${errorState.confirmPassword ? 'border border-red-700' : ''}`}
          />
          <button
            type="button"
            onClick={() => setConfirmShowPassword((prev) => !prev)}
            className="absolute right-3 top-3 text-gray-400"
            aria-label="Toggle password visibility"
          >
            {showConfirmPassword ? <AiOutlineEyeInvisible size={20} /> : <AiOutlineEye size={20} />}
          </button>
        </div>
        <div>
          <span className='text-textgray text-sm text-center'>
            By creating an account, you agree to our <span className='text-secondary cursor-pointer'> Privacy Policy </span> and <span className='text-secondary cursor-pointer'> Terms of Service </span>
          </span>
        </div>
        <button
          type="submit"
          className="w-full py-2 rounded-md bg-secondary text-white font-medium"
          disabled={loading}
        >
          {loading ? "Creating account..." : "Create account"}
        </button>
        {errorMessage && <p className="text-red-500 text-center mt-4">{errorMessage}</p>}
        <div className="flex items-center my-4">
          <hr className="flex-grow border-graylight" />
          <span className="mx-8 text-sm text-textcolor font-medium">OR</span>
          <hr className="flex-grow border-graylight" />
        </div>
        <button
          type="button"
          className="w-full py-2 rounded-lg bg-secondary text-white text-sm  border border-white hover:bg-gray-100 flex items-center justify-center space-x-2"
        >
          {/* <img src={googleLogo} alt="img" /> */}
          <span className=''>Continue with Google</span>
        </button>
        <button
          type="button"
          className="w-full py-2 rounded-lg bg-secondary text-white text-sm border border-white hover:bg-gray-800 flex items-center justify-center space-x-2 mt-2"
        >
          {/* <img src={linkedinLogo} alt="img" /> */}
          <span>Continue with LinkedIn</span>
        </button>
      </form>
      <p className="text-center text-textgray mt-8 text-sm font-medium">
        Already have an account? <span onClick={() => navigate("/login")} className="text-secondary cursor-pointer">Sign In</span>
      </p>
    </AuthBaseLayout>
  );
};

export default PageSignUp;