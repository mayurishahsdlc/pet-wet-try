import React from 'react';
import Separator from '../Seperator/index.jsx';

const ProfileSection = ({ title, subtitle, children }) => {
  console.log(children);
  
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

const UpdateProfile = ({ updateHospitalDetails, editMode, setEditMode }) => {
  return (
    <ProfileSection
      title="Clinic Profile"
      subtitle="Update your clinic photo and profile"
    >
      {editMode ? (
        <div className="flex gap-2">
          <button
            onClick={() => setEditMode(false)} 
            className="px-5 py-2 bg-white rounded-xl border border-bordergray text-texttertiary text-xs font-medium"
          >
            Cancel
          </button>
          <button
            onClick={() => {
              updateHospitalDetails(); 
              setEditMode(false); 
            }}
            className="px-5 py-2 bg-secondary rounded-xl text-white text-xs font-medium"
          >
            Save Changes
          </button>
        </div>
      ) : null}
    </ProfileSection>
  );
};

export default UpdateProfile;
