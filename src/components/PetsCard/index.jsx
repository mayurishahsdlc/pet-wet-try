import { useEffect, useState } from "react";
import marginIcon from "../../images/icon/margin.svg";
import pawAppointment from "../../images/icon/pawappoint.svg";
import optionsVertical from "../../images/icon/options_vertical.svg";
import { apiGET } from "../../utils/apiHelper";
import { useSelector } from "react-redux";

const PetsCard = () => {

  const { user } = useSelector((state) => state.auth);
  
  const [totalPets, setTotalPets] = useState(0);
  const [totalDifference, setTotalDifference] = useState(0);
  const [summaryText, setSummaryText] = useState("Same as Yesterday");
  const [totalPercentageChange, setTotalPercentageChange] = useState("0%");

  useEffect(() => {
    getPetConnectionRequests()
  }, []);


  const getPetConnectionRequests = async () => {
    try {
      const hospitalId = user?.hospitalDetails?._id;
      const response = await apiGET(`/pet-details/get-total-pets/${hospitalId}`);
      console.log("API response:", response);

      if (response.status === 200) {
        const total = response.data?.data?.totalPets || 0;
        const difference = response.data?.data?.difference || 0;
        const percentageChange = response.data?.data?.percentageChange || "0%";
        const summaryText = response.data?.data?.summaryText || "Same as Yesterday";
        setTotalPets(total);
        setTotalDifference(difference);
        setSummaryText(summaryText);
        setTotalPercentageChange(percentageChange);
      }
    } catch (error) {
      console.error("Error fetching total pets:", error);
    }
  };



  return (
    <div className="bg-white p-3 rounded-[12px] border">
      <h3 className="text-sm font-semibold leading-[15px] text-[#4C4D51] mb-[17px] font-poppins">
        <div className="flex justify-between items-center">
          <div className="flex gap-2">
            <img src={pawAppointment} alt="pet appointment icon" />
            <span>Total Pets</span>
          </div>
          {/* <img src={optionsVertical} alt="" className="cursor-pointer" /> */}
        </div>
      </h3>
      <div className="flex flex-col">
        <div className="flex justify-between items-center">
          <p className="text-2xl font-medium mt-2 mb-2">{totalPets}</p>
          <div className={`${totalDifference >= 0 ? "bg-[#30D5C899]" : "bg-[#EF444433]"} text-black text-xs pl-[8px] pr-3 py-1 rounded-md flex gap-2 font-semibold`}>
            <img src={marginIcon} alt="margin icon" className="w-4 text-opacity-65" /> {totalPercentageChange}
          </div>
        </div>
        <p className="text-[#969799] text-xs">{summaryText}</p>
      </div>
    </div>
  );
};

export default PetsCard;
