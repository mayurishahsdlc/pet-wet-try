import React from "react";

const ToggleButtons = ({ setTimeframe, timeframe }) => {
  return (
    <div className="flex">
      {["Today", "Week", "Month"].map((item) => (
        <button
          key={item}
          className={`px-3 py-1 text-xs ${timeframe === item.toLowerCase() ? "font-medium" : "text-textColor2"}`}
          onClick={() => setTimeframe(item.toLowerCase())}
        >
          {item}
        </button>
      ))}
    </div>
  );
};

export default ToggleButtons;
