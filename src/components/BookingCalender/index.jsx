import React, { useState, useEffect } from 'react';
import {
  format,
  startOfMonth,
  endOfMonth,
  eachDayOfInterval,
  getDay,
  isBefore,
  isSameDay,
} from 'date-fns';
import { RxCaretRight } from 'react-icons/rx';

const timeSlots = {
  Morning: ['07:00', '07:30', '08:00', '08:30'],
  Noon: ['09:00', '09:30', '10:00', '10:30'],
  Evening: ['11:00', '11:30'],
  Night: [],
};

const MonthYearDropdown = ({ onDateSelect, onTimeSelect }) => {
  const generateMonths = () => {
    let months = [];
    let startDate = new Date(2025, 2);
    let endDate = new Date(2026, 2);
    while (startDate <= endDate) {
      months.push(format(startDate, 'MMMM yyyy'));
      startDate.setMonth(startDate.getMonth() + 1);
    }
    return months;
  };

  const [selectedMonth, setSelectedMonth] = useState(
    format(new Date(), 'MMMM yyyy'),
  );
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [selectedTimeSlot, setSelectedTimeSlot] = useState(null);
  const months = generateMonths();
  const today = new Date();

  useEffect(() => {
    const randomPeriod = Object.keys(timeSlots).find(
      (period) => timeSlots[period].length > 0,
    );
    if (randomPeriod) {
      const randomSlot =
        timeSlots[randomPeriod][
          Math.floor(Math.random() * timeSlots[randomPeriod].length)
        ];
      setSelectedTimeSlot({ period: randomPeriod, time: randomSlot });
    }
  }, []);

  const handleChange = (event) => {
    setSelectedMonth(event.target.value);
    const [monthName, year] = event.target.value.split(' ');
    const monthIndex = new Date(`${monthName} 1, ${year}`).getMonth();
    const newDate = new Date(year, monthIndex, 1);
    setSelectedDate(newDate);
    setSelectedTimeSlot(null);
    onDateSelect(newDate);
  };

  const handleDateClick = (day) => {
    if (!isBefore(day, today) || isSameDay(day, today)) {
      const newDate = new Date(day);
      setSelectedDate(newDate);
      setSelectedTimeSlot(null);
      onDateSelect(newDate);
    }
  };

  const handleTimeSelect = (period, time) => {
    setSelectedTimeSlot({ period, time });
    onTimeSelect(time);
  };

  const renderCalendar = () => {
    const [monthName, year] = selectedMonth.split(' ');
    const monthIndex = new Date(`${monthName} 1, ${year}`).getMonth();
    const start = startOfMonth(new Date(year, monthIndex));
    const end = endOfMonth(start);
    const days = eachDayOfInterval({ start, end });
    const weekDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    const offset = getDay(start) === 0 ? 6 : getDay(start) - 1;

    return (
      <div className="grid grid-cols-7 gap-3 mt-4 text-center w-90">
        {weekDays.map((day) => (
          <div
            key={day}
            className="text-sm text-textColor5 uppercase font-semibold"
          >
            {day}
          </div>
        ))}
        {Array(offset)
          .fill(null)
          .map((_, index) => (
            <div key={`empty-${index}`}></div>
          ))}
        {days.map((day) => (
          <div
            key={day}
            className={` flex items-center justify-center cursor-pointer h-10 w-10 rounded-full 
              ${
                isBefore(day, today) && !isSameDay(day, today)
                  ? 'text-textColor7 cursor-not-allowed'
                  : selectedDate &&
                    format(day, 'yyyy-MM-dd') ===
                      format(selectedDate, 'yyyy-MM-dd')
                  ? 'bg-bg3 text-secondary2 hover:bg-secondary2 hover:text-white'
                  : 'hover:bg-secondary2 hover:text-white'
              }`}
            onClick={() =>
              (!isBefore(day, today) || isSameDay(day, today)) &&
              handleDateClick(day)
            }
          >
            {format(day, 'd')}
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="mt-2 w-full">
      <div className="flex flex-col lg:flex-row gap-10">
        {/* Calendar Section */}
        <div className="w-full lg:w-[40%]">
          <select
            className="border mt-2 text-sm border-none w-full text-[17px] font-medium text-textColor6"
            value={selectedMonth}
            onChange={handleChange}
          >
            {months.map((month) => (
              <option key={month} value={month}>
                {month}
              </option>
            ))}
          </select>
          {renderCalendar()}
        </div>

        {/* Time Slots Section */}
        {selectedDate && (
          <div className="w-full lg:w-[60%] pt-6 lg:pt-10">
            {Object.entries(timeSlots).map(([period, slots]) => (
              <div
                key={period}
                className="mb-4 flex flex-col sm:flex-row sm:items-center sm:gap-4"
              >
                <div
                  className={`p-2 pl-3 text-sm flex items-center justify-between border rounded-[12px] mb-2 sm:mb-0 min-w-[120px] 
                    ${
                      selectedTimeSlot?.period === period
                        ? 'bg-secondary2 text-white'
                        : ''
                    }`}
                  onClick={() => handleTimeSelect(period, null)}
                >
                  {period}{' '}
                  <RxCaretRight className="text-[24px] sm:text-[30px]" />
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
                  {slots.map((slot) => (
                    <div
                      key={slot}
                      className={`p-3 flex items-center justify-center border rounded-[12px] cursor-pointer 
                        ${
                          selectedTimeSlot?.time === slot
                            ? 'bg-secondary2 text-white'
                            : ''
                        }`}
                      onClick={() => handleTimeSelect(period, slot)}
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
    </div>
  );
};

const BookingCalendar = ({ onChange }) => {
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);
  const today = new Date();

  useEffect(() => {
    if (selectedDate && selectedTime) {
      const [hours, minutes] = selectedTime.split(':').map(Number);
      const dateTime = new Date(selectedDate);
      dateTime.setHours(hours, minutes, 0, 0);
      onChange(dateTime);
    }
  }, [selectedDate, selectedTime, onChange]);

  const handleDateSelect = (date) => {
    setSelectedDate(date);
    setSelectedTime(null);
  };

  const handleTimeSelect = (time) => {
    if (time) {
      setSelectedTime(time);
    }
  };

  return (
    <div className="mt-9">
      <h2 className="text- font-semibold text-textColor4">Select Timeslot</h2>
      <MonthYearDropdown
        onDateSelect={handleDateSelect}
        onTimeSelect={handleTimeSelect}
      />
    </div>
  );
};

export default BookingCalendar;
