import { useRef, useState } from "react";
import { CiCamera } from "react-icons/ci";
import { FiCamera, FiUpload } from "react-icons/fi";

const ProfileBanner = ({ name }) => {
  const [profileImage, setProfileImage] = useState(null);
  const [backgroundImage, setBackgroundImage] = useState(null);
  const [showModal, setShowModal] = useState(false);

  const fileInputRef = useRef(null);
  const backgroundInputRef = useRef(null);

  const handleProfileFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setProfileImage(imageUrl);
    }
  };

  const handleBackgroundFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setBackgroundImage(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="relative w-[calc(100%+60px)] -mx-[30px] -mt-[30px] mb-[40px]">
      {/* Background */}
      <div
        className=" bg-gray-200 relative h-48 w-full mt-2"
        style={
          backgroundImage
            ? {
              backgroundImage: `url(${backgroundImage})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }
            : {}
        }
      >
        <button
          className="absolute top-2 right-4 bg-white p-2 rounded-full shadow-md hover:bg-gray-100"
          onClick={() => backgroundInputRef.current.click()}
        >
          <FiUpload size={18} />
        </button>
        <input
          type="file"
          accept="image/*"
          ref={backgroundInputRef}
          onChange={handleBackgroundFileChange}
          className="hidden"
        />
      </div>

      {/* Profile Section */}
      <div className="relative pb-6 flex">
        <div className="absolute -top-[70px] left-[58px]">
          <div
            className="w-32 h-32 rounded-full bg-gray-200 border-4 border-white overflow-hidden cursor-pointer"
            onClick={() => profileImage && setShowModal(true)}
          >
            {profileImage ? (
              <img
                src={profileImage}
                alt="Profile"
                className="w-full h-full object-cover rounded-full"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-gray-400">
                <FiCamera size={20} />
              </div>
            )}

            <div
              className="absolute bottom-4 right-5 bg-white rounded-full p-1 shadow-md hover:bg-gray-100 transition-colors"
              onClick={(e) => {
                e.stopPropagation();
                fileInputRef.current.click();
              }}
            >
              <FiUpload size={16} />
              <input
                type="file"
                accept="image/*"
                ref={fileInputRef}
                onChange={handleProfileFileChange}
                className="hidden"
              />
            </div>
          </div>
        </div>

        <div className="mt-3 ml-[221px]">
          <h2 className="text-2xl font-semibold text-gray-900">{name}</h2>
        </div>
      </div>

      {/* Modal for full-size profile */}
      {showModal && profileImage && (
        <div
          className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50"
          onClick={() => setShowModal(false)}
        >
          <div
            className="w-[300px] h-[300px] rounded-full overflow-hidden shadow-2xl border-4 border-white"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={profileImage}
              alt="Enlarged Profile"
              className="w-full h-full object-cover rounded-full"
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default ProfileBanner;
