import React, { useState } from "react";
import arrowDownPending from '../../images/icon/arrow_down_pending.svg';
import arrowDownSuccess from '../../images/icon/arrow_down_success.svg';
import arrowDownFailure from '../../images/icon/arrow_down_failure.svg';

const TableProvider = ({ columnNames = [], tableData = [] }) => {

    const capitalize = str => str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();

    const [statuses, setStatuses] = useState(
        tableData.map(row => capitalize(row.status))
    );

    const [dropdownOpen, setDropdownOpen] = useState(null);

    const statusOptions = ["Pending", "Confirmed", "Cancelled"];

    const handleStatusChange = (rowIndex, newStatus) => {
        const updatedStatuses = [...statuses];
        updatedStatuses[rowIndex] = newStatus;
        setStatuses(updatedStatuses);
        setDropdownOpen(null);
    };

    return (
        <div className="overflow-x-auto rounded-lg max-h-[67vh] bg-white border border-[#E6E6E6]">
            <table className="min-w-full">
                <thead className="sticky top-0 bg-white z-20 rounded shadow">
                    <tr>
                        {columnNames.map((column, index) => (
                            <th
                                key={index}
                                className={`px-6 py-4 text-sm font-medium text-gray-700 ${column.indexCol ? "text-left" : "text-center"
                                    }`}
                            >
                                {column.name}
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {tableData.map((tableRow, rowIndex) => (
                        <tr className="border-t border-gray-300" key={rowIndex}>
                            {columnNames.map((column, colIndex) => (
                                <td key={colIndex} className="px-6 py-4 text-sm text-gray-700 text-center relative">
                                    {column.key === "status" ? (
                                        <div className="relative inline-block">
                                            <button
                                                onClick={() => setDropdownOpen(dropdownOpen === rowIndex ? null : rowIndex)}
                                                className={`px-4 py-2 rounded-lg flex items-center gap-2
                                                    ${statuses[rowIndex] === "Pending" ?
                                                        "bg-yellow-100 text-yellow-500 border border-yellow-500"
                                                        : statuses[rowIndex] === "Confirmed" ?
                                                            "bg-green-100 text-green-500 border border-green-500"
                                                            : "bg-red-100 text-red-500 border border-red-500"
                                                    }`}
                                            >
                                                {statuses[rowIndex]}
                                                <span className="ml-2">
                                                    <img src={statuses[rowIndex] === "Pending" ?
                                                        arrowDownPending
                                                        : statuses[rowIndex] === "Confirmed" ?
                                                            arrowDownSuccess
                                                            : arrowDownFailure
                                                    } alt="arrowDownSuccess" className="max-w-8" />
                                                </span>
                                            </button>

                                            {dropdownOpen === rowIndex && (
                                                <div className="absolute z-10 left-0 mt-2 w-36 bg-white text-left border border-gray-300 rounded-lg shadow-lg">
                                                    {statusOptions.map((status) => (
                                                        <div
                                                            key={status}
                                                            onClick={() => handleStatusChange(rowIndex, status)}
                                                            className="px-4 py-2 cursor-pointer hover:bg-gray-100 hover:rounded-lg"
                                                        >
                                                            {status}
                                                        </div>
                                                    ))}
                                                </div>
                                            )}
                                        </div>
                                    ) : (
                                        tableRow[column.key] || "-"
                                    )}
                                </td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default TableProvider;
