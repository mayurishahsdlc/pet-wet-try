import { useRef, useState } from "react";
import { FiUpload, FiCamera } from "react-icons/fi";
import { uploadAssetToAWSWeb } from "../../utils/uploadAssetToAWSWeb";

const ProfileBanner = ({
  hospitalName,
  name,
  editMode,
  profileImage,
  setProfileImage,
  backgroundImage,
  setBackgroundImage
}) => {
  const [loading, setLoading] = useState(false);
  const fileInputRef = useRef(null);
  const backgroundInputRef = useRef(null);

  const handleUpload = async (file, type) => {
    setLoading(true);
    try {
      const url = await uploadAssetToAWSWeb(file, type);
      if (type === "photo") setProfileImage(url);
      else if (type === "background") setBackgroundImage(url);
    } catch (err) {
      console.error("Upload error:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleFileChange = (e, type) => {
    const file = e.target.files[0];
    if (file) handleUpload(file, type);
  };

  return (
    <div className="relative w-[calc(100%+60px)] -mx-[30px] sm:-mx-[30px] -mt-[30px] sm:-mt-[30px] mb-10 sm:mb-[40px]">
      {/* Background */}
      <div
        className="bg-gray-200 relative h-32 sm:h-48 w-full"
        style={
          backgroundImage
            ? {
                backgroundImage: `url(${backgroundImage})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }
            : {}
        }
      >
        {editMode && (
          <button
            className="absolute bottom-2 sm:bottom-3 right-2 sm:right-4 bg-white p-2 rounded-full shadow-md hover:bg-gray-100"
            onClick={() => backgroundInputRef.current.click()}
          >
            <FiUpload size={18} />
          </button>
        )}
        <input
          type="file"
          accept="image/*"
          ref={backgroundInputRef}
          onChange={(e) => handleFileChange(e, "background")}
          className="hidden"
        />
      </div>

      {/* Profile Section */}
      <div className="relative pb-4 sm:pb-6 px-4 sm:px-0 flex flex-col sm:flex-row sm:items-end gap-4">
        {/* Profile Image */}
        <div className="absolute -top-12 sm:-top-[70px] left-4 sm:left-[58px]">
          <div className="w-20 h-20 sm:w-32 sm:h-32 rounded-full bg-gray-200 border-4 border-white overflow-hidden relative flex items-center justify-center">
            {loading ? (
              <div className="text-gray-400 text-sm">Uploading...</div>
            ) : profileImage ? (
              <img
                src={profileImage}
                alt="Profile"
                className="w-full h-full object-cover rounded-full"
              />
            ) : (
              <FiCamera size={20} className="text-gray-400" />
            )}

            {editMode && (
              <button
                className="absolute bottom-2 right-2 sm:bottom-5 sm:right-5 bg-white rounded-full p-1 shadow-md hover:bg-gray-100 transition-colors"
                onClick={(e) => {
                  e.stopPropagation();
                  fileInputRef.current.click();
                }}
              >
                <FiUpload size={16} />
              </button>
            )}

            <input
              type="file"
              accept="image/*"
              ref={fileInputRef}
              onChange={(e) => handleFileChange(e, "photo")}
              className="hidden"
            />
          </div>
        </div>

        {/* Name / Hospital Name */}
        <div className="mt-12 sm:mt-3 ml-4 sm:ml-[221px] pr-4 sm:pr-0">
          <h2 className="text-xl sm:text-2xl font-semibold text-gray-900 break-words">
            {name || hospitalName}
          </h2>
        </div>
      </div>
    </div>
  );
};

export default ProfileBanner;
