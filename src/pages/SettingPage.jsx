import React, { useEffect, useState } from 'react';
import { FiUser, FiShield } from 'react-icons/fi';
import { MdOutlineLocalOffer } from 'react-icons/md';
import ProfileTab from '../components/Settings/ProfileTab';
import SecurityTab from '../components/Settings/SecurityTab';
import OffersTab from '../components/Settings/OffersTab';
import PasswordModal from '../components/Modals/PasswordModal';
import { apiGET, apiPOST } from '../utils/apiHelper';
import { toast } from 'react-toastify';
import { useSelector } from 'react-redux';

const SettingPage = () => {
  const [activeTab, setActiveTab] = useState('profile');
  const { user } = useSelector((state) => state.auth);

  const [adminProfile, setAdminProfile] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await apiGET(`/admin/profile/${user?._id}`);
        if (response?.status === 200 && response?.data?.data) {
          setAdminProfile(response.data.data);
        } else {
          setAdminProfile({});
        }
      } catch (error) {
        console.error('Error fetching admin profile:', error);
        setAdminProfile({});
      }
    };

    if (user?._id) fetchData();
  }, [user?._id]);


  const [profileData, setProfileData] = useState(null);
  const [isProfileValid, setIsProfileValid] = useState(false);

  const [profileImage, setProfileImage] = useState(null);

  const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false);
  const [offers, setOffers] = useState([]);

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

  useEffect(() => {
    if (adminProfile && Object.keys(adminProfile).length > 0) {
      setProfileData({
        profileUrl: adminProfile?.profileUrl || '',
        title: adminProfile?.title || '',
        firstName: adminProfile?.firstName || '',
        surName: adminProfile?.surName || '',
        clinicname: adminProfile?.clinicname || adminProfile?.hospitalDetails?.hospitalName || '',
        email: adminProfile?.email || adminProfile?.hospitalDetails?.email || '',
        phone: adminProfile?.hospitalDetails?.phone || '',
        emergencyPhone: adminProfile?.hospitalDetails?.emergencyPhone || '',
        openingHours: adminProfile?.hospitalDetails?.openingHours || '',
        street: adminProfile?.hospitalDetails?.location?.street || '',
        zipcode: adminProfile?.hospitalDetails?.location?.zipcode || '',
        city: adminProfile?.hospitalDetails?.location?.city || '',
      });
    }
  }, [adminProfile]);


  const toggleOfferStatus = (id) =>
    setOffers(offers.map(offer =>
      offer.id === id ? { ...offer, isActive: !offer.isActive } : offer
    ));

  const deleteOffer = (id) =>
    setOffers(offers.filter(offer => offer.id !== id));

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
      setNewOffer({ title: '', description: '', discount: '', type: 'percentage', startDate: '', endDate: '', maxUsage: '', category: '' });
      setShowCreateModal(false);
      toast.success('Offer created successfully!');
    } ``
  };

  const handleSave = async () => {
    try {
      const response = await apiPOST(`/admin/update-admin-profile`, profileData);
      if (response?.status >= 200 && response?.status < 300) {
        toast.success('Profile details saved successfully');
      } else {
        toast.error('Failed to save profile details');
      }
    } catch (error) {
      toast.error('An unexpected error occurred');
    }
  };

  const handleChangePassword = () => setIsPasswordModalOpen(true);
  const closePasswordModal = () => setIsPasswordModalOpen(false);

  const tabs = [
    { id: 'profile', label: 'Profile', icon: FiUser },
    { id: 'security', label: 'Security', icon: FiShield },
    // { id: 'offers', label: 'Offers', icon: MdOutlineLocalOffer }
  ];

  return (
    <div className="my-3 mx-6 rounded-2xl h-[85vh] overflow-hidden relative my">
      <div className="relative bg-white z-10 h-full flex">

        {/* Sidebar Navigation */}
        <div className="w-64 bg-white/70 backdrop-blur-sm border-r border-gray-200/50 p-6">
          <nav className="space-y-2">
            {tabs.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setActiveTab(id)}
                className={`w-full flex items-center px-4 py-3 rounded-xl transition-all duration-300 group ${activeTab === id
                  ? 'bg-secondary2 text-white shadow-lg transform translate-x-1'
                  : 'text-gray-600 hover:bg-white/80 hover:text-gray-800 hover:shadow-md'
                  }`}
              >
                <Icon className="w-5 h-5 mr-3" />
                <span className="font-medium">{label}</span>
              </button>
            ))}
          </nav>
        </div>

        {/* Content Area */}
        <div className="flex-1 p-8 overflow-y-auto">
          {activeTab === 'profile' && profileData && (
            <ProfileTab
              profileData={profileData}
              setProfileData={setProfileData}
              profileImage={profileImage}
              setProfileImage={setProfileImage}
              setIsProfileValid={setIsProfileValid}
            />
          )}

          {activeTab === 'profile' && !profileData && (
            <div className="text-gray-500 text-center">Loading profile...</div>
          )}

          {activeTab === 'security' && (
            <SecurityTab handleChangePassword={handleChangePassword} />
          )}
          {activeTab === 'offers' && (
            <OffersTab
              offers={offers}
              setShowCreateModal={setShowCreateModal}
              showCreateModal={showCreateModal}
              newOffer={newOffer}
              setNewOffer={setNewOffer}
              handleCreateOffer={handleCreateOffer}
              toggleOfferStatus={toggleOfferStatus}
              deleteOffer={deleteOffer}
            />
          )}
          {activeTab === 'profile' &&
            <div className="mt-12 flex justify-end">
              <button
                onClick={handleSave}
                disabled={!isProfileValid || !profileData}
                className={`flex items-center px-8 py-3 rounded-xl shadow-lg font-semibold transition-all duration-300 transform ${isProfileValid && profileData
                  ? 'bg-secondary2 text-white hover:shadow-xl hover:-translate-y-1'
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  }`}
              >
                Save Changes
              </button>
            </div>}
        </div>
      </div>
      <PasswordModal isOpen={isPasswordModalOpen} onClose={closePasswordModal} />
    </div>
  );
};

export default SettingPage;
