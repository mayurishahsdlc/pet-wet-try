import React, { useState } from 'react';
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

const localizer = momentLocalizer(moment);

const ClinicSchedule = () => {
  const [openPopup, setOpenPopup] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [step, setStep] = useState(0)
  const [events, setEvents] = useState([
    {
      id: 1,
      title: 'Dr. Stranger - Grooming',
      start: new Date(2025, 3, 25, 8, 0),
      end: new Date(2025, 3, 25, 9),
      resourceId: 'r1',
      color: 'blue',
      status: 'Completed',
      statusColor: 'green',
    },
    {
      id: 2,
      title: 'Dr. Stranger - Grooming',
      start: new Date(2025, 3, 23, 12, 0),
      end: new Date(2025, 3, 23, 1, 0),
      resourceId: 'r1',
      color: 'blue',
      status: 'Completed',
      statusColor: 'green',
    },
    {
      id: 3,
      title: 'Dr. Stranger - Grooming',
      start: new Date(2025, 3, 23, 11, 0),
      end: new Date(2025, 3, 23, 12, 0),
      resourceId: 'r1',
      color: 'blue',
      status: 'Completed',
      statusColor: 'green',
    },
    {
      id: 4,
      title: 'Dr. Stranger - Grooming',
      start: new Date(2025, 3, 23, 9, 0),
      end: new Date(2025, 3, 23, 10, 0),
      resourceId: 'r1',
      color: 'blue',
      status: 'Completed',
      statusColor: 'green',
    },
    {
      id: 5,
      title: 'Dr. Stranger - Grooming',
      start: new Date(2025, 3, 23, 10, 0),
      end: new Date(2025, 3, 23, 11, 0),
      resourceId: 'r1',
      color: 'blue',
    },
    {
      id: 6,
      title: 'Dr. Stranger - Grooming',
      start: new Date(2025, 3, 23, 10, 0),
      end: new Date(2025, 3, 23, 11, 0),
      resourceId: 'r1',
      color: 'blue',
    },
    {
      id: 7,
      title: 'Consultation',
      start: new Date(2025, 3, 23, 0, 0),
      end: new Date(2025, 3, 23, 1, 0),
      resourceId: 'r2',
      color: 'orange',
    },
    {
      id: 8,
      title: 'Consultation',
      start: new Date(2025, 3, 23, 1, 0),
      end: new Date(2025, 3, 23, 2, 0),
      resourceId: 'r2',
      color: 'orange',
    },
    {
      id: 9,
      title: 'Consultation',
      start: new Date(2025, 3, 23, 2, 0),
      end: new Date(2025, 3, 23, 3, 0),
      resourceId: 'r2',
      color: 'orange',
    },
    {
      id: 10,
      title: 'Consultation',
      start: new Date(2025, 3, 23, 3, 0),
      end: new Date(2025, 3, 23, 4, 0),
      resourceId: 'r2',
      color: 'orange',
    },
    {
      id: 11,
      title: 'Consultation',
      start: new Date(2025, 3, 23, 4, 0),
      end: new Date(2025, 3, 23, 5, 0),
      resourceId: 'r2',
      color: 'orange',
    },
    {
      id: 12,
      title: 'Dr. Stranger - Surgery',
      start: new Date(2025, 3, 23, 5, 0),
      end: new Date(2025, 3, 23, 6, 0),
      resourceId: 'r3',
      color: 'green',
    },
    {
      id: 13,
      title: 'Dr. Stranger - Surgery',
      start: new Date(2025, 3, 23, 6, 0),
      end: new Date(2025, 3, 23, 7, 0),
      resourceId: 'r3',
      color: 'green',
    },
    {
      id: 14,
      title: 'Dr. Stranger - Surgery',
      start: new Date(2025, 3, 23, 7, 0),
      end: new Date(2025, 3, 23, 8, 0),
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

  const handleEventClick = (event) => {
    console.log("sdjkhfgjsdhb");

    setSelectedEvent(event); // Store the clicked event
    setOpenPopup(true); // Open the popup
    setStep(1)
  };

  const filteredEvents = events.filter((event) => {
    const startDate = new Date(event.start);
    const endDate = new Date(event.end);
    const selected = new Date(selectedDate);

    selected.setHours(0, 0, 0, 0);
    startDate.setHours(0, 0, 0, 0);
    endDate.setHours(0, 0, 0, 0);

    return (
      startDate.getTime() === selected.getTime() ||
      endDate.getTime() === selected.getTime() ||
      (startDate < selected && endDate > selected)
    );
  });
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
          onSelectEvent={handleEventClick}
          onNavigate={() => { }}
        />
      </div>
      {/* {openPopup && (
        // <TreatmentPop
        //   open={openPopup}
        //   onClose={() => setOpenPopup(false)}
        //   clinicPetId={1}
        //   fitPezPetId={1}
        //   fitPezUserId={2}
        //   eventData={selectedEvent}
        // />
        <div></div>
        // <RegularAppointments
        //   open={openPopup}
        //   onClose={() => setOpenPopup(false)}
        // />

        // <AnamnesisTab open={openPopup} onClose={() => setOpenPopup(false)} />
        // <AnamnesisProcessTab
        //   open={openPopup}
        //   onClose={() => setOpenPopup(false)}
        // />
        // <Symptoms open={openPopup} onClose={() => setOpenPopup(false)} />
        // <PrevDisease open={openPopup} onClose={() => setOpenPopup(false)} />
        // <OtherPets open={openPopup} onClose={() => setOpenPopup(false)} />
        // <GeneralExamination
        //   open={openPopup}
        //   onClose={() => setOpenPopup(false)}
        // />
        // <FurtherExamination
        //   open={openPopup}
        //   onClose={() => setOpenPopup(false)}
        // />
        // <MedicationPlan open={openPopup} onClose={() => setOpenPopup(false)} />
    
        
      )} */}

      {openPopup && (
        <div>
          {step === 0 && (
            <TreatmentPop
              open={openPopup}
              onClose={() => setOpenPopup(false)}
              clinicPetId={1}
              fitPezPetId={1}
              fitPezUserId={2}
              eventData={selectedEvent}
              setStep={setStep}
            />
          )}

          {step === "appointments" && (
            <RegularAppointments
              open={openPopup}
              onClose={() => setOpenPopup(false)}
              setStep={setStep}
            />
          )}

          {step === 2 && (
            <AnamnesisTab
              open={openPopup}
              onClose={() => setOpenPopup(false)}
              setStep={setStep}
            />
          )}

          {step === 3 && (
            <AnamnesisProcessTab
              open={openPopup}
              onClose={() => setOpenPopup(false)}
              setStep={setStep}
            />
          )}

          {step === 4 && (
            <Symptoms
              open={openPopup}
              onClose={() => setOpenPopup(false)}
              setStep={setStep}
            />
          )}

          {step === 5 && (
            <PrevDisease
              open={openPopup}
              onClose={() => setOpenPopup(false)}
              setStep={setStep}
            />
          )}

          {step === 6 && (
            <OtherPets
              open={openPopup}
              onClose={() => setOpenPopup(false)}
              setStep={setStep}
            />
          )}

          {step === 1 && (
            <GeneralExamination
              open={openPopup}
              onClose={() => setOpenPopup(false)}
              setStep={setStep}
            />
          )}

          {step === "furtherExam" && (
            <FurtherExamination
              open={openPopup}
              onClose={() => setOpenPopup(false)}
              setStep={setStep}
            />
          )}

          {step === "medicationPlan" && (
            <MedicationPlan
              open={openPopup}
              onClose={() => setOpenPopup(false)}
              setStep={setStep}
            />
          )}
        </div>

      )}
    </div>
  );
};

export default ClinicSchedule;
