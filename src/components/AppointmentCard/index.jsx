import { useEffect, useState } from "react";
import marginUpIcon from "../../images/icon/margin.svg";
import marginDownIcon from "../../images/icon/margindown.svg";
import pawAppointment from '../../images/icon/pawappoint.svg';
import optionsVertical from "../../images/icon/options_vertical.svg";
import { apiGET } from "../../utils/apiHelper";
import { useSelector } from "react-redux";

const AppointmentCard = () => {
  const { user } = useSelector((state) => state.auth);
  const [totalAppointments, setTotalAppointments] = useState(0);
  const [difference, setDifference] = useState(0);
  const [percentageChange, setPercentageChange] = useState("0%");
  const [summaryText, setSummaryText] = useState("Same as Yesterday");
  console.log(user);

  useEffect(() => {
    getAppointmentData();
  }, []);

  const getAppointmentData = async () => {
    try {
      const hospitalId = user?.hospitalDetails?._id;

      const response = await apiGET(`/doctor-appointment/get-total-appointments/${hospitalId}`);
      if (response.status === 200) {
        const data = response.data?.data || {};
        setTotalAppointments(data.totalAppointments || 0);
        setDifference(data.difference || 0);
        setPercentageChange(data.percentageChange || "0%");
        setSummaryText(data.summaryText || "Same as Yesterday");
      }
    } catch (error) {
      console.error("Error fetching total appointments:", error);
    }
  };

  return (
    <div className="bg-white p-3 rounded-[12px] border">
      <h3 className="text-sm font-semibold leading-[15px] text-[#4C4D51] mb-[17px] font-poppins">
        <div className="flex justify-between items-center">
          <div className="flex gap-2">
            <img src={pawAppointment} alt="appointment icon" />
            <span>Total Appointments</span>
          </div>
          {/* <img src={optionsVertical} alt="" className="cursor-pointer" /> */}
        </div>
      </h3>
      <div className="flex flex-col">
        <div className="flex justify-between items-center">
          <p className="text-2xl font-medium mt-2 mb-2">{totalAppointments}</p>
          <div className={`${difference >= 0 ? "bg-[#30D5C899]" : "bg-[#EF444433]"} text-black text-xs pl-[8px] pr-3 py-1 rounded-md flex gap-2 font-semibold`}>
            <img
              src={difference >= 0 ? marginUpIcon : marginDownIcon}
              alt="margin icon"
              className="w-4 text-opacity-65"
            />
            {percentageChange}
          </div>
        </div>
        <p className="text-[#969799] text-xs">{summaryText}</p>
      </div>
    </div>
  );
};

export default AppointmentCard;
