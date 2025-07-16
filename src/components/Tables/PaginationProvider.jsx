// import React from 'react';

// const PaginationProvider = ({
//   currentPage,
//   totalPages,
//   onPageChange,
//   showingText,
// }) => {
//   const goToPrevious = () => {
//     if (currentPage > 1) {
//       onPageChange(currentPage - 1);
//     }
//   };

//   const goToNext = () => {
//     if (currentPage < totalPages) {
//       onPageChange(currentPage + 1);
//     }
//   };

//   return (
//     <div className="flex justify-between items-center mt-4">
//       <div className="text-gray-600 text-sm">
//         {showingText}
//       </div>

//       <div className="flex items-center space-x-2">
//         <button
//           onClick={goToPrevious}
//           disabled={currentPage === 1}
//           className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50"
//         >
//           Previous
//         </button>

//         <span className="text-sm">
//           Page <strong>{currentPage}</strong> of <strong>{totalPages}</strong>
//         </span>

//         <button
//           onClick={goToNext}
//           disabled={currentPage === totalPages}
//           className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50"
//         >
//           Next
//         </button>
//       </div>
//     </div>
//   );
// };

// export default PaginationProvider;


import React from "react";
import arrowLeft from "../../images/icon/arrow_left.svg"
import arrowRight from "../../images/icon/arrow_right.svg"

const PaginationProvider = ({ currentPage, totalPages, totalItems, itemsPerPage, onPageChange, tableName = "" }) => {
  
  console.log("PaginationProvider rendered with:", {
    currentPage,
    totalPages,
    totalItems, 
    itemsPerPage,
    tableName

  });
  
  const getPageNumbers = () => {
    const pages = [];
    if (totalPages <= 5) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }

    pages.push(1); // First page
    pages.push(2); // First page
    if (currentPage > 3) pages.push("..."); // Ellipsis before the middle pages
    if (currentPage > 2 && currentPage < totalPages - 1) pages.push(currentPage); // Current page
    if (currentPage < totalPages - 2) pages.push("..."); // Ellipsis after the middle pages
    pages.push(totalPages - 1); // Last page
    pages.push(totalPages); // Last page

    return pages;
  };

  return (
    <div className="flex justify-between items-center mt-4">
      <div>
        <span className="text-textsecondary text-sm">
          Showing {Math.min(itemsPerPage, totalItems - (currentPage - 1) * itemsPerPage)} of {totalItems} entries
        </span>
      </div>
      <div className={`flex justify-end items-center space-x-2 ${tableName === "connectionRequests" ? "right-100" : "right-6"}`}>
        {/* Previous button */}
        <button
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className="px-[0.7rem]  py-[0.6rem] bg-secondary2 rounded disabled:opacity-50"
        >
          <img src={arrowLeft} alt="arrowLeft" className="w-[0.6rem]" />
        </button>

        {/* Page Numbers */}
        {getPageNumbers().map((num, index) =>
          num === "..." ? (
            <span key={index} className="px-3 py-1 rounded bg-white border border-borderColor">
              ...
            </span>
          ) : (
            <button
              key={num}
              onClick={() => onPageChange(num)}
              className={`px-3 py-1 rounded text-sm font-medium ${currentPage === num ? "bg-secondary2 text-white" : "bg-white border border-borderColor"
                }`}
            >
              {num}
            </button>
          )
        )}

        {/* Next button */}
        <button
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          className="px-[0.7rem] py-[0.6rem] bg-secondary2 text-white rounded disabled:opacity-50"
        >
          <img src={arrowRight} alt="arrowRight" className="w-[0.6rem]" />
        </button>
      </div>
    </div>
  );
};

export default PaginationProvider;