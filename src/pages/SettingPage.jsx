import React, { useState } from 'react';
import { MdOutlineLocalOffer } from "react-icons/md";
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
  FiStar,
  FiPlus,
  FiTrendingUp,
  FiPercent,
  FiTag,
  FiCalendar,
  FiUsers,
  FiTrash2,
  FiEye,
  FiEyeOff
} from 'react-icons/fi';
import PasswordModal from '../components/Modals/PasswordModal';
import { apiPOST } from '../utils/apiHelper';
import { toast } from 'react-toastify';

const SettingPage = () => {
  const [activeTab, setActiveTab] = useState('profile');
  const [offers, setOffers] = useState([
    {
      id: 1,
      title: "New Pet Parent Special",
      description: "20% off first visit for new pet owners",
      discount: 20,
      type: "percentage",
      startDate: "2024-01-01",
      endDate: "2024-12-31",
      isActive: true,
      usageCount: 45,
      maxUsage: 100,
      category: "First Visit"
    },
    {
      id: 2,
      title: "Vaccination Package Deal",
      description: "Buy 3 vaccinations, get the 4th free",
      discount: 25,
      type: "package",
      startDate: "2024-02-01",
      endDate: "2024-06-30",
      isActive: true,
      usageCount: 23,
      maxUsage: 50,
      category: "Vaccination"
    },
    {
      id: 3,
      title: "Senior Pet Care",
      description: "$50 off comprehensive senior pet checkup",
      discount: 50,
      type: "fixed",
      startDate: "2024-03-01",
      endDate: "2024-08-31",
      isActive: false,
      usageCount: 12,
      maxUsage: 30,
      category: "Senior Care"
    }
  ]);

  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newOffer, setNewOffer] = useState({
    title: '',
    description: '',
    discount: '',
    type: 'percentage',
    startDate: '',
    endDate: '',
    maxUsage: '',
    category: ''
  });

  const toggleOfferStatus = (id) => {
    setOffers(offers.map(offer =>
      offer.id === id ? { ...offer, isActive: !offer.isActive } : offer
    ));
  };

  const deleteOffer = (id) => {
    setOffers(offers.filter(offer => offer.id !== id));
  };

  const handleCreateOffer = () => {
    if (newOffer.title && newOffer.description && newOffer.discount) {
      const offer = {
        id: Date.now(),
        ...newOffer,
        discount: Number(newOffer.discount),
        maxUsage: Number(newOffer.maxUsage),
        isActive: true,
        usageCount: 0
      };
      setOffers([...offers, offer]);
      setNewOffer({
        title: '',
        description: '',
        discount: '',
        type: 'percentage',
        startDate: '',
        endDate: '',
        maxUsage: '',
        category: ''
      });
      setShowCreateModal(false);
      toast.success('Offer created successfully!');
    }
  };


  const [profileData, setProfileData] = useState({
    clinicname: '',
    email: '',
    zipCode: '',
    phone: '',
    address: ''
  });

  console.log(profileData);


  const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false);
  const [profileImage, setProfileImage] = useState(null);


  const handleChangePassword = () => {
    setIsPasswordModalOpen(true);
  };

  const closePasswordModal = () => {
    setIsPasswordModalOpen(false);
  };

  // const handleSave = () => {
  //   alert('SettingPage saved successfully!');
  // };


  const handleSave = async () => {
    const payload = profileData;

    try {
      const response = await apiPOST(`/admin/update-admin-profile`, payload);

      console.log('API Response:', response);

      if (response?.status >= 200 && response?.status < 300) {
        toast.success('Profile details saved successfully');
      } else {
        toast.error('Failed to save profile details');
      }
    } catch (error) {
      console.error('Error:', error);
      toast.error('An unexpected error occurred');
    }
  };



  const tabs = [
    { id: 'profile', label: 'Profile', icon: FiUser },
    { id: 'security', label: 'Security', icon: FiShield },
    // { id: 'offers', label: 'Offers', icon: MdOutlineLocalOffer }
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
        </div>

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
                    <p className="font-semibold text-gray-800 text-sm">Dr. Smith</p>
                    <p className="text-gray-500 text-xs">Administrator</p>
                  </div>
                </div>


                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-6">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Clinic Name</label>
                      <div className="relative">
                        <input
                          type="text"
                          value={profileData.clinicname}
                          onChange={(e) => setProfileData({ ...profileData, clinicname: e.target.value })}
                          className="w-full px-4 py-3 bg-gray-50/50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all duration-300"
                        />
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

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Zip Code</label>
                      <div className="relative">
                        <input
                          type="emailzipCode"
                          value={profileData.zipCode}
                          onChange={(e) => setProfileData({ ...profileData, zipCode: e.target.value })}
                          className="w-full px-4  pr-4 py-3 bg-gray-50/50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all duration-300"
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
                          type="number"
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

          {/* Offers Tab */}
          {activeTab === 'offers' && (
            <div className="max-w-6xl">
              <div className="mb-6 flex justify-between items-center">
                <div>
                  <h2 className="text-2xl font-bold text-gray-800 mb-2">Special Offers & Promotions</h2>
                  <p className="text-gray-600">Create and manage special offers for your clinic</p>
                </div>
                <button
                  onClick={() => setShowCreateModal(true)}
                  className="flex items-center px-6 py-3 bg-secondary2 text-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 font-semibold"
                >
                  <FiPlus className="w-4 h-4 mr-2" />
                  Create New Offer
                </button>
              </div>

              {/* Stats Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-6 border border-blue-100">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-semibold text-blue-500 mb-1">Active Offers</p>
                      <p className="text-2xl font-bold text-blue-700">{offers?.filter(o => o.isActive).length}</p>
                    </div>
                    <div className="w-12 h-12 bg-blue-400 rounded-xl flex items-center justify-center">
                      <MdOutlineLocalOffer className="w-6 h-6 text-white" />
                    </div>
                  </div>
                </div>

                <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-6 border border-green-100">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-semibold text-green-500 mb-1">Total Redemptions</p>
                      <p className="text-2xl font-bold text-green-700">{offers.reduce((acc, offer) => acc + offer.usageCount, 0)}</p>
                    </div>
                    <div className="w-12 h-12 bg-green-400 rounded-xl flex items-center justify-center">
                      <FiTrendingUp className="w-6 h-6 text-white" />
                    </div>
                  </div>
                </div>

                <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-6 border border-purple-100">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-semibold text-purple-500 mb-1">Avg. Discount</p>
                      <p className="text-2xl font-bold text-purple-700">
                        {Math.round(offers.reduce((acc, offer) => acc + offer.discount, 0) / offers.length)}%
                      </p>
                    </div>
                    <div className="w-12 h-12 bg-purple-400 rounded-xl flex items-center justify-center">
                      <FiPercent className="w-6 h-6 text-white" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Offers List */}
              <div className="space-y-4">
                {offers.map((offer) => (
                  <div key={offer.id} className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-white/20 overflow-hidden hover:shadow-xl transition-all duration-300">
                    <div className="p-6">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center space-x-3 mb-3">
                            <div className={`px-3 py-1 rounded-full text-xs font-semibold ${offer.isActive
                              ? 'bg-green-100 text-green-700'
                              : 'bg-gray-100 text-gray-600'
                              }`}>
                              {offer.isActive ? 'Active' : 'Inactive'}
                            </div>
                            <div className="flex items-center space-x-1 px-2 py-1 bg-blue-50 text-blue-600 rounded-lg text-xs">
                              <FiTag className="w-3 h-3" />
                              <span>{offer.category}</span>
                            </div>
                          </div>

                          <h3 className="text-lg font-bold text-gray-800 mb-2">{offer.title}</h3>
                          <p className="text-gray-600 mb-4">{offer.description}</p>

                          <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500">
                            <div className="flex items-center space-x-1">
                              <FiCalendar className="w-4 h-4" />
                              <span>{offer.startDate} to {offer.endDate}</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <FiUsers className="w-4 h-4" />
                              <span>{offer.usageCount}/{offer.maxUsage} used</span>
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center space-x-4">
                          <div className="text-right">
                            <div className="text-2xl font-bold text-secondary2 mb-1">
                              {offer.type === 'percentage' ? `${offer.discount}% OFF` :
                                offer.type === 'fixed' ? `$${offer.discount} OFF` : 'PACKAGE DEAL'}
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-2">
                              <div
                                className="bg-secondary2 h-2 rounded-full transition-all duration-300"
                                style={{ width: `${(offer.usageCount / offer.maxUsage) * 100}%` }}
                              ></div>
                            </div>
                          </div>

                          <div className="flex flex-col space-y-2">
                            <button
                              onClick={() => toggleOfferStatus(offer.id)}
                              className={`p-2 rounded-lg transition-all duration-300 ${offer.isActive
                                ? 'bg-green-100 text-green-600 hover:bg-green-200'
                                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                                }`}
                              title={offer.isActive ? 'Deactivate' : 'Activate'}
                            >
                              {offer.isActive ? <FiEye className="w-4 h-4" /> : <FiEyeOff className="w-4 h-4" />}
                            </button>

                            <button
                              className="p-2 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200 transition-all duration-300"
                              title="Edit Offer"
                            >
                              <FiEdit3 className="w-4 h-4" />
                            </button>

                            <button
                              onClick={() => deleteOffer(offer.id)}
                              className="p-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition-all duration-300"
                              title="Delete Offer"
                            >
                              <FiTrash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {showCreateModal && (
            <div className="fixed inset-0 bg-black/50  z-50 flex items-center justify-center p-4">
              <div className="bg-white rounded-2xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-bold text-gray-800">Create New Offer</h3>
                  <button
                    onClick={() => setShowCreateModal(false)}
                    className="w-8 h-8 bg-gray-100 hover:bg-gray-200 rounded-full flex items-center justify-center transition-colors"
                  >
                    ×
                  </button>
                </div>

                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Offer Title</label>
                      <input
                        type="text"
                        value={newOffer.title}
                        onChange={(e) => setNewOffer({ ...newOffer, title: e.target.value })}
                        className="w-full px-4 py-3 bg-gray-50/50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all duration-300"
                        placeholder="Enter offer title"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Category</label>
                      <input
                        type="text"
                        value={newOffer.category}
                        onChange={(e) => setNewOffer({ ...newOffer, category: e.target.value })}
                        className="w-full px-4 py-3 bg-gray-50/50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all duration-300"
                        placeholder="e.g., Vaccination, Senior Care"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Description</label>
                    <textarea
                      value={newOffer.description}
                      onChange={(e) => setNewOffer({ ...newOffer, description: e.target.value })}
                      rows="3"
                      className="w-full px-4 py-3 bg-gray-50/50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all duration-300 resize-none"
                      placeholder="Describe your offer"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Discount Type</label>
                      <select
                        value={newOffer.type}
                        onChange={(e) => setNewOffer({ ...newOffer, type: e.target.value })}
                        className="w-full px-4 py-3 bg-gray-50/50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all duration-300"
                      >
                        <option value="percentage">Percentage (%)</option>
                        <option value="fixed">Fixed Amount ($)</option>
                        <option value="package">Package Deal</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Discount Value</label>
                      <input
                        type="number"
                        value={newOffer.discount}
                        onChange={(e) => setNewOffer({ ...newOffer, discount: e.target.value })}
                        className="w-full px-4 py-3 bg-gray-50/50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all duration-300"
                        placeholder={newOffer.type === 'percentage' ? '20' : '50'}
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Max Usage</label>
                      <input
                        type="number"
                        value={newOffer.maxUsage}
                        onChange={(e) => setNewOffer({ ...newOffer, maxUsage: e.target.value })}
                        className="w-full px-4 py-3 bg-gray-50/50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all duration-300"
                        placeholder="100"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Start Date</label>
                      <input
                        type="date"
                        value={newOffer.startDate}
                        onChange={(e) => setNewOffer({ ...newOffer, startDate: e.target.value })}
                        className="w-full px-4 py-3 bg-gray-50/50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all duration-300"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">End Date</label>
                      <input
                        type="date"
                        value={newOffer.endDate}
                        onChange={(e) => setNewOffer({ ...newOffer, endDate: e.target.value })}
                        className="w-full px-4 py-3 bg-gray-50/50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all duration-300"
                      />
                    </div>
                  </div>

                  <div className="flex justify-end space-x-4 pt-6">
                    <button
                      onClick={() => setShowCreateModal(false)}
                      className="px-6 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl transition-all duration-300 font-semibold"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={handleCreateOffer}
                      className="px-6 py-3 bg-secondary2 text-white rounded-xl transition-all duration-300 font-semibold"
                    >
                      Create Offer
                    </button>
                  </div>
                </div>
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