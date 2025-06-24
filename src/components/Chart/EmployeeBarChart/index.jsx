import React, { useEffect, useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  ResponsiveContainer,
  CartesianGrid,
  LabelList,
  Tooltip,
} from "recharts";
import ToggleButtons from "./ToggleButtons.jsx";
import { useSelector } from "react-redux";
import { apiGET } from "../../../utils/apiHelper.js";

// dummy data
// const dataSets = {
//   today: [
//     { name: "Jai Jagtap", shortname: "JJ", appointments: 5 },
//     { name: "Smith Rane", shortname: "SR", appointments: 3 },
//     { name: "Peter Mane", shortname: "PM", appointments: 2 },
//     { name: "Finn Sondge", shortname: "FS", appointments: 4 },
//     { name: "Jenny Sable", shortname: "JS", appointments: 2 },
//   ],
//   week: [
//     { name: "Jai Jagtap", shortname: "JJ", appointments: 15 },
//     { name: "Smith Rane", shortname: "SR", appointments: 9 },
//     { name: "Peter Mane", shortname: "PM", appointments: 5 },
//     { name: "Finn Sondge", shortname: "FS", appointments: 10 },
//     { name: "Jenny Sable", shortname: "JS", appointments: 6 },
//   ],
//   month: [
//     { name: "Jai Jagtap", shortname: "JJ", appointments: 50 },
//     { name: "Smith Rane", shortname: "SR", appointments: 30 },
//     { name: "Peter Mane", shortname: "PM", appointments: 20 },
//     { name: "Finn Sondge", shortname: "FS", appointments: 40 },
//     { name: "Jenny Sable", shortname: "JS", appointments: 25 },
//   ],
// };

// Custom tooltip to show full name
const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length > 0) {
    const { name, appointments } = payload[0].payload;
    return (
      <div className="bg-white border border-gray-300 shadow-md p-2 rounded text-sm text-gray-800">
        <strong>{name}</strong><br />
        Appointments: {appointments}
      </div>
    );
  }

  return null;
};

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
            dataKey="shortname"
            stroke="#E4E4E4"
            tick={{ fill: "#1f2937", fontSize: 12 }}
          />
          <Tooltip content={<CustomTooltip />} />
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
