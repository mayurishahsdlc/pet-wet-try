const ProfileBannerViewOnly = ({ clinicDetails }) => {

  const hospitalName = clinicDetails?.hospitalName
  const profileImage = clinicDetails?.profileImage
  const backgroundImage = clinicDetails?.coverImage

  return (
    <div className="relative w-[calc(100%+60px)] -mx-[30px] -mt-[30px] mb-[40px]">
      {/* Background */}
      <div
        className="bg-gray-200 relative h-48 w-full"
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
      </div>

      {/* Profile Section */}
      <div className="relative pb-6 flex">
        <div className="absolute -top-[70px] left-[58px]">
          <div className="w-32 h-32 rounded-full bg-gray-200 border-4 border-white overflow-hidden relative flex items-center justify-center">
            <img
              src={profileImage}
              alt=""
              className="w-full h-full object-cover rounded-full"
            />
          </div>
        </div>
        <div className="mt-3 ml-[221px]">
          <h2 className="text-2xl font-semibold text-gray-900">
            {hospitalName}
          </h2>
        </div>
      </div>
    </div>
  );
};

export default ProfileBannerViewOnly;
