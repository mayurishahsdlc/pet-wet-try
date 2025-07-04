import React, { useState } from 'react';
import { FiX, FiLock, FiKey, FiRefreshCw } from 'react-icons/fi';
import { AiOutlineEye, AiOutlineEyeInvisible } from 'react-icons/ai';
import { apiPOST } from '../../utils/apiHelper';
import { toast } from 'react-toastify';

const PasswordModalVet = ({ isOpen, onClose }) => {
  const [form, setForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });

  const [visibility, setVisibility] = useState({
    currentPassword: false,
    newPassword: false,
    confirmPassword: false,
  });

  const [loading, setLoading] = useState(false);

  const inputFields = [
    {
      name: 'currentPassword',
      label: 'Current Password',
      icon: <FiKey className="absolute top-3 left-3 text-gray-400" />,
    },
    {
      name: 'newPassword',
      label: 'New Password',
      icon: <FiRefreshCw className="absolute top-3 left-3 text-gray-400" />,
    },
    {
      name: 'confirmPassword',
      label: 'Confirm New Password',
      icon: <FiRefreshCw className="absolute top-3 left-3 text-gray-400" />,
    },
  ];

  const validatePassword = (password) => {
    const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?#&_])[A-Za-z\d@$!%*?#&_]{8,}$/;
    return regex.test(password);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const toggleVisibility = (field) => {
    setVisibility((prev) => ({ ...prev, [field]: !prev[field] }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { currentPassword, newPassword, confirmPassword } = form;

    if (!currentPassword || !newPassword || !confirmPassword) {
      return toast.error('All fields are required');
    }

    if (newPassword !== confirmPassword) {
      return toast.error('New password and confirm password do not match');
    }

    if (!validatePassword(newPassword)) {
      return toast.error(
        'Password must be at least 8 characters and include uppercase, lowercase, number, and special character'
      );
    }

    try {
      setLoading(true);
      const response = await apiPOST('/vet/change-password', {
        currentPassword,
        newPassword,
      });

      if (response?.status === 200) {
        toast.success('Password changed successfully');
        onClose();
        setForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
      } else {
        toast.error(response?.data?.data || 'Failed to change password');
      }
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/30 flex items-center justify-center">
      <div className="bg-white rounded-2xl p-8 w-full max-w-sm shadow-2xl relative">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-500 transition"
          aria-label="Close Modal"
        >
          <FiX className="w-6 h-6" />
        </button>

        {/* Modal Title */}
        <h2 className="text-xl font-bold text-center text-gray-800 mb-6 flex items-center justify-center gap-2">
          <FiLock className="w-5 h-5 text-secondary2" />
          Change Password
        </h2>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          {inputFields.map(({ name, label, icon }) => (
            <div key={name}>
              <label className="text-sm font-medium text-gray-700 mb-1 block">
                {label} <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                {icon}
                <input
                  type={visibility[name] ? 'text' : 'password'}
                  name={name}
                  placeholder={label}
                  required
                  value={form[name]}
                  onChange={handleChange}
                  className="w-full pl-10 pr-10 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 outline-none"
                />
                <span
                  className="absolute right-3 top-3 text-gray-500 cursor-pointer"
                  onClick={() => toggleVisibility(name)}
                >
                  {visibility[name] ? <AiOutlineEyeInvisible /> : <AiOutlineEye />}
                </span>
              </div>
            </div>
          ))}

          <button
            type="submit"
            className={`w-full py-2 font-medium rounded-lg text-white transition ${
              loading ? 'bg-gray-400 cursor-not-allowed' : 'bg-secondary2 hover:bg-secondary2/90'
            }`}
            disabled={loading}
          >
            {loading ? 'Updating...' : 'Update Password'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default PasswordModalVet;
