import activeBirthdayIcon from "../../images/icon/activebirthday.svg";
import { MdOutlineDateRange } from "react-icons/md";
import { IoPerson } from "react-icons/io5";
import { useEffect, useState } from "react";
import { apiGET } from "../../utils/apiHelper";
import dayjs from "dayjs";
import Tooltip from "@mui/material/Tooltip";

const EmpBirth = () => {
  const [employeeBirthdays, setEmployeeBirthdays] = useState([]);

  const getClinicDetailsById = async () => {
    try {
      const response = await apiGET(`/vet/get-upcoming-birthdays`);
      if (response.status === 200) {
        setEmployeeBirthdays(response.data.data || []);
      } else {
        console.log("Something went wrong");
      }
    } catch (error) {
      console.error(error);
    }
  };

  const isToday = (dateString) => {
    const today = dayjs();
    const date = dayjs(dateString);
    return today.date() === date.date() && today.month() === date.month();
  };

  useEffect(() => {
    getClinicDetailsById();
  }, []);

  return (
    <div className="bg-white p-3 rounded-[12px] border">
      <h3 className="text-sm font-semibold leading-[15px] flex items-center gap-1 text-[#4C4D51] mb-2 font-poppins">
        <span>
          <IoPerson size={20} />
        </span>
        Employee's Birthday
      </h3>

      <ul className="mt-1 text-[#969799] space-y-1 flex flex-col gap-1">
        {employeeBirthdays?.length > 0 ? (
          employeeBirthdays.map((emp, index) => {
            const isBdayToday = isToday(emp.birthDate);
            const displayDate = dayjs(emp.birthDate).format("D MMM YYYY");
            const fullName = `${emp.surName || ""} ${emp.firstName || ""}`.trim();
            const showName =
              fullName.length > 12 ? `${fullName.slice(0, 12)}...` : fullName;

            return (
              <li
                key={index}
                className="flex items-center gap-2 text-[12px] font-medium"
              >
                {isBdayToday ?
                  <img
                    src={activeBirthdayIcon}
                    alt="birthday icon"
                  />
                  :
                  <MdOutlineDateRange size={20} />
                }
                <Tooltip title={fullName} arrow>
                  <span className="cursor-default">
                    {displayDate}: {showName}
                  </span>
                </Tooltip>
              </li>
            );
          })
        ) : (
          <li className="text-[12px] text-gray-400">No upcoming birthdays</li>
        )}
      </ul>
    </div>
  );
};

export default EmpBirth;