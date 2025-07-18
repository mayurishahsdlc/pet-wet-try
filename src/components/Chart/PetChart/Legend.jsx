import React from "react";
import Tooltip from "@mui/material/Tooltip";

const LegendComponent = () => {
  const exoticSpeciesList = ["Reptiles", "Amphibians", "Spiders", "Fishes"];
  const rodentSpeciesList = ["Hamsters", "Guinea Pigs", "Rats", "Mice", "Gerbils"];

  return (
    <div className="flex items-center space-x-2 sm:space-x-4 mb-4">
      <div className="flex items-center">
        <span className="w-4 h-4 bg-[#172554] rounded-full inline-block sm:mr-2"></span>
        <span className="sm:text-sm text-xs">Dog</span>
      </div>

      <div className="flex items-center">
        <span className="w-4 h-4 bg-[#06B6D4] rounded-full inline-block sm:mr-2"></span>
        <span className="sm:text-sm text-xs">Cat</span>
      </div>

      <Tooltip
        title={
          <div className="sm:text-sm text-xs">
            {rodentSpeciesList.map((species, idx) => (
              <div key={idx}>{species}</div>
            ))}
          </div>
        }
        arrow
        placement="bottom"
      >
        <div className="flex items-center cursor-help">
          <span className="w-4 h-4 bg-[#10B981] rounded-full inline-block sm:mr-2"></span>
          <span className="text-sm">Rodents</span>
        </div>
      </Tooltip>

      <Tooltip
        title={
          <div className="text-sm">
            {exoticSpeciesList.map((species, idx) => (
              <div key={idx}>{species}</div>
            ))}
          </div>
        }
        arrow
        placement="bottom"
      >
        <div className="flex items-center cursor-help">
          <span className="w-4 h-4 bg-[#F59E0B] rounded-full inline-block mr-2"></span>
          <span className="text-sm">Exotic Species</span>
        </div>
      </Tooltip>
    </div>
  );
};

export default LegendComponent;


// import React from "react";
// import Tooltip from "@mui/material/Tooltip";

// const LegendComponent = () => {
//   const exoticSpeciesList = ["Reptiles", "Amphibians", "Spiders", "Fishes"];

//   return (
//     <div className="flex items-center space-x-4 mb-4">
//       <div className="flex items-center">
//         <span className="w-4 h-4 bg-[#172554] rounded-full inline-block mr-2"></span>
//         <span className="text-sm">Dog</span>
//       </div>
//       <div className="flex items-center">
//         <span className="w-4 h-4 bg-[#06B6D4] rounded-full inline-block mr-2"></span>
//         <span className="text-sm">Cat</span>
//       </div>
//       <div className="flex items-center">
//         <span className="w-4 h-4 bg-[#10B981] rounded-full inline-block mr-2"></span>
//         <span className="text-sm">Rodents</span>
//       </div>
//       <Tooltip
//         title={
//           <div className="text-sm">
//             {exoticSpeciesList.map((species, idx) => (
//               <div key={idx}>{species}</div>
//             ))}
//           </div>
//         }
//         arrow
//         placement="top"
//       >
//         <div className="flex items-center cursor-help">
//           <span className="w-4 h-4 bg-[#F59E0B] rounded-full inline-block mr-2"></span>
//           <span className="text-sm">Exotic Species</span>
//         </div>
//       </Tooltip>
//     </div>
//   );
// };

// export default LegendComponent;


// // import React from "react";

// // const LegendComponent = () => {
// //   return (
// //     <div className="flex items-center space-x-4 mb-4">
// //       <div className="flex items-center">
// //         <span className="w-4 h-4 bg-[#172554] rounded-full inline-block mr-2"></span>
// //         <span className="text-sm">Dog</span>
// //       </div>
// //       <div className="flex items-center">
// //         <span className="w-4 h-4 bg-[#06B6D4] rounded-full inline-block mr-2"></span>
// //         <span className="text-sm">Cat</span>
// //       </div>
// //       <div className="flex items-center">
// //         <span className="w-4 h-4 bg-[#10B981] rounded-full inline-block mr-2"></span>
// //         <span className="text-sm">Rodents</span>
// //       </div>
// //       <div className="flex items-center">
// //         <span className="w-4 h-4 bg-[#F59E0B] rounded-full inline-block mr-2"></span>
// //         <span className="text-sm">Exotic Species</span>
// //       </div>
// //     </div>
// //   );
// // };

// // export default LegendComponent;
