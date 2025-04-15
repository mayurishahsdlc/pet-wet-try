import React, { useState } from 'react';
import { Calendar, momentLocalizer } from 'react-big-calendar';
import 'react-big-calendar/lib/css/react-big-calendar.css';
import moment from 'moment';
// import vetProfile from '../../images/vets/robert.svg';
import img from '../../images/vets/robert.svg';
import DatePicker from 'react-datepicker'; // Importing DatePicker component (from 'react-datepicker')

import 'react-datepicker/dist/react-datepicker.css';

const localizer = momentLocalizer(moment);

const ClinicSchedule = () => {
  const [events, setEvents] = useState([
    {
      id: 1,
      title: 'Dr. Stranger - Grooming',
      start: new Date(2025, 3, 15, 8, 0),
      end: new Date(2025, 3, 15, 9),
      resourceId: 'r1',
      color: 'blue',
      status: 'Completed',
      statusColor: 'green',
    },
    {
      id: 2,
      title: 'Dr. Stranger - Grooming',
      start: new Date(2025, 3, 15, 12, 0),
      end: new Date(2025, 3, 15, 1, 0),
      resourceId: 'r1',
      color: 'blue',
      status: 'Completed',
      statusColor: 'green',
    },
    {
      id: 3,
      title: 'Dr. Stranger - Grooming',
      start: new Date(2025, 3, 15, 11, 0),
      end: new Date(2025, 3, 15, 12, 0),
      resourceId: 'r1',
      color: 'blue',
      status: 'Completed',
      statusColor: 'green',
    },
    {
      id: 4,
      title: 'Dr. Stranger - Grooming',
      start: new Date(2025, 3, 15, 9, 0),
      end: new Date(2025, 3, 15, 10, 0),
      resourceId: 'r1',
      color: 'blue',
      status: 'Completed',
      statusColor: 'green',
    },
    {
      id: 5,
      title: 'Dr. Stranger - Grooming',
      start: new Date(2025, 3, 15, 10, 0),
      end: new Date(2025, 3, 15, 11, 0),
      resourceId: 'r1',
      color: 'blue',
    },
    {
      id: 6,
      title: 'Dr. Stranger - Grooming',
      start: new Date(2025, 3, 15, 10, 0),
      end: new Date(2025, 3, 15, 11, 0),
      resourceId: 'r1',
      color: 'blue',
    },
    {
      id: 7,
      title: 'Dr. Stranger - Consultation',
      start: new Date(2025, 3, 15, 0, 0), // 0 represents 12:00 AM
      end: new Date(2025, 3, 15, 1, 0), // 23 represents 11:30 PM
      resourceId: 'r2',
      color: 'orange',
    },
    {
      id: 8,
      title: 'Dr. Stranger - Consultation',
      start: new Date(2025, 3, 15, 1, 0),
      end: new Date(2025, 3, 15, 2, 0),
      resourceId: 'r2',
      color: 'orange',
    },
    {
      id: 9,
      title: 'Dr. Stranger - Consultation',
      start: new Date(2025, 3, 15, 2, 0),
      end: new Date(2025, 3, 15, 3, 0),
      resourceId: 'r2',
      color: 'orange',
    },
    {
      id: 10,
      title: 'Dr. Stranger - Consultation',
      start: new Date(2025, 3, 15, 3, 0),
      end: new Date(2025, 3, 15, 4, 0),
      resourceId: 'r2',
      color: 'orange',
    },
    {
      id: 11,
      title: 'Dr. Stranger - Consultation',
      start: new Date(2025, 3, 15, 4, 0),
      end: new Date(2025, 3, 15, 5, 0),
      resourceId: 'r2',
      color: 'orange',
    },
    {
      id: 12,
      title: 'Dr. Stranger - Surgery',
      start: new Date(2025, 3, 15, 5, 0),
      end: new Date(2025, 3, 15, 6, 0),
      resourceId: 'r3',
      color: 'green',
    },
    {
      id: 13,
      title: 'Dr. Stranger - Surgery',
      start: new Date(2025, 3, 15, 6, 0),
      end: new Date(2025, 3, 15, 7, 0),
      resourceId: 'r3',
      color: 'green',
    },
    {
      id: 14,
      title: 'Dr. Stranger - Surgery',
      start: new Date(2025, 3, 16, 7, 0),
      end: new Date(2025, 3, 16, 8, 0),
      resourceId: 'r3',
      color: 'green',
    },
  ]);
  const [selectedDate, setSelectedDate] = useState(new Date());

  const resources = [
    {
      id: 'r1',
      title: 'Dr. Stranger',
      imageUrl: img,
    },
    {
      id: 'r2',
      title: 'Dr. Strange',
      imageUrl: img,
    },
    {
      id: 'r3',
      title: 'Dr. House',
      imageUrl: img,
    },
  ];
  const filteredEvents = events.filter(
    (event) =>
      event.start.toDateString() === selectedDate.toDateString() ||
      event.end.toDateString() === selectedDate.toDateString(),
  );

  const eventStyleGetter = (event) => {
    const style = {
      backgroundColor: event.color,
      color: '#fff',
      borderRadius: '10px',
      padding: '10px',
      marginBottom: '10px',
    };
    return { style };
  };

  const renderDateHeader = () => {
    return (
      <div className="flex justify-center items-center mb-4">
        <span className="text-lg font-bold">
          {selectedDate.toLocaleDateString('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric',
          })}
        </span>
      </div>
    );
  };
  console.log('selectedDate', renderDateHeader);

  return (
    <div className="m-5 relative ">
      <div className="flex justify-between absolute  items-center">
        <DatePicker
          selected={selectedDate}
          onChange={(date) => setSelectedDate(date)}
          dateFormat="MMMM d, yyyy"
          className="border rounded-md p-2"
        />
      </div>
      {renderDateHeader()}
      <div className=" z-0 relative">
        <Calendar
          resourceIdAccessor="id"
          resourceTitleAccessor={(resource) => (
            <div className="flex flex-col items-center p-2">
              <img
                src={resource.imageUrl}
                alt={resource.title}
                className="w-40 h-40 rounded-full object-cover mb-1 border-2 border-white shadow-sm"
                onError={(e) =>
                  (e.target.src = 'https://via.placeholder.com/50')
                }
              />
              <span className="text-xs font-medium text-center whitespace-nowrap">
                {resource.title}
              </span>
            </div>
          )}
          localizer={localizer}
          events={filteredEvents}
          resources={resources}
          defaultView="day"
          views={['day']}
          className="h-screen"
          eventPropGetter={eventStyleGetter}
          selectable={false}
          resizable={false}
          toolbar={false}
          onNavigate={() => {}}
        />
      </div>
    </div>
  );
};

export default ClinicSchedule;
