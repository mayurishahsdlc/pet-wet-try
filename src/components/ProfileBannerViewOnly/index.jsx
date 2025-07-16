const ProfileBannerViewOnly = ({ clinicDetails }) => {
  const hospitalName = clinicDetails?.hospitalName;
  const profileImage = clinicDetails?.profileImage;
  const backgroundImage = clinicDetails?.coverImage;

  return (
    <div className="relative w-[calc(100%+60px)]  sm:-mx-[30px]  sm:-mt-[30px] mb-10 sm:mb-[40px]">
      {/* Background */}
      <div
        className="bg-gray-200 relative h-40 sm:h-48 w-full"
        style={
          backgroundImage
            ? {
                backgroundImage: `url(${backgroundImage})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }
            : {}
        }
      ></div>

      {/* Profile Section */}
      <div className="relative flex flex-col sm:flex-row sm:items-end pb-6 px-4 sm:px-0">
        {/* Profile Image */}
        <div className="absolute -top-16 sm:-top-[70px] left-4 sm:left-[58px]">
          <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-full bg-gray-200 border-4 border-white overflow-hidden flex items-center justify-center">
            <img
              src={profileImage}
              alt=""
              className="w-full h-full object-cover rounded-full"
            />
          </div>
        </div>

        {/* Hospital Name */}
        <div className="mt-20 sm:mt-3 sm:ml-[221px] ml-4">
          <h2 className="text-xl sm:text-2xl font-semibold text-gray-900">
            {hospitalName}
          </h2>
        </div>
      </div>
    </div>
  );
};

export default ProfileBannerViewOnly;
