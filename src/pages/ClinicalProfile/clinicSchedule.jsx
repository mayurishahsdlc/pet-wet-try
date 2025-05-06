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

const ClinicSchedule = () => {
  const [openPopup, setOpenPopup] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState(null);
  console.log(selectedEvent, 'selectedEvent');
  const [step, setStep] = useState(0);
  const [resources, setResources] = useState([]);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const user = useSelector((state) => state.auth?.user || {});
  const hospitalId = user?.hospitalId;
  const [events, setEvents] = useState([]);

  useEffect(() => {
    // Using dummy data instead of API call
    const dummyResources = [
      {
        id: 'r1',
        title: 'John Doe',
        imageUrl: avatar,
      },
      {
        id: 'r2',
        title: 'Jane Smith',
        imageUrl: avatar,
      },
      {
        id: 'r3',
        title: 'Robert Johnson',
        imageUrl: avatar,
      },
    ];

    const dummyEvents = [
      {
        id: 1,
        petId: 'pet1',
        petOwnerId: 'owner1',
        title: 'Consultation with Vet John Doe',
        start: new Date(2025, 4, 6, 8, 0),
        end: new Date(2025, 4, 6, 9, 0),
        resourceId: 'r1',
        color: '#76C7C0',
        status: 'Completed',
      },
      {
        id: 2,
        petId: 'pet2',
        petOwnerId: 'owner2',
        title: 'Consultation with Vet Jane Smith',
        start: new Date(2025, 4, 6, 10, 0),
        end: new Date(2025, 4, 6, 11, 0),
        resourceId: 'r2',
        color: '#B79DFF',
        status: 'In Treatment',
      },
      {
        id: 3,
        petId: 'pet3',
        petOwnerId: 'owner3',
        title: 'Consultation with Vet Robert Johnson',
        start: new Date(2025, 4, 6, 13, 0),
        end: new Date(2025, 4, 6, 14, 0),
        resourceId: 'r3',
        color: '#84E8A7',
        status: 'Checked In',
      },
      {
        id: 4,
        petId: 'pet4',
        petOwnerId: 'owner4',
        title: 'Consultation with Vet John Doe',
        start: new Date(2025, 4, 6, 15, 0),
        end: new Date(2025, 4, 6, 16, 0),
        resourceId: 'r1',
        color: '#F5A623',
        status: 'Pending',
      },
      {
        id: 5,
        petId: 'pet5',
        petOwnerId: 'owner5',
        title: 'Consultation with Vet Jane Smith',
        start: new Date(2025, 4, 7, 9, 0),
        end: new Date(2025, 4, 7, 10, 0),
        resourceId: 'r2',
        color: '#76C7C0',
        status: 'Completed',
      },
      {
        id: 6,
        petId: 'pet6',
        petOwnerId: 'owner6',
        title: 'Consultation with Vet Robert Johnson',
        start: new Date(2025, 4, 7, 11, 0),
        end: new Date(2025, 4, 7, 12, 0),
        resourceId: 'r3',
        color: '#B79DFF',
        status: 'In Treatment',
      },
    ];

    setResources(dummyResources);
    setEvents(dummyEvents);
  }, [selectedDate]);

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
          onNavigate={() => {}}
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
            />
          )}

          {step === 3 && (
            <AnamnesisProcessTab
              open={openPopup}
              onClose={() => setOpenPopup(false)}
              setStep={setStep}
              appointmentId={selectedEvent?.id}
            />
          )}

          {step === 4 && (
            <Symptoms
              open={openPopup}
              onClose={() => setOpenPopup(false)}
              setStep={setStep}
              appointmentId={selectedEvent?.id}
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
              appointmentId={selectedEvent}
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
