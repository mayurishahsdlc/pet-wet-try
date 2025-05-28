import React, { useState } from 'react';
import {
  FiBell,
  FiUser,
  FiShield,
  FiGlobe,
  FiMoon,
  FiSun,
  FiMail,
  FiPhone,
  FiMapPin,
  FiSave,
  FiCamera,
  FiLock,
  FiEdit3,
  FiCheck,
  FiStar
} from 'react-icons/fi';
import PasswordModal from '../components/Modals/PasswordModal';

const SettingPage = () => {
  const [activeTab, setActiveTab] = useState('profile');

  const [profileData, setProfileData] = useState({
    clinicName: 'FitPez Veterinary Clinic',
    email: 'contact@fitpez.com',
    phone: '+1 (555) 123-4567',
    address: '123 Pet Street, Animal City, AC 12345'
  });

  const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false);
  const [profileImage, setProfileImage] = useState(null);


  const handleChangePassword = () => {
    setIsPasswordModalOpen(true);
  };

  const closePasswordModal = () => {
    setIsPasswordModalOpen(false);
  };

  const handleSave = () => {
    alert('SettingPage saved successfully!');
  };

  const tabs = [
    { id: 'profile', label: 'Profile', icon: FiUser },
    { id: 'security', label: 'Security', icon: FiShield }
  ];

  const ToggleSwitch = ({ enabled, onChange, size = 'md' }) => {
    const sizeClasses = {
      sm: 'h-5 w-9',
      md: 'h-6 w-11',
      lg: 'h-7 w-13'
    };

    const thumbSizes = {
      sm: 'h-3 w-3',
      md: 'h-4 w-4',
      lg: 'h-5 w-5'
    };

    return (
      <button
        onClick={onChange}
        className={`${sizeClasses[size]} relative inline-flex items-center rounded-full p-1 transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-cyan-200 ${enabled
          ? 'bg-gradient-to-r from-cyan-500 to-teal-500 shadow-lg'
          : 'bg-gray-300 hover:bg-gray-400'
          }`}
      >
        <span
          className={`${thumbSizes[size]} transform rounded-full bg-white shadow-md transition-all duration-300 ${enabled ? `translate-x-${size === 'sm' ? '4' : size === 'md' ? '5' : '6'}` : 'translate-x-0'
            }`}
        />
        {enabled && (
          <FiCheck className="absolute right-1 w-3 h-3 text-white" />
        )}
      </button>
    );
  };

  return (
    <div className="bg-gradient-to-br from-slate-50 via-white to-cyan-50 my-3 mx-6 rounded-2xl h-[85vh] overflow-hidden relative">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-72 h-72 bg-gradient-to-bl from-cyan-100/40 to-transparent rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-teal-100/30 to-transparent rounded-full blur-3xl"></div>

      <div className="relative z-10 h-full flex">
        {/* Sidebar Navigation */}
        <div className="w-64 bg-white/70 backdrop-blur-sm border-r border-gray-200/50 p-6">

          <nav className="space-y-2">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center px-4 py-3 rounded-xl transition-all duration-300 group ${activeTab === tab.id
                    ? 'bg-secondary2  text-white shadow-lg transform translate-x-1'
                    : 'text-gray-600 hover:bg-white/80 hover:text-gray-800 hover:shadow-md'
                    }`}
                >
                  <Icon className={`w-5 h-5 mr-3 transition-transform duration-300 ${activeTab === tab.id ? 'scale-110' : 'group-hover:scale-105'
                    }`} />
                  <span className="font-medium">{tab.label}</span>
                  {activeTab === tab.id && (
                    <div className=""></div>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Profile Summary */}
          <div className="mt-8 p-4 bg-gradient-to-br from-gray-50 to-white rounded-xl border border-gray-200/50">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-secondary2  rounded-full flex items-center justify-center">
                <FiUser className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="font-semibold text-gray-800 text-sm">Dr. Smith</p>
                <p className="text-gray-500 text-xs">Administrator</p>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 p-8 overflow-y-auto">
          {/* Profile Tab */}
          {activeTab === 'profile' && (
            <div className="max-w-2xl">
              <div className="mb-6">
                <h2 className="text-xl font-bold text-gray-800 mb-2">Profile Information</h2>
                <p className="text-gray-600">Update your clinic details and contact information</p>
              </div>

              <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-white/20">
                {/* Profile Picture Section */}
                <div className="flex items-center space-x-6 mb-8 pb-6 border-b border-gray-100">
                  <div className="relative">
                    {profileImage ? (
                      <img
                        src={URL.createObjectURL(profileImage)}
                        alt="Profile"
                        className="w-20 h-20 object-cover rounded-2xl"
                      />
                    ) : (
                      <div className="w-20 h-20 bg-neutral-100 rounded-2xl flex items-center justify-center">
                        <FiUser className="w-10 h-10 text-black" />
                      </div>
                    )}

                    {/* Upload Button */}
                    <label className="absolute -bottom-1 -right-1 w-7 h-7 bg-white rounded-full shadow-lg flex items-center justify-center cursor-pointer hover:shadow-xl transition-shadow">
                      <FiCamera className="w-3 h-3 text-gray-600" />
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => {
                          if (e.target.files[0]) setProfileImage(e.target.files[0]);
                        }}
                        className="hidden"
                      />
                    </label>

                    {/* Remove Button */}
                    {profileImage && (
                      <button
                        onClick={() => setProfileImage(null)}
                        className="absolute -top-1 -right-1 w-4 h-4 bg-red-400 text-white rounded-full flex items-center justify-center text-xs hover:bg-red-500 transition"
                        title="Remove"
                      >
                        ×
                      </button>
                    )}
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800">Clinic Logo</h3>
                    <p className="text-sm text-gray-500">Upload a professional logo</p>
                  </div>
                </div>


                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-6">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Clinic Name</label>
                      <div className="relative">
                        <input
                          type="text"
                          value={profileData.clinicName}
                          onChange={(e) => setProfileData({ ...profileData, clinicName: e.target.value })}
                          className="w-full px-4 py-3 bg-gray-50/50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all duration-300"
                        />
                        <FiEdit3 className="absolute right-3 top-3 w-4 h-4 text-gray-400" />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Email Address</label>
                      <div className="relative">
                        <FiMail className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                        <input
                          type="email"
                          value={profileData.email}
                          onChange={(e) => setProfileData({ ...profileData, email: e.target.value })}
                          className="w-full pl-10 pr-4 py-3 bg-gray-50/50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all duration-300"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Phone Number</label>
                      <div className="relative">
                        <FiPhone className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                        <input
                          type="tel"
                          value={profileData.phone}
                          onChange={(e) => setProfileData({ ...profileData, phone: e.target.value })}
                          className="w-full pl-10 pr-4 py-3 bg-gray-50/50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all duration-300"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Address</label>
                      <div className="relative">
                        <FiMapPin className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                        <textarea
                          value={profileData.address}
                          onChange={(e) => setProfileData({ ...profileData, address: e.target.value })}
                          rows="3"
                          className="w-full pl-10 pr-4 py-3 bg-gray-50/50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all duration-300 resize-none"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Appearance Tab */}
          {/* {activeTab === 'appearance' && (
            <div className="max-w-2xl">
              <div className="mb-6">
                <h2 className="text-xl font-bold text-gray-800 mb-2">Appearance SettingPage</h2>
                <p className="text-gray-600">Customize the look and feel of your workspace</p>
              </div>

              <div className="space-y-6">

                <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/20">
                  <div className="flex items-center space-x-4 mb-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-400 rounded-xl flex items-center justify-center">
                      <FiGlobe className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-800">Language</h3>
                      <p className="text-sm text-gray-500">Choose your preferred language</p>
                    </div>
                  </div>

                  <select
                    value={language}
                    onChange={(e) => setLanguage(e.target.value)}
                    className="w-full px-4 py-3 bg-gray-50/50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all duration-300"
                  >
                    <option value="English">🇺🇸 English</option>
                    <option value="Spanish">🇪🇸 Español</option>
                    <option value="French">🇫🇷 Français</option>
                    <option value="German">🇩🇪 Deutsch</option>
                  </select>
                </div>
              </div>
            </div>
          )} */}

          {/* Security Tab */}
          {activeTab === 'security' && (
            <div className="max-w-2xl">
              <div className="mb-6">
                <h2 className="text-xl font-bold text-gray-800 mb-2">Security & Privacy</h2>
                <p className="text-gray-600">Keep your account safe and secure</p>
              </div>

              <div className="space-y-4">
                {[
                  {
                    title: 'Change Password',
                    description: 'Update your account password regularly',
                    icon: FiLock,
                    action: 'Change',
                    status: 'Last changed 2 weeks ago',
                    onClick: handleChangePassword
                  },
                  // {
                  //   title: 'Two-Factor Authentication',
                  //   description: 'Add an extra layer of security',
                  //   icon: FiShield,
                  //   action: 'Enable',
                  //   status: 'Not configured'
                  // }
                ].map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <div key={index} onClick={item.onClick} className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/20 hover:shadow-xl transition-all duration-300 group">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                          <div className="w-12 h-12 bg-gradient-to-br from-red-400 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                            <Icon className="w-5 h-5 text-white" />
                          </div>
                          <div>
                            <h3 className="font-semibold text-gray-800">{item.title}</h3>
                            <p className="text-sm text-gray-500">{item.description}</p>
                            <p className="text-xs text-gray-400 mt-1">{item.status}</p>
                          </div>
                        </div>
                        <button className="px-4 py-2 bg-gradient-to-r from-gray-100 to-gray-200 hover:from-gray-200 hover:to-gray-300 text-gray-700 rounded-xl transition-all duration-300 font-medium">
                          {item.action}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Save Button */}
          <div className="mt-12 flex justify-end">
            <button
              onClick={handleSave}
              className="flex items-center px-8 py-3 bg-secondary2  hover:bg-secondary2  text-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 font-semibold"
            >
              <FiSave className="w-4 h-4 mr-2" />
              Save Changes
            </button>
          </div>
        </div>
      </div>
      <PasswordModal isOpen={isPasswordModalOpen} onClose={closePasswordModal} />

    </div>
  );
};

export default SettingPage;