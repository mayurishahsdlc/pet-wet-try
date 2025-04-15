import React, { useState } from 'react';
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

const UpdateProfileViewOnly = ({updateHospitalDetails}) => {
  const [edit, setEdit] = useState(false);

  return (
    <ProfileSection
      title="Clinic Profile"
      // subtitle="Update your clinic photo and profile"
    >
      {/* {!edit ? (
        <button
          onClick={() => setEdit(true)}
          className="px-5 py-2 bg-secondary rounded-xl text-white text-xs font-medium"
        >
          Edit
        </button>
      ) : (
        <div className="flex gap-2">
          <button
            onClick={() => setEdit(false)}
            className="px-5 py-2 bg-white rounded-xl border border-bordergray text-texttertiary text-xs font-medium"
          >
            Cancel
          </button>
          <button
            onClick={() => {
              updateHospitalDetails()
              setEdit(false);
            }}
            className="px-5 py-2 bg-secondary rounded-xl text-white text-xs font-medium"
          >
            Save Changes
          </button>
        </div>
      )} */}
    </ProfileSection>
  );
};

export default UpdateProfileViewOnly;
