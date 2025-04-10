import React from 'react';
import dog from '../../images/dog.jpg';

const TreatmentInfo = () => {
  return (
    <div className="min-h-screen bg-gray-50 p-8 space-y-6">
      {/* Pet Profile and Basic Info */}
      <div className="flex gap-6 bg-white rounded-xl shadow-lg p-8">
        <img
          src={dog}
          alt="Dog Profile"
          className="w-32 h-32 rounded-full object-cover shadow-md"
        />

        <div className="flex flex-col w-full gap-4">
          {/* Pet Name & Breed Name */}
          <div className="flex gap-4">
            <div className="w-1/2">
              <label className="block text-gray-600 font-semibold mb-1">
                Pet Name
              </label>
              <input
                type="text"
                value="Zuzu"
                placeholder="Enter Pet Name"
                className="w-full h-10 border border-gray-300 rounded-lg px-4 focus:outline-none focus:ring-2 focus:ring-blue-400 shadow-sm"
              />
            </div>
            <div className="w-1/2">
              <label className="block text-gray-600 font-semibold mb-1">
                Breed Name
              </label>
              <input
                type="text"
                value="Beagle"
                placeholder="Enter Breed Name"
                className="w-full h-10 border border-gray-300 rounded-lg px-4 focus:outline-none focus:ring-2 focus:ring-blue-400 shadow-sm"
              />
            </div>
          </div>

          {/* Age */}
          <div className="w-1/4">
            <label className="block text-gray-600 font-semibold mb-1">
              Age
            </label>
            <input
              type="text"
              value="3"
              placeholder="Enter Age"
              className="w-full h-10 border border-gray-300 rounded-lg px-4 focus:outline-none focus:ring-2 focus:ring-blue-400 shadow-sm"
            />
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-lg p-8 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <label className="block text-gray-600 font-semibold mb-1">
              Disease Name
            </label>
            <input
              type="text"
              value="Viral Fever"
              placeholder="Disease Name"
              className="w-full h-10 border border-gray-300 rounded-lg px-4 focus:outline-none focus:ring-2 focus:ring-blue-400 shadow-sm"
            />
          </div>
          <div>
            <label className="block text-gray-600 font-semibold mb-1">
              Symptoms
            </label>
            <input
              type="text"
              value="Fever, Cough"
              placeholder="Symptoms"
              className="w-full h-10 border border-gray-300 rounded-lg px-4 focus:outline-none focus:ring-2 focus:ring-blue-400 shadow-sm"
            />
          </div>
          <div>
            <label className="block text-gray-600 font-semibold mb-1">
              Note
            </label>
            <input
              type="text"
              value="Prescribed bed rest"
              placeholder="Enter Note"
              className="w-full h-10 border border-gray-300 rounded-lg px-4 focus:outline-none focus:ring-2 focus:ring-blue-400 shadow-sm"
            />
          </div>
        </div>

        <div>
          <h2 className="text-xl font-bold text-gray-700 mb-4">Treatment</h2>
          <div>
            <label className="block text-gray-600 font-semibold mb-1">
              Medication
            </label>
            <input
              type="text"
              value="Paracetamol"
              placeholder="Enter Medication"
              className="w-full h-10 border border-gray-300 rounded-lg px-4 focus:outline-none focus:ring-2 focus:ring-blue-400 shadow-sm"
            />
          </div>
          <div>
            <label className="block text-gray-600 font-semibold mb-1">
              Note
            </label>
            <input
              type="text"
              value="Paracetamol"
              placeholder="Enter Medication"
              className="w-full h-10 border border-gray-300 rounded-lg px-4 focus:outline-none focus:ring-2 focus:ring-blue-400 shadow-sm"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default TreatmentInfo;
