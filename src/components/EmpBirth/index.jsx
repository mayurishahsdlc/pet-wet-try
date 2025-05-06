import multiUsericon from "../../images/icon/multiuser.svg";
import activeBirthdayIcon from "../../images/icon/activebirthday.svg";
import upcomingBirthdayIcon from "../../images/icon/upcominguserbirthdayicon.svg";

const EmpBirth = () => {
  return (
    <>
      <div className="bg-white p-3 rounded-[12px] border">
        <h3 className="text-sm font-semibold leading-[15px] flex items-center gap-1 text-[#4C4D51] mb-[17px] font-poppins">
          <span>
            <img src={multiUsericon} alt="multi user icons" />
          </span> Employee's Birthday
        </h3>
        <ul className="mt-1 text-[#969799] space-y-1 flex flex-col gap-1">
          <li className="flex items-center gap-2 text-secondary2 text-[12px] font-medium">
            <img src={activeBirthdayIcon} alt="active user birthday icon" /> <span>12th Mar 2025: Mrs. Jenny</span>
          </li>
          <li className="flex items-center gap-2 text-[12px] font-medium"><img src={upcomingBirthdayIcon} alt="active user birthday icon" /> <span>16th Mar 2025: Mr. John</span></li>
          <li className="flex items-center gap-2 text-[12px] font-medium"><img src={upcomingBirthdayIcon} alt="active user birthday icon" /> <span>18th Mar 2025: Mr. Smith</span></li>
        </ul>
      </div>
    </>
  )
}

export default EmpBirth;