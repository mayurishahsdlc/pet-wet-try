import React from 'react';
import { FiX, FiLock, FiKey, FiRefreshCw } from 'react-icons/fi';

const PasswordModal = ({ isOpen, onClose }) => {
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
        <form className="space-y-4">
          <div className="relative">
            <FiKey className="absolute top-3 left-3 text-gray-400" />
            <input
              type="password"
              placeholder="Current Password"
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 outline-none"
            />
          </div>
          <div className="relative">
            <FiRefreshCw className="absolute top-3 left-3 text-gray-400" />
            <input
              type="password"
              placeholder="New Password"
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 outline-none"
            />
          </div>
          <div className="relative">
            <FiRefreshCw className="absolute top-3 left-3 text-gray-400" />
            <input
              type="password"
              placeholder="Confirm New Password"
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 outline-none"
            />
          </div>

          <button
            type="submit"
            className="w-full py-2 bg-secondary2 hover:bg-secondary2 transition text-white font-medium rounded-lg"
          >
            Update Password
          </button>
        </form>
      </div>
    </div>
  );
};

export default PasswordModal;
