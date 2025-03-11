
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { apiPOST } from '../../utils/apiHelper';
import { toast } from 'react-toastify';
// import arrowPreviousPage from '../../images/icon/arrow-previous-page.svg'
import AuthBaseLayout from '../../layout/AuthBaseLayout';

const PageForgetPasswordEmail = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [userDetails, setUserDetails] = useState({
    email: '',
  })
  const [errorState, setErrorState] = useState({
    email: false,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUserDetails((prevDetails) => ({
      ...prevDetails,
      [name]: value,
    }));
  }

  const checkValidation = (userDetails) => {
    const { email } = userDetails;

    if (!email) {
      setErrorMessage('Please provide your email!');
      setErrorState({ email: !email, });
      setLoading(false);
      return false;
    }

    setErrorState({ email: false });
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const validated = checkValidation(userDetails);

      if (validated) {
        const response = await apiPOST(`/v1/auth/forgot-password`, userDetails);
        const result = response?.data;

        if (result?.code === 200) {
          console.log("result ::->", result.data.token);

          navigate(`/verify-code/${result.data.token}`, { state: { email: userDetails.email } });
          toast.success("Code sent to your email");
        } else {
          toast.error(result?.message || "Failed to send Code")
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
      <h2 className="text-3xl text-center font-semibold text-textcolor mb-2">Forgot Password</h2>
      <p className="text-textgray text-center text-md mb-8">No worries, We will send you reset instruction</p>
      <form onSubmit={handleSubmit} className="space-y-4 mt-16">
        <div>
          <label className="sr-only">Email</label>
          <input
            type="email"
            name="email"
            placeholder="Enter Your Email"
            value={userDetails.email}
            onChange={(e) => handleChange(e)}
            className={`w-full px-4 py-2 rounded-md bg-primary text-textcolor placeholder:text-textgray outline-none focus:ring-2 focus:ring-secondary ${errorState.email ? 'border border-red-700' : ''}`}
          />
        </div>
        <button
          type="submit"
          className="w-full py-2 rounded-md bg-secondary text-white font-medium"
          disabled={loading}
        >
          {loading ? "Resetting password..." : "Reset password"}
        </button>
        {errorMessage && <p className="text-red-500 text-center mt-4">{errorMessage}</p>}
      </form>
      <div className="flex justify-center gap-2 mt-6 text-sm cursor-pointer" onClick={() => navigate("/login")}>
        <img src={arrowPreviousPage} alt="img" />
        <span className="text-textgray">Back to Sign In</span>
      </div>
    </AuthBaseLayout>
  );
};

export default PageForgetPasswordEmail;