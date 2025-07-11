import React, { useEffect, useState } from "react";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, } from "recharts";
import CustomTooltip from "./Tooltip.jsx";
import LegendComponent from "./Legend.jsx";
import ToggleButtons from "./ToggleButtons.jsx";
import { useSelector } from "react-redux";
import { apiGET } from "../../../utils/apiHelper.js";
// /pet-details



// const dataSets = {
//   week: [
//     { name: "Sun", dog: 800, cat: 500 },
//     { name: "Mon", dog: 850, cat: 550 },
//     { name: "Tue", dog: 900, cat: 600 },
//     { name: "Wed", dog: 1600, cat: 700 },
//     { name: "Thu", dog: 1300, cat: 750 },
//     { name: "Fri", dog: 1200, cat: 650 },
//     { name: "Sat", dog: 1400, cat: 500 },
//     { name: "Sun", dog: 800, cat: 500 },
//   ],
//   month: Array.from({ length: 30 }, (_, i) => ({
//     name: `Day ${i + 1}`,
//     dog: Math.floor(Math.random() * 2000),
//     cat: Math.floor(Math.random() * 1000),
//   })),
//   year: Array.from({ length: 12 }, (_, i) => ({
//     name: new Date(0, i).toLocaleString("default", { month: "short" }),
//     dog: Math.floor(Math.random() * 2000),
//     cat: Math.floor(Math.random() * 1000),
//   })),
// };

const PetChart = () => {
  const { user } = useSelector((state) => state.auth);

  const [timeframe, setTimeframe] = useState("week");
  const [dataSets, setDataSets] = useState([]);

  const getChartData = async () => {
    try {
      const hospitalId = user?.hospitalDetails?._id;
      const response = await apiGET(`/pet-details/get-chart-data/${hospitalId}`);

      if (response.status === 200) {
        const dataset = response.data?.data;
        setDataSets(dataset)
      }
    } catch (error) {
      console.error("Error fetching total pets:", error);
    }
  };

  useEffect(() => {
    getChartData()
  }, []);

  return (
    <div className="p-3 sm:p-5 border rounded-lg bg-white w-full">
  <div className="flex flex-col sm:flex-row items-start sm:items-center sm:justify-between mb-4 sm:mb-6 space-y-3 sm:space-y-0">
    <LegendComponent />
    <ToggleButtons setTimeframe={setTimeframe} timeframe={timeframe} />
  </div>
  <ResponsiveContainer width="100%" height={250}>
    <LineChart data={dataSets[timeframe]}>
      <CartesianGrid strokeDasharray="3 3" />
      <XAxis dataKey="name" />
      <YAxis />
      <Tooltip content={<CustomTooltip />} />
      <Line type="monotone" dataKey="dog" stroke="#172554" strokeWidth={3} dot={false} />
      <Line type="monotone" dataKey="cat" stroke="#06B6D4" strokeWidth={3} dot={false} />
      <Line type="monotone" dataKey="rodent" stroke="#10B981" strokeWidth={3} dot={false} />
      <Line type="monotone" dataKey="exotic" stroke="#F59E0B" strokeWidth={3} dot={false} />
    </LineChart>
  </ResponsiveContainer>
</div>
  );
};

export default PetChart;
