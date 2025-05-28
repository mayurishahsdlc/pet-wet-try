import React from "react";

const speciesColors = {
  dog: "#172554",
  cat: "#06B6D4",
  rodent: "#10B981",
  exotic: "#F59E0B",
};

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white border border-gray-300 rounded-md shadow-md p-3">
        <p className="text-xs font-semibold mb-2 text-gray-700">{label}</p>
        {payload.map((entry, index) => (
          <div
            key={index}
            className="flex justify-between items-center mb-1 text-sm"
          >
            <span className="font-medium mr-2" style={{ color: speciesColors[entry.dataKey] }}>
              {entry.dataKey.charAt(0).toUpperCase() + entry.dataKey.slice(1)}:
            </span>
            <span className="text-gray-900">{entry.value}</span>
          </div>
        ))}
      </div>
    );
  }

  return null;
};

export default CustomTooltip;
