import React, { useState } from "react";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, } from "recharts";
import CustomTooltip from "./Tooltip.jsx";
import LegendComponent from "./Legend.jsx";
import ToggleButtons from "./ToggleButtons.jsx";

const dataSets = {
  week: [
    { name: "Sun", dog: 800, cat: 500, rodent: 300, exotic: 200 },
    { name: "Mon", dog: 850, cat: 550, rodent: 320, exotic: 220 },
    { name: "Tue", dog: 900, cat: 600, rodent: 310, exotic: 210 },
    { name: "Wed", dog: 1600, cat: 700, rodent: 350, exotic: 250 },
    { name: "Thu", dog: 1300, cat: 750, rodent: 340, exotic: 240 },
    { name: "Fri", dog: 1200, cat: 650, rodent: 330, exotic: 230 },
    { name: "Sat", dog: 1400, cat: 500, rodent: 300, exotic: 200 },
    { name: "Sun", dog: 800, cat: 500, rodent: 310, exotic: 210 },
  ],
  month: Array.from({ length: 30 }, (_, i) => ({
    name: `Day ${i + 1}`,
    dog: Math.floor(Math.random() * 2000),
    cat: Math.floor(Math.random() * 1000),
    rodent: Math.floor(Math.random() * 500),
    exotic: Math.floor(Math.random() * 300),
  })),
  year: Array.from({ length: 12 }, (_, i) => ({
    name: new Date(0, i).toLocaleString("default", { month: "short" }),
    dog: Math.floor(Math.random() * 2000),
    cat: Math.floor(Math.random() * 1000),
    rodent: Math.floor(Math.random() * 500),
    exotic: Math.floor(Math.random() * 300),
  })),
};

const PetChart = () => {
  const [timeframe, setTimeframe] = useState("week");

  return (
    <div className="p-5 border rounded-lg bg-white w-full">
      <div className="flex items-center justify-between mb-6">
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
