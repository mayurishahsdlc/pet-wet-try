import React, { useEffect, useState } from 'react';
import { Calendar, momentLocalizer } from 'react-big-calendar';
import 'react-big-calendar/lib/css/react-big-calendar.css';
import moment from 'moment';
import img from '../../images/vets/robert.svg';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import TreatmentPop from './treatmentPop';
import AnamnesisTab from './AnamnesisProcess/AnamnesisTab';
import AnamnesisProcessTab from './AnamnesisProcess/anamnesisProcessTab';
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

const localizer = momentLocalizer(moment);

const handleSelectEvent = (event) => {
  setSelectedEvent(event);
  setStep('generalExamination');
  setOpenPopup(true);           // Open the popup/modal
};


const ClinicSchedule = () => {
  const [openPopup, setOpenPopup] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [step, setStep] = useState(0);
  // const [resources, setResources] = useState([]);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const user = useSelector((state) => state.auth?.user || {});
  const hospitalId = user?.hospitalId;
  const [events, setEvents] = useState([
    {
      id: 1,
      title: 'Dr. Stranger - Grooming',
      start: new Date(2025, 4, 5, 8, 0),
      end: new Date(2025, 4, 5, 9),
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

  // useEffect(() => {
  //   const fetchData = async () => {
  //     const dateToFetch = selectedDate || new Date();
  //     const formattedDate = moment(dateToFetch).format('YYYY-MM-DD');
  //     const response = await apiGET(
  //       `/doctor-appointment/get-all-appointments-slots/${hospitalId}?date=${formattedDate}`,
  //     );
  //     try {
  //       if (response.status === 200) {
  //         const formattedData = formatData(response.data.data.data);
  //         setEvents(formattedData.events);
  //         setResources(formattedData.resources);
  //       }
  //     } catch (error) {
  //       console.error('Error fetching data:', error);
  //     }
  //   };

  //   fetchData();
  // }, [selectedDate]);

  const formatData = (data) => {
    const events = [];
    const resources = [];

    data.forEach((vet) => {
      resources.push({
        id: vet.vetId,
        title: vet.vetName,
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
          title: `Consultation with Vet ${vet.vetName}`,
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

  // console.log('Formatted Data resource:', events);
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
  return (
    <div className="m-5 relative">
      <div className="flex justify-between absolute items-center">
        <DatePicker
          selected={selectedDate}
          onChange={(date) => setSelectedDate(date)}
          dateFormat="MMMM d, yyyy"
          className="border rounded-md p-2"
        />
      </div>
      {renderDateHeader()}
      <div className="z-0 relative">
        <Calendar
          resourceIdAccessor="id"
          resourceTitleAccessor={(resource) => (
            <div className="flex flex-col items-center p-5">
              <img
                src={resource.imageUrl || avatar}
                alt={resource.title}
                className="w-20 h-20 rounded-full object-cover mb-1 shadow-lg"
                onError={(e) =>
                  (e.target.src = 'https://via.placeholder.com/50')
                }
              />
              <span className="text-md font-medium text-center whitespace-nowrap">
                Dr. {resource.title}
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
        </div>
      )}
    </div>
  );
};

export default ClinicSchedule;
