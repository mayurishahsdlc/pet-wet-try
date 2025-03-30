import marginDownIcon from "../../images/icon/margindown.svg";
import pawAppointment from '../../images/icon/pawappoint.svg';
import optionsVertical from "../../images/icon/options_vertical.svg";

const AppointmentCard = () => {
  return (
    <>
      <div className="bg-white p-3 rounded-[12px] border">
        <h3 className="text-sm font-semibold leading-[15px] text-[#4C4D51] mb-[17px] font-poppins">
          <div className="flex justify-between items-center">
            <div className="flex gap-2">
              <img src={pawAppointment} alt="pet appointment icon" />
              <span> Total Appointments</span>
            </div>
            <div>
              <img src={optionsVertical} alt="" className="cursor-pointer" />
            </div>
          </div>
        </h3>
        <div className="flex flex-col">
          <div className="flex justify-between items-center">
            <p className="text-2xl mt-2 font-medium mb-2">128</p>
            <div className="bg-[#EF444433] text-black text-xs pl-[8px] pr-3 py-1 rounded-[5px] flex gap-2 font-semibold">
              <img src={marginDownIcon} alt="margin down icon" />+2.14%
            </div>
          </div>
          <p className="text-[#969799] text-xs">56 More than Yesterday</p>
        </div>
      </div>
    </>
  );
};

export default AppointmentCard;
