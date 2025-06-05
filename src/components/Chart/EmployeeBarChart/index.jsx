import React, { useEffect, useState } from "react";
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, CartesianGrid, LabelList, Tooltip } from "recharts";
import ToggleButtons from "./ToggleButtons.jsx";
import { CiCalendar } from 'react-icons/ci';
import { useSelector } from "react-redux";
import { apiGET } from "../../../utils/apiHelper.js";

// dummy data
// const dataSets = {
//   today: [
//     { name: "Jai", appointments: 5 },
//     { name: "Smith", appointments: 3 },
//     { name: "Peter", appointments: 2 },
//     { name: "Finn", appointments: 4 },
//     { name: "Jenny", appointments: 2 },
//   ],
//   week: [
//     { name: "Jai", appointments: 15 },
//     { name: "Smith", appointments: 9 },
//     { name: "Peter", appointments: 5 },
//     { name: "Finn", appointments: 10 },
//     { name: "Jenny", appointments: 6 },
//   ],
//   month: [
//     { name: "Jai", appointments: 50 },
//     { name: "Smith", appointments: 30 },
//     { name: "Peter", appointments: 20 },
//     { name: "Finn", appointments: 40 },
//     { name: "Jenny", appointments: 25 },
//   ],
// };

const EmployeeBarChart = () => {
  const { user } = useSelector((state) => state.auth);
  const [timeframe, setTimeframe] = useState("week");
  const [dataSets, setDataSets] = useState([]);

  const getAppointmentsChart = async () => {
    try {
      const hospitalId = user?.hospitalDetails?._id;

      const response = await apiGET(`/doctor-appointment/get-appointments-chart/${hospitalId}`);

      if (response.status === 200) {
        setDataSets(response.data?.data)
      }
    } catch (error) {
      console.error("Error fetching total appointments:", error);
    }
  };

  useEffect(() => {
    getAppointmentsChart();
  }, []);

  return (
    <div className="bg-white w-full py-3 px-4">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg text-[#4C4D51] font-semibold">Employee's Appointment's</h2>
      </div>

      <div className="flex items-center justify-between mb-1">
        <ToggleButtons setTimeframe={setTimeframe} timeframe={timeframe} />
        {/* <span className="cursor-pointer">
          <CiCalendar className="text-[24px]" />
        </span> */}
      </div>
      <hr />

      <ResponsiveContainer width="100%" height={250}>
        <BarChart
          data={dataSets[timeframe]}
          margin={{ top: 20, right: 20, left: 0, bottom: 5 }}
          barGap={8}
        >
          <CartesianGrid strokeDasharray="3 3" vertical={true} />
          <XAxis
            dataKey="name"
            stroke="#E4E4E4"
            tick={{ fill: "#1f2937", fontSize: 12 }}
          />
          <Bar
            dataKey="appointments"
            fill="#E4E4E4"
            barSize={32}
            radius={[12, 12, 0, 0]}
          >
            <LabelList dataKey="appointments" position="top" fill="#1f2937" />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default EmployeeBarChart;
