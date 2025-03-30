import React from 'react';
import Separator from '../Seperator/index.jsx';

const ProfileSection = ({ title, subtitle, children }) => {
  return (
    <>
      <div className="mb-3 flex justify-between items-center">
        <div>
          <h2 className="text-lg font-medium">{title}</h2>
          {subtitle && (
            <p className="text-[#838383] text-sm mt-1 font-normal">
              {subtitle}
            </p>
          )}
        </div>
        <div>{children}</div>
      </div>
      <Separator />
    </>
  );
};

const UpdateProfile = () => {
  return (
    <ProfileSection
      title="Clinic Profile"
      subtitle="Update your clinic photo and profile"
    >
      <button className="mr-4 px-5 py-2 bg-white  rounded-xl border-bordergray text-texttertiary text-xs font-medium border">
        Cancel
      </button>
      <button className="px-5 py-2 bg-secondary  rounded-xl text-white text-xs font-medium">
        Save Changes
      </button>
    </ProfileSection>
  );
};

export default UpdateProfile;
