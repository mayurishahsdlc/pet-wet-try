import React, { useEffect, useRef, useState } from 'react';
import arrowDownPending from '../../images/icon/arrow_down_pending.svg';
import arrowDownOpen from '../../images/icon/arrow_down_open.svg';
import arrowDownComplete from '../../images/icon/arrow_down_complete.svg';
import arrowDownSuccess from '../../images/icon/arrow_down_success.svg';
import arrowDownFailure from '../../images/icon/arrow_down_failure.svg';
import editIcon from '../../images/icon/edit_icon.svg';
import deleteIcon from '../../images/icon/delete_icon.svg';
import eyeIcon from '../../images/icon/eye_icon.svg';
import viewIcon from '../../images/icon/viewIcon.svg';
import { useNavigate } from 'react-router-dom';
import prescription from '../../images/prescription.svg';
import PropTypes from 'prop-types';
import { MdOutlineEdit } from "react-icons/md";
import { MdDeleteOutline } from "react-icons/md";
import { IoEyeOutline } from "react-icons/io5";
import { IoDocumentOutline } from "react-icons/io5";
const TableProvider = ({
  tableName = '',
  columnNames = [],
  tableData = [],
  acceptRequest,
  rejectRequest,
  onDelete,
  onViewClick,
  onStatusChange,
  children,
}) => {
  const navigate = useNavigate();

  const capitalize = (str) => {
    if (typeof str !== 'string') return '';
    return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
  };

  const [statuses, setStatuses] = useState(
    tableData.map((row) => row?.status && capitalize(row?.status)),
  );

  const dropdownRefs = useRef({});

  const [dropdownOpen, setDropdownOpen] = useState(null);

  const appointmentStatusOptions = ['Open', 'Check-in', 'In-treatment', 'Completed', 'Cancelled'];

  const handleStatusChange = async (rowIndex, newStatus) => {
    try {
      const apiStatusMap = {
        'Open': 'Open',
        'Check-in': 'Check-in',
        'In-treatment': 'In-treatment',
        'Completed': 'Completed',
        'Cancelled': 'Cancelled',
      };

      const apiStatus = apiStatusMap[newStatus];
      if (!apiStatus) {
        console.error('Invalid status mapping');
        return;
      }

      const appointmentId = tableData[rowIndex].fitpezId;
      console.log('Sending status to API:', apiStatus);
      console.log('Appointment ID:', appointmentId);

      await onStatusChange(appointmentId, apiStatus);

      setStatuses((prevStatuses) => {
        const updatedStatuses = [...prevStatuses];
        updatedStatuses[rowIndex] = newStatus;
        return updatedStatuses;
      });

      setDropdownOpen(null);
    } catch (error) {
      console.error('Error updating status:', error);
    }
  };


  const toggleDropdown = (rowIndex, e) => {
    e.stopPropagation();
    setDropdownOpen(dropdownOpen === rowIndex ? null : rowIndex);
  };
  const handleDropdownClick = (e, rowIndex) => {
    e.stopPropagation();
    setDropdownOpen(dropdownOpen === rowIndex ? null : rowIndex);
  };

  const handleViewClick = (tableRow) => {
    navigate('/treatment-info');
    onViewClick(tableRow);
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        dropdownOpen !== null &&
        dropdownRefs.current[dropdownOpen] &&
        !dropdownRefs.current[dropdownOpen].contains(event.target)
      ) {
        setDropdownOpen(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [dropdownOpen]);


  return (
    <div className="overflow-x-auto rounded-lg min-h-[70vh] max-h-[70vh] bg-white border border-[#E6E6E6]">
      {children && <div className="mb-2">{children}</div>}
      <table className="min-w-full">
        <thead className="sticky top-0 bg-white z-20 rounded shadow">
          <tr>
            {columnNames.map((column, index) => (
              <th key={index} className={`px-6 py-4 text-xs font-medium text-gray-700 ${column.indexCol ? "text-left" : "text-center"}`}>
                {column.key === "username" && tableName === "connectionRequests" ?
                  <div className="flex justify-left ">{column.name}</div>
                  : column.name}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {tableData && tableData.length > 0 ? (
            tableData.map((tableRow, rowIndex) => (
              <tr className="border-b border-gray-300" key={rowIndex}>
                {columnNames.map((column, colIndex) => (
                  <td
                    key={colIndex}
                    className={`${tableName === 'appointments' ||
                      tableName === 'connectionRequests'
                      ? 'py-3'
                      : 'py-5'
                      } px-6 text-xs text-gray-700 text-center relative`}
                  >
                    {column.key === 'status' && tableName === 'appointments' ? (
                      <div className="relative inline-block">
                        <button
                          onClick={(e) => toggleDropdown(rowIndex, e)}
                          className={`rounded-xl flex justify-between items-center gap-2 ${(() => {
                            const status = statuses[rowIndex];

                            if (status === 'Open') {
                              return 'px-4 py-2 bg-blue-100 w-36 text-blue-500 border border-blue-500';
                            }
                            else if (status === 'Check-in') {
                              return 'px-4 py-2 bg-green-100 w-36 text-green-500 border border-green-500';
                            }
                            else if (status === 'In-treatment') {
                              return 'px-4 py-2 bg-orange-100 w-36 text-orange-500 border border-orange-500';
                            }
                            else if (status === 'Completed') {
                              return 'px-4 py-2 bg-purple-100 w-36 text-purple-500 border border-purple-500';
                            }
                            else if (status === 'Cancelled') {
                              return 'px-4 py-2 bg-red-100 w-36 text-red-500 border border-red-500';
                            }
                          })()
                            }`}
                        >
                          {tableRow[column.key]}
                          <span className="ml-2">
                            <img
                              src={
                                statuses[rowIndex] === 'Pending'
                                  ? arrowDownPending
                                  : statuses[rowIndex] === 'Check-in'
                                    ? arrowDownSuccess
                                    : statuses[rowIndex] === 'Open'
                                      ? arrowDownOpen
                                      : statuses[rowIndex] === 'Completed'
                                        ? arrowDownComplete
                                        : arrowDownFailure
                              }
                              alt="arrowDownSuccess"
                              className="max-w-8"
                            />
                          </span>
                        </button>
                        {dropdownOpen === rowIndex && (
                          <div
                            ref={(el) => (dropdownRefs.current[rowIndex] = el)}
                            onClick={() => handleDropdownClick()}
                            className="absolute z-10 left-0 mt-2 w-36 bg-white text-left border border-gray-300 rounded-lg shadow-lg"
                          >
                            {appointmentStatusOptions.map((status) => (
                              <div
                                key={status}
                                onClick={() =>
                                  handleStatusChange(rowIndex, status)
                                }
                                className="px-4 py-2 cursor-pointer hover:bg-gray-100 hover:rounded-lg"
                              >
                                {status}
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    ) : column.key === 'status' && tableName === 'petlist' ? (
                      <>
                        {tableRow[column.key] === 'active' ? (
                          <span className="text-[#E1EC0B] bg-[#fbf9ce] border border-[#E1EC0B] px-9 py-2 rounded-xl">
                            Active
                          </span>
                        ) : (
                          <span className="text-secondary2 bg-secondarybg border border-secondary2 px-4 py-2 rounded-xl">
                            New Patient
                          </span>
                        )}
                      </>
                    ) : column.key === 'history' && tableName === 'petlist' ? (
                      <div className="flex justify-center gap-3 text-xl">
                        <IoEyeOutline
                          onClick={() => navigate(`/treatment-history/${tableRow?.fitpezPetId}`)}
                          className="cursor-pointer"
                          title="View"
                        />
                      </div>
                    ) : column.key === 'edit' && tableName === 'petlist' ? (
                      <div className="flex justify-center gap-3 text-xl">
                        {
                          tableRow.entryBy === 'Created Patient' && (
                            <MdOutlineEdit
                              onClick={() => navigate(`/pet-patients/update/${tableRow?.fitpezPetId}`)}
                              className="cursor-pointer"
                              title="Edit"
                            />
                          )}
                      </div>
                    )
                      : column.key === 'documentArchive' && tableName === 'petlist' ? (
                        <div className="flex justify-center gap-3 text-xl">
                          {
                            tableRow.entryBy === 'Created Patient' && (
                              <IoDocumentOutline
                                onClick={() => navigate(`/pet-patients/document-archive/${tableRow?.fitpezPetId}`)}
                                className="cursor-pointer"
                                title="Edit"
                              />
                            )}
                        </div>
                      )
                        : column.key === 'status' && tableName === 'vetlist' ? (
                          <>
                            {tableRow[column.key] === 'active' ? (
                              <span className="text-green-500 bg-green-100 border border-green-500 px-6 py-2 rounded-xl">
                                Active
                              </span>
                            ) : (
                              <span className="text-red-500 bg-red-100 border border-red-500 px-4 py-2 rounded-xl">
                                Inactive
                              </span>
                            )}
                          </>
                        ) : column.key === 'status' &&
                          tableName === 'vetSchedule' ? (
                          <span className="text-[#E1EC0B] bg-yellow-100 border border-[#E1EC0B] px-4 py-2 rounded-xl">
                            Active
                          </span>
                        ) : column.key === 'prescription' &&
                          tableName === 'vetSchedule' ? (
                          <div className="flex justify-center">
                            <img
                              src={prescription}
                              alt="Prescription"
                              className="h-auto w-50 cursor-pointer"
                            />
                          </div>
                        ) : column.key === 'action' && tableName === 'vetlist' ? (
                          <div className="flex justify-center gap-3 text-xl">
                            <MdOutlineEdit
                              onClick={() => navigate(`/vets/update/${tableRow.id}`)}
                              className="cursor-pointer"
                              title="Edit"
                            />
                            <MdDeleteOutline
                              onClick={() => onDelete(tableRow.id)}
                              className="cursor-pointer text-red-500"
                              title="Delete"
                            />
                            <IoEyeOutline
                              onClick={() => navigate(`/vet-profile/${tableRow.id}`)}
                              className="cursor-pointer"
                              title="View"
                            />
                          </div>
                        ) : column.key === 'workingHours' && tableName === 'vetlist' ? (
                          // <div className="flex justify-center gap-3 text-xl">
                          // {tableRow?.workingHours}
                          // </div>
                          <div className="relative group text-xs text-gray-700">
                            {/* Show only the first day's data */}
                            <div className="text-center">
                              {tableRow?.workingHours?.split(" / ")[0]}
                            </div>

                            {/* Hover tooltip showing all working hours */}
                            <div className="absolute z-10 hidden group-hover:block bg-white text-xs text-left leading-7 text-gray-700 border rounded-lg shadow-lg p-3 w-max max-w-xs top-full mt-2 left-1/2 -translate-x-1/2 whitespace-pre-line">
                              {tableRow?.workingHours?.split(" / ").join("\n")}
                            </div>
                          </div>

                        )

                          : column.key === 'username' &&
                            tableName === 'connectionRequests' ? (
                            <div className="flex justify-left gap-3">
                              {tableRow[column.key] || '-'}
                            </div>
                          ) : column.key === 'status' &&
                            tableName === 'connectionRequests' ? (
                            <div className="relative inline-block">
                              <button>
                                {tableRow[column.key] === 'pending' ? (
                                  <div className="flex gap-2">
                                    <button
                                      onClick={() => acceptRequest(tableRow.id)}
                                      className="min-w-22 text-green-500 bg-green-100 border border-green-300 px-4 py-2 rounded-xl"
                                    >
                                      Approve
                                    </button>
                                    <button
                                      onClick={() => rejectRequest(tableRow.id)}
                                      className="min-w-22 text-red-500 bg-red-100 border border-red-300 px-4 py-2 rounded-xl"
                                    >
                                      Reject
                                    </button>
                                  </div>
                                ) : tableRow[column.key] === 'approved' ? (
                                  <span className="text-green-500 min-w-22 px-4 py-2 rounded-xl">
                                    Approved
                                  </span>
                                ) : (
                                  <span className="text-red-500 min-w-22 px-4 py-2 rounded-xl">
                                    Rejected
                                  </span>
                                )}
                              </button>
                            </div>
                          ) : column.key !== 'id' ? (
                            <span className='whitespace-nowrap'>
                              {tableRow[column.key]}
                            </span>
                            || '-'
                          ) : null}
                  </td>
                ))}
                {/*  {tableName === 'appointments' && (
                  <td className="px-4 py-3 text-center ">
                    <img
                      src={viewIcon}
                      alt="View"
                      className="cursor-pointer inline-block"
                      onClick={() => navigate('/treatment-info')}
                    />
                   <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path d="M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z" />
                    </svg> 
                  </td> */}
              </tr>
            ))
          ) : (
            <tr>
              <td
                colSpan={columnNames.length || 1}
                className="text-center text-sm py-40 text-textsecondary2"
              >
                There is no data yet !
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div >
  );
};
TableProvider.propTypes = {
  tableName: PropTypes.string,
  columnNames: PropTypes.arrayOf(
    PropTypes.shape({
      key: PropTypes.string.isRequired,
      name: PropTypes.string.isRequired,
      indexCol: PropTypes.bool,
    }),
  ).isRequired,
  tableData: PropTypes.array.isRequired,
  acceptRequest: PropTypes.func,
  rejectRequest: PropTypes.func,
  onDelete: PropTypes.func,
};

export default TableProvider;
