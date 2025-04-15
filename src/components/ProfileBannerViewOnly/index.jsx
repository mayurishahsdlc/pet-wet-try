const ProfileBanner = ({ hospitalName, setHospitalName }) => {
  const handleChange = (e) => {
    setHospitalName(e.target.value);
  };

  return (
    <div className="relative w-[calc(100%+60px)] -mx-[30px] -mt-[30px] mb-[40px]">
      {/* Banner */}
      <div className="h-26 bg-bgPrimary"></div>

      {/* Profile Section */}
      <div className="relative pb-6 flex">
        <div className="absolute -top-[70px] left-[58px]">
          <div className="w-[137px] h-[137px] bg-bg1 rounded-full shadow-lg"></div>
        </div>
        <div className="mt-3 ml-[221px]">
          <input
            type="text"
            className='text-xl w-100 font-semibold text-gray-900 border-2 rounded-xl p-2 outline-none hover:border-secondary2'
            value={hospitalName}
            onChange={handleChange}
            placeholder="Enter hospital Name"
          />
        </div>
      </div>
    </div>
  );
};

export default ProfileBanner;
