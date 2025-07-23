import React, { useEffect, useState } from "react";
import {
  format,
  startOfMonth,
  endOfMonth,
  eachDayOfInterval,
  getDay,
  isBefore,
  isSameDay,
  endOfMonth as fnEndOfMonth
} from "date-fns";
import { RxCaretRight } from "react-icons/rx";
import { apiGET } from "../../utils/apiHelper";
import { useSelector } from "react-redux";

const timeSlots = {
  Morning: ["08:00", "08:30", "09:00", "09:30", "10:00", "10:30", "11:00", "11:30"],
  Afternoon: ["12:00", "12:30", "14:00", "14:30", "15:00", "15:30"],
  Evening: ["16:00", "16:30", "17:00", "17:30", "18:00", "18:30", "19:00", "19:30"]
};

const BookingCalender = ({ setAppointmentDateTime, clearAppointmentDateTime }) => {
  const { user } = useSelector((state) => state.auth);
  const [adminProfile, setAdminProfile] = useState(null);
  const hospitalId = user.hospitalDetails._id;  
  const weeklyOffs = adminProfile?.hospitalDetails?.weeklyOffs || []; // ['Friday', 'Sunday']
  const weeklyOffDays = new Set(weeklyOffs);

  const today = new Date();
  const defaultMonth = format(today, "MMMM yyyy");

  const [selectedMonth, setSelectedMonth] = useState(defaultMonth);
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTimeSlot, setSelectedTimeSlot] = useState(null);
  const [allHolidayList, setAllHolidayList] = useState([]);


  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await apiGET(`/admin/profile/${user?._id}`);
        if (response?.status === 200 && response?.data?.data) {
          setAdminProfile(response.data.data);
        } else {
          setAdminProfile({});
        }
      } catch (error) {
        console.error('Error fetching admin profile:', error);
        setAdminProfile({});
      }
    };

    if (user?._id) fetchData();
  }, []);

  const fetchAllClinicHolidays = async () => {
    try {
      const response = await apiGET(`/holiday/get-all-holidays-by-hospitalId/${hospitalId}`);
      if (response.status === 200) {
        setAllHolidayList(response?.data?.data?.data || []);
      }
    } catch (error) {
      console.error("Failed to fetch clinic holidays:", error.message);
    }
  };

  useEffect(() => {
    fetchAllClinicHolidays();
  }, []);

  const holidayDateStrings = new Set(
    allHolidayList.map((h) => format(new Date(h.date), "yyyy-MM-dd"))
  );

  const isWeeklyOff = (dateObj) => {
    const weekdayName = format(dateObj, "EEEE"); // 'Sunday', 'Friday'
    return weeklyOffDays.has(weekdayName);
  };

  useEffect(() => {
    if (selectedDate && selectedTimeSlot?.time) {
      const dateOnly = new Date(selectedDate);
      const [hoursStr, minutesStr] = selectedTimeSlot.time.split(":");
      const hours = parseInt(hoursStr, 10);
      const minutes = parseInt(minutesStr, 10);

      const combinedDate = new Date(
        Date.UTC(
          dateOnly.getUTCFullYear(),
          dateOnly.getUTCMonth(),
          dateOnly.getUTCDate(),
          hours,
          minutes,
          0
        )
      );
      const appointmentDateTime = combinedDate.toISOString() || "";
      setAppointmentDateTime(appointmentDateTime);
    } else {
      setAppointmentDateTime();
    }
  }, [selectedDate, selectedTimeSlot]);

  useEffect(() => {
    if (clearAppointmentDateTime) {
      setSelectedMonth(defaultMonth);
      setSelectedDate(null);
      setSelectedTimeSlot(null);
    }
  }, [clearAppointmentDateTime]);

  const generateMonths = () => {
    const months = [];
    const currentYear = today.getFullYear();
    const currentMonth = today.getMonth();
    let startDate = new Date(currentYear, currentMonth);
    const endDate = new Date(currentYear + 4, 11);
    while (startDate <= endDate) {
      const monthEnd = fnEndOfMonth(startDate);
      if (!isBefore(monthEnd, today)) {
        months.push(format(startDate, "MMMM yyyy"));
      }
      startDate.setMonth(startDate.getMonth() + 1);
    }
    return months;
  };

  const handleChange = (event) => {
    setSelectedMonth(event.target.value);
    setSelectedDate(null);
    setSelectedTimeSlot(null);
  };

  const handleDateClick = (day) => {
    if (!isBefore(day, today) || isSameDay(day, today)) {
      const formattedDay = format(day, "yyyy-MM-dd");
      const isPublicHoliday = holidayDateStrings.has(formattedDay);
      const isClinicWeeklyOff = isWeeklyOff(day);
      if (!isPublicHoliday && !isClinicWeeklyOff) {
        setSelectedDate(new Date(day));
        setSelectedTimeSlot(null);
      }
    }
  };

  const renderCalendar = () => {
    const [monthName, year] = selectedMonth.split(" ");
    const monthIndex = new Date(`${monthName} 1, ${year}`).getMonth();
    const start = startOfMonth(new Date(year, monthIndex));
    const end = endOfMonth(start);
    const days = eachDayOfInterval({ start, end });
    const weekDays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
    const offset = getDay(start) === 0 ? 6 : getDay(start) - 1;

    return (
      <div className="grid grid-cols-7 gap-1.5 sm:gap-3 mt-4 text-center w-70 sm:w-90">
        {weekDays.map((day) => (
          <div key={day} className="text-sm text-gray-600 uppercase font-semibold">
            {day}
          </div>
        ))}
        {Array(offset)
          .fill(null)
          .map((_, idx) => (
            <div key={`empty-${idx}`}></div>
          ))}
        {days.map((day) => {
          const formattedDay = format(day, "yyyy-MM-dd");
          const isPast = isBefore(day, today) && !isSameDay(day, today);
          const isSelected = selectedDate && isSameDay(day, selectedDate);
          const isToday = isSameDay(day, today);
          const isPublicHoliday = holidayDateStrings.has(formattedDay);
          const isClinicWeeklyOff = isWeeklyOff(day);
          const isHoliday = isPublicHoliday || isClinicWeeklyOff;

          const occasion = isPublicHoliday
            ? allHolidayList.find(
              (h) => format(new Date(h.date), "yyyy-MM-dd") === formattedDay
            )?.occasion
            : null;

          let cellClasses =
            "flex items-center justify-center h-10 w-10 rounded-full relative ";

          if (isPast || isHoliday) {
            cellClasses += "text-gray-400 cursor-not-allowed bg-gray-100";
          } else {
            if (isSelected) cellClasses += "bg-secondary2 text-white";
            else if (isToday) cellClasses += "bg-bg3 text-secondary2";
            else cellClasses += "text-gray-800 hover:bg-bg3 hover:text-secondary2";
          }

          return (
            <div
              key={day.toISOString()}
              className={cellClasses}
              onClick={() => !(isPast || isHoliday) && handleDateClick(day)}
              title={
                isPublicHoliday
                  ? `Holiday: ${occasion}`
                  : isClinicWeeklyOff
                    ? `Holiday: ${format(day, "EEEE")} (Weekly Off)`
                    : ""
              }
            >
              {format(day, "d")}
              {isHoliday && (
                <span
                  className={`absolute top-[2px] right-[2px] w-1.5 h-1.5 rounded-full ${isPublicHoliday ? "bg-red-500" : "bg-blue-500"
                    }`}
                />
              )}
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <div>

    <div className="mt-9 hidden lg:block">
      <h2 className="font-semibold text-gray-800">Select Timeslot</h2>
      <div className="mt-2 max-w-full">
        <div className="grid grid-cols-12 gap-15">
          <div className="col-span-5">
            <select
              className="border mt-2 text-sm border-gray-300 w-[180px] text-[17px] font-medium text-gray-700 rounded"
              value={selectedMonth}
              onChange={handleChange}
            >
              {generateMonths().map((month) => (
                <option key={month} value={month}>
                  {month}
                </option>
              ))}
            </select>

            {renderCalendar()}
          </div>

          {selectedDate &&
            !holidayDateStrings.has(format(selectedDate, "yyyy-MM-dd")) &&
            !isWeeklyOff(selectedDate) && (
              <div className="col-span-7 pt-10">
                {Object.entries(timeSlots).map(([period, slots]) => (
                  <div key={period} className="mb-4 flex items-start gap-4">
                    <div
                      className={[
                        "p-2 pl-3 text-sm flex items-center justify-between min-w-30 border rounded-[12px] cursor-pointer",
                        selectedTimeSlot?.period === period
                          ? "bg-secondary2 text-white"
                          : "bg-white text-gray-800"
                      ].join(" ")}
                      onClick={() => setSelectedTimeSlot({ period, time: null })}
                    >
                      {period} <RxCaretRight className="text-[24px]" />
                    </div>
                    <div className="grid grid-cols-4 gap-2">
                      {slots.map((slot) => (
                        <div
                          key={slot}
                          className={[
                            "p-2 flex items-center justify-center w-22 border rounded-[12px] cursor-pointer",
                            selectedTimeSlot?.time === slot
                              ? "bg-secondary2 text-white"
                              : "bg-white text-gray-800 hover:bg-bg3 hover:text-secondary2"
                          ].join(" ")}
                          onClick={() => setSelectedTimeSlot({ period, time: slot })}
                        >
                          {slot}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
        </div>

        <div className="mt-6 text-base text-gray-700">
          {selectedDate && selectedTimeSlot?.time ? (
            <p>
              You have chosen{" "}
              <span className="font-semibold">
                {format(selectedDate, "MMMM d, yyyy")}
              </span>{" "}
              at{" "}
              <span className="font-semibold">
                {selectedTimeSlot.period} – {selectedTimeSlot.time}
              </span>
              .
            </p>
          ) : selectedDate ? (
            <p>
              You have selected{" "}
              <span className="font-semibold">
                {format(selectedDate, "MMMM d, yyyy")}
              </span>
              . Please pick a time slot.
            </p>
          ) : (
            <p>Please select a date and time slot.</p>
          )}
        </div>
      </div>
    </div>
    <div className="mt-9 lg:hidden">
      <h2 className="font-semibold text-gray-800">Select Timeslot</h2>
      <div className="mt-2 max-w-full">
        <div className="space-y-6">
          <div>
            <select
              className="border mt-2 text-sm border-gray-300 w-full sm:w-[180px] text-[17px] font-medium text-gray-700 rounded"
              value={selectedMonth}
              onChange={handleChange}
            >
              {generateMonths().map((month) => (
                <option key={month} value={month}>
                  {month}
                </option>
              ))}
            </select>

            {renderCalendar()}
          </div>

          {selectedDate &&
            !holidayDateStrings.has(format(selectedDate, "yyyy-MM-dd")) &&
            !isWeeklyOff(selectedDate) && (
              <div className="pt-2">
                {Object.entries(timeSlots).map(([period, slots]) => (
                  <div key={period} className="mb-4 flex flex-col sm:flex-row sm:items-start gap-2 sm:gap-4">
                    <div
                      className={[
                        "p-2 pl-3 text-sm flex items-center justify-between w-full sm:w-auto sm:min-w-[120px] border rounded-[12px] cursor-pointer",
                        selectedTimeSlot?.period === period
                          ? "bg-secondary2 text-white"
                          : "bg-white text-gray-800"
                      ].join(" ")}
                      onClick={() => setSelectedTimeSlot({ period, time: null })}
                    >
                      {period} <RxCaretRight className="text-[24px]" />
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-6 gap-2 flex-1">
                      {slots.map((slot) => (
                        <div
                          key={slot}
                          className={[
                            "p-2 flex items-center justify-center border rounded-[12px] cursor-pointer text-sm",
                            selectedTimeSlot?.time === slot
                              ? "bg-secondary2 text-white"
                              : "bg-white text-gray-800 hover:bg-bg3 hover:text-secondary2"
                          ].join(" ")}
                          onClick={() => setSelectedTimeSlot({ period, time: slot })}
                        >
                          {slot}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
        </div>

        <div className="mt-6 text-sm sm:text-base text-gray-700">
          {selectedDate && selectedTimeSlot?.time ? (
            <p>
              You have chosen{" "}
              <span className="font-semibold">
                {format(selectedDate, "MMMM d, yyyy")}
              </span>{" "}
              at{" "}
              <span className="font-semibold">
                {selectedTimeSlot.period} – {selectedTimeSlot.time}
              </span>
              .
            </p>
          ) : selectedDate ? (
            <p>
              You have selected{" "}
              <span className="font-semibold">
                {format(selectedDate, "MMMM d, yyyy")}
              </span>
              . Please pick a time slot.
            </p>
          ) : (
            <p>Please select a date and time slot.</p>
          )}
        </div>
      </div>
    </div>
        </div>

  );
};

export default BookingCalender;
