import React, { useEffect, useState } from 'react';
import { Calendar, momentLocalizer } from 'react-big-calendar';
import 'react-big-calendar/lib/css/react-big-calendar.css';
import moment from 'moment';
import img from '../../images/vets/robert.svg';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import TreatmentPop from './treatmentPop';
import AnamnesisTab from './AnamnesisProcess/AnamnesisTab';
import AnamnesisProcessTab from './AnamnesisProcess/feeding';
import Symptoms from './AnamnesisProcess/symptoms';
import PrevDisease from './AnamnesisProcess/prevDisease';
import OtherPets from './AnamnesisProcess/otherPets';
import ExaminationPopup from './DiagnosisProcess/generalExamination';
import FurtherExamination from './DiagnosisProcess/furtherExamination';
import MedicationPlan from './TreatmentProcess/medicationPlan';
import RegularAppointments from './TreatmentProcess/regularAppointments';
import GeneralExamination from './DiagnosisProcess/generalExamination';
import DiagnosisFurtherExamination from './DiagnosisProcess/diagnosisFurtherExamination';
import { apiGET } from '../../utils/apiHelper';
import avatar from '../../images/authentication/adminIcon.svg';
import { useSelector } from 'react-redux';
import Surgery from './TreatmentProcess/surgery';
import { FaRegCalendarAlt } from 'react-icons/fa';
import HealthRecommendations from './TreatmentProcess/healthRecommendations';

const localizer = momentLocalizer(moment);

const ClinicSchedule = () => {
  const [openPopup, setOpenPopup] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState(null);
  console.log(selectedEvent)
  const [step, setStep] = useState(0);
  const [resources, setResources] = useState([]);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const user = useSelector((state) => state.auth?.user || {});
  

  const hospitalId = user?.hospitalId || user?.hospitalDetails?._id;

  const [isFocused, setIsFocused] = useState(false);

  const [events, setEvents] = useState([
    {
      id: 1,
      title: 'Dr. Stranger - Grooming',
      start: new Date(2025, 4, 6, 8, 0),
      end: new Date(2025, 4, 6, 9),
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

  useEffect(() => {
    const fetchData = async () => {
      const dateToFetch = selectedDate || new Date();
      const formattedDate = moment(dateToFetch).format('YYYY-MM-DD');
      const response = await apiGET(
        `/doctor-appointment/get-all-appointments-slots/${hospitalId}?date=${formattedDate}`,
      );
      try {
        if (response.status === 200) {
          const formattedData = formatData(response.data.data.data);
          setEvents(formattedData.events);
          setResources(formattedData.resources);
        }
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };

    fetchData();
  }, [selectedDate]);

  const formatData = (data) => {
    const events = [];
    const resources = [];

    data.forEach((vet) => {
      resources.push({
        id: vet.vetId,
        firstName: vet.firstName,
        surName: vet.surName,
        imageUrl: avatar,
      });

      vet.appointments.forEach((appointment) => {
        const start = new Date(appointment.appointmentDateTime);
        const end = new Date(appointment.appointmentEndDateTime);

        const startDate = new Date(
          Date.UTC(
            start.getFullYear(), // Year
            start.getMonth(), // Month (0-based)
            start.getDate(), // Day of month
            start.getHours(), // Hours
            start.getMinutes(), // Minutes
            start.getSeconds(), // Seconds
            start.getMilliseconds(), // Milliseconds
          ),
        );

        const endDate = new Date(
          Date.UTC(
            end.getFullYear(),
            end.getMonth(),
            end.getDate(),
            end.getHours(),
            end.getMinutes(),
            end.getSeconds(),
            end.getMilliseconds(),
          ),
        );
        console.log('Start Date:', startDate);
        console.log('End Date:', endDate);

        events.push({
          id: appointment._id,
          petId: appointment.petId,
          petOwnerId: appointment.petOwnerId,
          title: `Consultation with Vet  ${vet.surName} ${vet.firstName}`,
          start: startDate,
          end: endDate,
          resourceId: vet.vetId,
          color: getTaskColor(appointment.status),
        });
      });
    });

    return { events, resources };
  };
  console.log('event data ', events);
  const getTaskColor = (status) => {
    switch (status) {
      case 'Completed':
        return '#76C7C0';
      case 'In Treatment':
        return '#B79DFF';
      case 'Checked In':
        return '#84E8A7';
      case 'Pending':
        return '#F5A623';
      default:
        return '#76C7C0';
    }
  };

  const handleEventClick = (event) => {
    setSelectedEvent(event);
    setOpenPopup(true);
    setStep('treatmentPopup');
  };

  const filteredEvents = events.filter((event) => {
    const eventDay = new Date(event.start);
    eventDay.setHours(0, 0, 0, 0);

    const selectedDay = new Date(selectedDate);
    selectedDay.setHours(0, 0, 0, 0);

    return eventDay.getTime() === selectedDay.getTime();
  });

  const eventStyleGetter = (event) => {
    return {
      style: {
        backgroundColor: event.color,
        color: '#fff',
        borderRadius: '10px',
        padding: '10px',
        marginBottom: '10px',
        boxShadow: '0px 4px 6px rgba(0, 0, 0, 0.2)',
      },
    };
  };

  const renderDateHeader = () => {
    return (
      <div className="flex justify-center items-center mb-4 px-2 sm:px-4">
        <span className="text-base sm:text-lg md:text-xl font-bold text-center break-words">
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
  return (
    <div className="m-5 relative">
      <div className="flex flex-wrap sm:justify-between w-full sm:absolute items-center">
      <div
        className={`relative w-fit border rounded-md p-2 flex items-center transition-colors duration-200 ${
          isFocused ? 'border-secondary2' : 'border-gray-300'
        }`}
      >
        <DatePicker
          selected={selectedDate}
          onChange={(date) => setSelectedDate(date)}
          dateFormat="MMMM d, yyyy"
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          className="outline-none w-full pr-6 bg-gray-100" 
        />
        <FaRegCalendarAlt className="absolute right-2 text-gray-400 pointer-events-none" />
      </div>
    </div>
      {renderDateHeader()}
      <div className="z-0 relative mt-6">
        <Calendar
          resourceIdAccessor="id"
          resourceTitleAccessor={(resource) => (
            <div className="flex flex-col items-center p-3 sm:p-5">
              <img
                src={resource.imageUrl || avatar}
                alt={resource.firstName}
                className="sm:w-20 sm:h-20 w-10 h-10 rounded-full object-contain  mb-1 shadow-lg"
                onError={(e) =>
                  (e.target.src = 'https://via.placeholder.com/50')
                }
              />
              <span className=" text-sm sm:text-md font-medium text-center whitespace-nowrap">
                Dr. {resource.surName} {resource.firstName}
              </span>
            </div>
          )}
          localizer={localizer}
          events={events}
          resources={resources}
          defaultView="day"
          views={['day']}
          className="h-screen"
          eventPropGetter={eventStyleGetter}
          selectable={false}
          resizable={false}
          toolbar={false}
          onSelectEvent={handleEventClick}
          onNavigate={() => { }}
        />
      </div>

      {openPopup && (
        <div>
          {step === 'treatmentPopup' && (
            <TreatmentPop
              open={openPopup}
              onClose={() => setOpenPopup(false)}
              appointmentId={selectedEvent?.id}
              petId={selectedEvent?.petId}
              ownerId={selectedEvent?.petOwnerId}
              vetId={selectedEvent?.resourceId}
              hospitalId={hospitalId}
              setStep={setStep}
            />
          )}

          {step === 'appointments' && (
            <RegularAppointments
              open={openPopup}
              onClose={() => setOpenPopup(false)}
              setStep={setStep}
              appointmentId={selectedEvent?.id}
              petId={selectedEvent?.petId}
              ownerId={selectedEvent?.petOwnerId}
              vetId={selectedEvent?.resourceId}
              hospitalId={hospitalId}
            // hospitalId={hospitalId}
            />
          )}

          {step === 2 && (
            <AnamnesisTab
              open={openPopup}
              onClose={() => setOpenPopup(false)}
              setStep={setStep}
              appointmentId={selectedEvent?.id}
              petId={selectedEvent?.petId}
              ownerId={selectedEvent?.petOwnerId}
              vetId={selectedEvent?.resourceId}
            // hospitalId={hospitalId}
            />
          )}

          {step === 3 && (
            <AnamnesisProcessTab
              open={openPopup}
              onClose={() => setOpenPopup(false)}
              setStep={setStep}
              appointmentId={selectedEvent?.id}
            // petId={selectedEvent?.petId}
            // ownerId={selectedEvent?.petOwnerId}
            // vetId={selectedEvent?.resourceId}
            // hospitalId={hospitalId}
            />
          )}

          {step === 4 && (
            <Symptoms
              open={openPopup}
              onClose={() => setOpenPopup(false)}
              setStep={setStep}
              appointmentId={selectedEvent?.id}
            // petId={selectedEvent?.petId}
            // ownerId={selectedEvent?.petOwnerId}
            // vetId={selectedEvent?.resourceId}
            // hospitalId={hospitalId}
            />
          )}

          {step === 5 && (
            <PrevDisease
              open={openPopup}
              onClose={() => setOpenPopup(false)}
              setStep={setStep}
              appointmentId={selectedEvent?.id}
              petId={selectedEvent?.petId}
              ownerId={selectedEvent?.petOwnerId}
              vetId={selectedEvent?.resourceId}
            // hospitalId={hospitalId}
            />
          )}

          {step === 6 && (
            <OtherPets
              open={openPopup}
              onClose={() => setOpenPopup(false)}
              setStep={setStep}
              appointmentId={selectedEvent?.id}
              petId={selectedEvent?.petId}
              ownerId={selectedEvent?.petOwnerId}
              vetId={selectedEvent?.resourceId}
            // hospitalId={hospitalId}
            />
          )}

          {step == 7 && (
            <TreatmentPop
              open={openPopup}
              onClose={() => setOpenPopup(false)}
              appointmentId={selectedEvent?.id}
              petId={selectedEvent?.petId}
              ownerId={selectedEvent?.petOwnerId}
              vetId={selectedEvent?.resourceId}
              setStep={setStep}
            />
          )}
          {step === 'generalExamination' && selectedEvent && (
            <GeneralExamination
              open={openPopup}
              onClose={() => setOpenPopup(false)}
              setStep={setStep}
              appointmentId={selectedEvent?.id}
            />
          )}

          {step === 'diagnosisFurtherExamination' && (
            <DiagnosisFurtherExamination
              open={openPopup}
              onClose={() => setOpenPopup(false)}
              setStep={setStep}
              appointmentId={selectedEvent?.id}
            />
          )}

          {step === 'furtherExam' && (
            <FurtherExamination
              open={openPopup}
              onClose={() => setOpenPopup(false)}
              setStep={setStep}
              appointmentId={selectedEvent?.id}
            />
          )}

          {step === 'medicationPlan' && (
            <MedicationPlan
              open={openPopup}
              onClose={() => setOpenPopup(false)}
              setStep={setStep}
              appointmentId={selectedEvent?.id}
            />
          )}
          {step === 'regularAppointment' && (
            <RegularAppointments
              open={openPopup}
              onClose={() => setOpenPopup(false)}
              setStep={setStep}
              appointmentId={selectedEvent?.id}
            />
          )}
          {step === 'surgery' && (
            <Surgery
              open={openPopup}
              onClose={() => setOpenPopup(false)}
              setStep={setStep}
              appointmentId={selectedEvent?.id}
            />
          )}
          {step === 'healthRecommendations' && (
            <HealthRecommendations
              open={openPopup}
              onClose={() => setOpenPopup(false)}
              setStep={setStep}
              appointmentId={selectedEvent?.id}
            />
          )}
        </div>
      )}
    </div>
  );
};

export default ClinicSchedule;

// import React, { useEffect, useState } from 'react';
// import { Calendar, momentLocalizer } from 'react-big-calendar';
// import 'react-big-calendar/lib/css/react-big-calendar.css';
// import moment from 'moment';
// import img from '../../images/vets/robert.svg';
// import DatePicker from 'react-datepicker';
// import 'react-datepicker/dist/react-datepicker.css';
// import TreatmentPop from './treatmentPop';
// import AnamnesisTab from './AnamnesisProcess/AnamnesisTab';
// import AnamnesisProcessTab from './AnamnesisProcess/feeding';
// import Symptoms from './AnamnesisProcess/symptoms';
// import PrevDisease from './AnamnesisProcess/prevDisease';
// import OtherPets from './AnamnesisProcess/otherPets';
// import ExaminationPopup from './DiagnosisProcess/generalExamination';
// import FurtherExamination from './DiagnosisProcess/furtherExamination';
// import MedicationPlan from './TreatmentProcess/medicationPlan';
// import RegularAppointments from './TreatmentProcess/regularAppointments';
// import GeneralExamination from './DiagnosisProcess/generalExamination';
// import DiagnosisFurtherExamination from './DiagnosisProcess/diagnosisFurtherExamination';
// import { apiGET } from '../../utils/apiHelper';
// import avatar from '../../images/authentication/adminIcon.svg';
// import { useSelector } from 'react-redux';
// import Surgery from './TreatmentProcess/surgery';

// const localizer = momentLocalizer(moment);

// const ClinicSchedule = () => {
//   const [openPopup, setOpenPopup] = useState(false);
//   const [selectedEvent, setSelectedEvent] = useState(null);
//   console.log(selectedEvent, 'selectedEvent');
//   const [step, setStep] = useState(0);
//   const [resources, setResources] = useState([]);
//   const [selectedDate, setSelectedDate] = useState(new Date());
//   const user = useSelector((state) => state.auth?.user || {});
//   const hospitalId = user?.hospitalId;
//   const [events, setEvents] = useState([]);

//   useEffect(() => {
//     const dummyResources = [
//       {
//         id: 'r1',
//         title: 'John Doe',
//         imageUrl: avatar,
//       },
//       {
//         id: 'r2',
//         title: 'Jane Smith',
//         imageUrl: avatar,
//       },
//       {
//         id: 'r3',
//         title: 'Robert Johnson',
//         imageUrl: avatar,
//       },
//     ];

//     const dummyEvents = [
//       {
//         id: 1,
//         petId: 'pet1',
//         petOwnerId: 'owner1',
//         title: 'Consultation with Vet John Doe',
//         start: new Date(2025, 4, 8, 10, 0),
//         end: new Date(2025, 4, 8, 11, 0),
//         resourceId: 'r1',
//         color: '#76C7C0',
//         status: 'Completed',
//       },
//       {
//         id: 2,
//         petId: 'pet2',
//         petOwnerId: 'owner2',
//         title: 'Consultation with Vet Jane Smith',
//         start: new Date(2025, 4, 8, 10, 0),
//         end: new Date(2025, 4, 8, 11, 0),
//         resourceId: 'r2',
//         color: '#B79DFF',
//         status: 'In Treatment',
//       },
//       {
//         id: 3,
//         petId: 'pet3',
//         petOwnerId: 'owner3',
//         title: 'Consultation with Vet Robert Johnson',
//         start: new Date(2025, 4, 6, 13, 0),
//         end: new Date(2025, 4, 6, 14, 0),
//         resourceId: 'r3',
//         color: '#84E8A7',
//         status: 'Checked In',
//       },
//       {
//         id: 4,
//         petId: 'pet4',
//         petOwnerId: 'owner4',
//         title: 'Consultation with Vet John Doe',
//         start: new Date(2025, 4, 6, 15, 0),
//         end: new Date(2025, 4, 6, 16, 0),
//         resourceId: 'r1',
//         color: '#F5A623',
//         status: 'Pending',
//       },
//       {
//         id: 5,
//         petId: 'pet5',
//         petOwnerId: 'owner5',
//         title: 'Consultation with Vet Jane Smith',
//         start: new Date(2025, 4, 7, 9, 0),
//         end: new Date(2025, 4, 7, 10, 0),
//         resourceId: 'r2',
//         color: '#76C7C0',
//         status: 'Completed',
//       },
//       {
//         id: 6,
//         petId: 'pet6',
//         petOwnerId: 'owner6',
//         title: 'Consultation with Vet Robert Johnson',
//         start: new Date(2025, 4, 7, 11, 0),
//         end: new Date(2025, 4, 7, 12, 0),
//         resourceId: 'r3',
//         color: '#B79DFF',
//         status: 'In Treatment',
//       },
//     ];

//     setResources(dummyResources);
//     setEvents(dummyEvents);
//   }, [selectedDate]);

//   const handleEventClick = (event) => {
//     setSelectedEvent(event);
//     setOpenPopup(true);
//     setStep('treatmentPopup');
//   };

//   const filteredEvents = events.filter((event) => {
//     const eventDay = new Date(event.start);
//     eventDay.setHours(0, 0, 0, 0);

//     const selectedDay = new Date(selectedDate);
//     selectedDay.setHours(0, 0, 0, 0);

//     return eventDay.getTime() === selectedDay.getTime();
//   });

//   const eventStyleGetter = (event) => {
//     return {
//       style: {
//         backgroundColor: event.color,
//         color: '#fff',
//         borderRadius: '10px',
//         padding: '10px',
//         marginBottom: '10px',
//         boxShadow: '0px 4px 6px rgba(0, 0, 0, 0.2)',
//       },
//     };
//   };

//   const renderDateHeader = () => {
//     return (
//       <div className="flex justify-center items-center mb-4">
//         <span className="text-lg font-bold">
//           {selectedDate.toLocaleDateString('en-US', {
//             weekday: 'long',
//             year: 'numeric',
//             month: 'long',
//             day: 'numeric',
//           })}
//         </span>
//       </div>
//     );
//   };

//   return (
//     <div className="m-5 relative">
//       <div className="flex justify-between absolute items-center">
//         <DatePicker
//           selected={selectedDate}
//           onChange={(date) => setSelectedDate(date)}
//           dateFormat="MMMM d, yyyy"
//           className="border rounded-md p-2"
//         />
//       </div>
//       {renderDateHeader()}
//       <div className="z-0 relative">
//         <Calendar
//           resourceIdAccessor="id"
//           resourceTitleAccessor={(resource) => (
//             <div className="flex flex-col items-center p-5">
//               <img
//                 src={resource.imageUrl || avatar}
//                 alt={resource.title}
//                 className="w-20 h-20 rounded-full object-cover mb-1 shadow-lg"
//                 onError={(e) =>
//                   (e.target.src = 'https://via.placeholder.com/50')
//                 }
//               />
//               <span className="text-md font-medium text-center whitespace-nowrap">
//                 Dr. {resource.title}
//               </span>
//             </div>
//           )}
//           localizer={localizer}
//           events={events}
//           resources={resources}
//           defaultView="day"
//           views={['day']}
//           className="h-screen"
//           eventPropGetter={eventStyleGetter}
//           selectable={false}
//           resizable={false}
//           toolbar={false}
//           onSelectEvent={handleEventClick}
//           onNavigate={() => {}}
//         />
//       </div>

//       {openPopup && (
//         <div>
//           {step === 'treatmentPopup' && (
//             <TreatmentPop
//               open={openPopup}
//               onClose={() => setOpenPopup(false)}
//               appointmentId={selectedEvent?.id}
//               petId={selectedEvent?.petId}
//               ownerId={selectedEvent?.petOwnerId}
//               vetId={selectedEvent?.resourceId}
//               hospitalId={hospitalId}
//               setStep={setStep}
//             />
//           )}

//           {step === 'appointments' && (
//             <RegularAppointments
//               open={openPopup}
//               onClose={() => setOpenPopup(false)}
//               setStep={setStep}
//               appointmentId={selectedEvent?.id}
//               petId={selectedEvent?.petId}
//               ownerId={selectedEvent?.petOwnerId}
//               vetId={selectedEvent?.resourceId}
//               hospitalId={hospitalId}
//             />
//           )}

//           {step === 2 && (
//             <AnamnesisTab
//               open={openPopup}
//               onClose={() => setOpenPopup(false)}
//               setStep={setStep}
//               appointmentId={selectedEvent?.id}
//               petId={selectedEvent?.petId}
//               ownerId={selectedEvent?.petOwnerId}
//               vetId={selectedEvent?.resourceId}
//             />
//           )}

//           {step === 3 && (
//             <AnamnesisProcessTab
//               open={openPopup}
//               onClose={() => setOpenPopup(false)}
//               setStep={setStep}
//               appointmentId={selectedEvent?.id}
//             />
//           )}

//           {step === 4 && (
//             <Symptoms
//               open={openPopup}
//               onClose={() => setOpenPopup(false)}
//               setStep={setStep}
//               appointmentId={selectedEvent?.id}
//             />
//           )}

//           {step === 5 && (
//             <PrevDisease
//               open={openPopup}
//               onClose={() => setOpenPopup(false)}
//               setStep={setStep}
//               appointmentId={selectedEvent?.id}
//               petId={selectedEvent?.petId}
//               ownerId={selectedEvent?.petOwnerId}
//               vetId={selectedEvent?.resourceId}
//             />
//           )}

//           {step === 6 && (
//             <OtherPets
//               open={openPopup}
//               onClose={() => setOpenPopup(false)}
//               setStep={setStep}
//               appointmentId={selectedEvent?.id}
//               petId={selectedEvent?.petId}
//               ownerId={selectedEvent?.petOwnerId}
//               vetId={selectedEvent?.resourceId}
//             />
//           )}

//           {step == 7 && (
//             <TreatmentPop
//               open={openPopup}
//               onClose={() => setOpenPopup(false)}
//               appointmentId={selectedEvent?.id}
//               petId={selectedEvent?.petId}
//               ownerId={selectedEvent?.petOwnerId}
//               vetId={selectedEvent?.resourceId}
//               setStep={setStep}
//             />
//           )}
//           {step === 'generalExamination' && selectedEvent && (
//             <GeneralExamination
//               open={openPopup}
//               onClose={() => setOpenPopup(false)}
//               setStep={setStep}
//               appointmentId={selectedEvent}
//             />
//           )}

//           {step === 'diagnosisFurtherExamination' && (
//             <DiagnosisFurtherExamination
//               open={openPopup}
//               onClose={() => setOpenPopup(false)}
//               setStep={setStep}
//               appointmentId={selectedEvent?.id}
//             />
//           )}

//           {step === 'furtherExam' && (
//             <FurtherExamination
//               open={openPopup}
//               onClose={() => setOpenPopup(false)}
//               setStep={setStep}
//               appointmentId={selectedEvent?.id}
//             />
//           )}

//           {step === 'medicationPlan' && (
//             <MedicationPlan
//               open={openPopup}
//               onClose={() => setOpenPopup(false)}
//               setStep={setStep}
//               appointmentId={selectedEvent?.id}
//             />
//           )}
//           {step === 'regularAppointment' && (
//             <RegularAppointments
//               open={openPopup}
//               onClose={() => setOpenPopup(false)}
//               setStep={setStep}
//               appointmentId={selectedEvent?.id}
//             />
//           )}
//           {step === 'surgery' && (
//             <Surgery
//               open={openPopup}
//               onClose={() => setOpenPopup(false)}
//               setStep={setStep}
//               appointmentId={selectedEvent?.id}
//             />
//           )}
//         </div>
//       )}
//     </div>
//   );
// };

// export default ClinicSchedule;
