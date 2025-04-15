import React from 'react';

const ConfirmationPopup = ({
  message,
  btnMessage1,
  btnMessage2,
  onConfirm,
  onCancel,
}) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
        <p className="text-gray-800 mb-6 text-center">{message}</p>
        <div className="flex justify-center gap-4">
          <button
            onClick={onConfirm}
            className="px-4 py-2 bg-buttonPrimary text-white rounded hover:bg-blue-600 transition"
          >
            {btnMessage1}
          </button>
          <button
            onClick={onCancel}
            className="px-4 py-2 bg-gray-300 text-gray-800 rounded hover:bg-gray-400 transition"
          >
            {btnMessage2}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmationPopup;
