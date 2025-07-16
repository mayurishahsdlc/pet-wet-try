import React, { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import { apiPUT, apiGET } from '../utils/apiHelper';
import { useSelector } from 'react-redux';

const WEEK_DAYS = [
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
  'Sunday',
];

const ClinicAdminWeeklyOffSelector = ({ hospitalId }) => {

  const { user } = useSelector((state) => state.auth)
  const [adminProfile, setAdminProfile] = useState(null);

  console.log(adminProfile?.hospitalDetails?.weeklyOffs);


  const weeklyOffs = adminProfile?.hospitalDetails?.weeklyOffs || [];

  const [selectedWeekoffs, setSelectedWeekoffs] = useState(weeklyOffs.length > 0 ? weeklyOffs : []);

  const handleToggleDay = (day) => {
    if (selectedWeekoffs.includes(day)) {
      setSelectedWeekoffs(selectedWeekoffs.filter((d) => d !== day));
    } else {
      setSelectedWeekoffs([...selectedWeekoffs, day]);
    }
  };

  const updateHospitalWeekoffs = async () => {
    try {
      const response = await apiPUT(
        `/hospital/update-hospital-weekoffs/${hospitalId}`,
        { weeklyOffs: selectedWeekoffs }
      );

      if (response.status === 200) {
        toast.success('Weekly offs updated successfully');
      } else {
        toast.error(response?.data?.data || 'Failed to update weekoffs');
      }
    } catch (error) {
      console.error('Error:', error);
      toast.error('Error while updating weekoffs!');
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await apiGET(`/admin/profile/${user?._id}`);
        if (response?.status === 200 && response?.data?.data) {
          const profile = response.data.data;
          setAdminProfile(profile);

          if (profile.hospitalDetails?.weeklyOffs?.length) {
            setSelectedWeekoffs(profile.hospitalDetails.weeklyOffs);
          }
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


  // Check if button should be disabled
  const isButtonDisabled = selectedWeekoffs.length === 0;

  return (
    <div className="p-6 bg-white border rounded-xl shadow-sm mb-8">
      <h3 className="text-xl font-semibold mb-4">Select Weekly Offs</h3>

      <div className="flex flex-wrap gap-2">
        {WEEK_DAYS.map((day) => {
          const isSelected = selectedWeekoffs.includes(day);
          return (
            <button
              key={day}
              onClick={() => handleToggleDay(day)}
              className={`px-4 py-1 text-sm border rounded-full transition-colors duration-150 ${isSelected
                ? 'bg-[#30d5c8] text-white'
                : 'border-[#30d5c8] text-[#30d5c8] bg-white'
                }`}
            >
              {day}
            </button>
          );
        })}
      </div>

      <div className="flex justify-end mt-4">
        <button
          onClick={updateHospitalWeekoffs}
          disabled={isButtonDisabled}
          className={`px-6 py-2 rounded-lg transition-colors duration-150 ${isButtonDisabled
            ? 'bg-gray-400 text-white cursor-not-allowed'
            : 'bg-secondary text-white hover:bg-secondary-dark'
            }`}
        >
          Save Weekly Offs
        </button>
      </div>
    </div>
  );
};

export default ClinicAdminWeeklyOffSelector;