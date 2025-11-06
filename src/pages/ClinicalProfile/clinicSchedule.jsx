import React, { useEffect, useState } from 'react';
import { Calendar, momentLocalizer } from 'react-big-calendar';
import withDragAndDrop from "react-big-calendar/lib/addons/dragAndDrop";
import 'react-big-calendar/lib/css/react-big-calendar.css';
import "react-big-calendar/lib/addons/dragAndDrop/styles.css";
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
import { apiGET, apiPOST } from '../../utils/apiHelper';
import avatar from '../../images/authentication/adminIcon.svg';
import { useSelector } from 'react-redux';
import Surgery from './TreatmentProcess/surgery';
import { FaRegCalendarAlt } from 'react-icons/fa';
import HealthRecommendations from './TreatmentProcess/healthRecommendations';
import { toast } from 'react-toastify';

const localizer = momentLocalizer(moment);
const DnDCalendar = withDragAndDrop(Calendar);

const customStyles = `
  .rbc-time-slot {
    height: 15px !important;
  }
  .rbc-timeslot-group {
    min-height: 30px !important;
    border-bottom: 1px solid #ddd;
  }
  .rbc-time-gutter .rbc-time-slot {
    border-bottom: 1px solid #f0f0f0;
  }
  .rbc-time-gutter .rbc-timeslot-group {
    border-bottom: 1px solid #ddd;
  }
  .rbc-day-slot .rbc-time-slot {
    border-top: 1px solid #f0f0f0;
  }
  .clinic-header {
    background: transparent;
    color: black;
    padding: 20px;
    text-align: center;
    border-radius: 15px;
    margin-bottom: 20px;
  }
  .vet-resource-header {
    background-color: white !important;
    border: none !important;
    padding: 15px !important;
    box-shadow: none !important;
  }
  .rbc-resource-header {
    background-color: white !important;
    border: none !important;
  }
  .appointment-tile {
    border-radius: 12px !important;
    padding: 8px 12px !important;
    margin: 2px !important;
    min-height: 40px !important;
    box-shadow: 0px 4px 6px rgba(0, 0, 0, 0.15) !important;
    transition: all 0.3s ease !important;
    cursor: pointer !important;
    position: relative !important;
    overflow: hidden !important;
  }
  .appointment-tile:hover {
    transform: translateY(-2px) !important;
    box-shadow: 0px 6px 12px rgba(0, 0, 0, 0.2) !important;
  }
  .status-indicator {
    width: 10px !important;
    height: 10px !important;
    border-radius: 50% !important;
    display: inline-block !important;
    margin-right: 8px !important;
    flex: 0 0 10px !important;
    border: 2px solid rgba(255, 255, 255, 0.3) !important;
    box-shadow: 0 0 4px rgba(0, 0, 0, 0.2) !important;
  }
  .appointment-content {
    display: flex !important;
    align-items: center !important;
    justify-content: flex-start !important;
    height: 100% !important;
    color: white !important;
    font-weight: 500 !important;
  }
  .appointment-text {
    flex: 1 !important;
    min-width: 0 !important;
    display: flex !important;
    flex-direction: column !important;
    justify-content: center !important;
  }
  .appointment-time {
    font-size: 12px !important;
    font-weight: 700 !important;
    line-height: 1.2 !important;
    margin-bottom: 2px !important;
    text-shadow: 0 1px 2px rgba(0, 0, 0, 0.1) !important;
  }
  .appointment-owner {
    font-size: 11px !important;
    font-weight: 500 !important;
    line-height: 1.2 !important;
    opacity: 0.95 !important;
    overflow: hidden !important;
    text-overflow: ellipsis !important;
    white-space: nowrap !important;
    text-shadow: 0 1px 2px rgba(0, 0, 0, 0.1) !important;
  }
`;

const ClinicSchedule = () => {
  const [openPopup, setOpenPopup] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [step, setStep] = useState(0);
  const [resources, setResources] = useState([]);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const user = useSelector((state) => state.auth?.user || {});
  const hospitalId = user?.hospitalId || user?.hospitalDetails?._id;
  const [isFocused, setIsFocused] = useState(false);
  const [clinicDetails, setClinicDetails] = useState(null);
  const [treatmentResponse, setTreatmentResponse] = useState(null);
console.log(treatmentResponse, "treatmentResponsegfggg")

  const clinicInfo = {
    name: clinicDetails?.hospitalName,
    logo: clinicDetails?.profileImage || avatar
  };

  const getClinicDetailsById = async (hospitalId) => {
    try {
      const response = await apiGET(`/vet/get-clinic-details/${hospitalId}`);
      if (response?.status === 200) {
        setClinicDetails(response.data.data);
      } else {
        console.log('Something went wrong');
      }
    } catch (error) {
      console.error(error);
    }
  };

  console.log(user);


  useEffect(() => {
    if (user?.hospitalId) {
      getClinicDetailsById(user.hospitalId);
    }
  }, [user?.hospitalId]);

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
      petOwnerName: 'John Smith',
      appointmentDateTime: new Date(2025, 4, 6, 8, 0),
    },
    {
      id: 2,
      title: 'Dr. Stranger - Grooming',
      start: new Date(2025, 3, 15, 12, 0),
      end: new Date(2025, 3, 15, 13, 0),
      resourceId: 'r1',
      color: 'blue',
      status: 'Completed',
      statusColor: 'green',
      petOwnerName: 'Jane Doe',
      appointmentDateTime: new Date(2025, 3, 15, 12, 0),
    },
    {
      id: 3,
      title: 'Dr. Stranger - Grooming',
      start: new Date(2025, 3, 15, 11, 0),
      end: new Date(2025, 3, 15, 12, 0),
      resourceId: 'r1',
      color: 'blue',
      status: 'Pending',
      statusColor: 'orange',
      petOwnerName: 'Mike Johnson',
      appointmentDateTime: new Date(2025, 3, 15, 11, 0),
    },
  ]);

  useEffect(() => {
    const styleSheet = document.createElement("style");
    styleSheet.type = "text/css";
    styleSheet.innerText = customStyles;
    document.head.appendChild(styleSheet);

    return () => {
      if (document.head.contains(styleSheet)) {
        document.head.removeChild(styleSheet);
      }
    };
  }, []);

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

    if (hospitalId) fetchData();
  }, [selectedDate, hospitalId]);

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
            start.getFullYear(),
            start.getMonth(),
            start.getDate(),
            start.getHours(),
            start.getMinutes(),
            start.getSeconds(),
            start.getMilliseconds(),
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

        events.push({
          id: appointment._id,
          petId: appointment.petId,
          petOwnerId: appointment.petOwnerId,
          petOwnerName: appointment.petOwnerName || "Pet Owner",
          title: `${moment(startDate).format('HH:mm')} - ${appointment.petOwnerName || "Pet Owner"}`,
          start: startDate,
          end: endDate,
          resourceId: vet.vetId,
          color: getTaskColor(appointment.status),
          status: appointment.status,
          appointmentDateTime: startDate,
        });
      });
    });

    return { events, resources };
  };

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

  const getStatusIndicatorColor = (status) => {
    switch (status) {
      case 'Completed':
        return '#4CAF50';
      case 'In Treatment':
        return '#9C27B0';
      case 'Checked In':
        return '#2196F3';
      case 'Pending':
        return '#FF9800';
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
        borderRadius: '12px',
        padding: '8px 12px',
        marginBottom: '4px',
        marginLeft: '2px',
        marginRight: '2px',
        minHeight: '40px',
        boxShadow: '0px 4px 6px rgba(0, 0, 0, 0.15)',
        border: 'none',
        fontSize: '12px',
        lineHeight: '1.3',
        transition: 'all 0.3s ease',
        cursor: 'pointer',
        position: 'relative',
        overflow: 'hidden',
      },
      className: 'appointment-tile',
    };
  };

  const handleEventDrop = async ({ event, start, end, resourceId, isAllDay }) => {
    const updatedEvent = {
      ...event,
      start,
      end,
      resourceId,
      allDay: isAllDay,
    };

    setEvents((prevEvents) =>
      prevEvents.map((e) => (e.id === event.id ? updatedEvent : e))
    );

    try {
      const res = await apiPOST(`/doctor-appointment/update-appointment/${event.id}`, {
        appointmentDateTime: start,
        appointmentEndDateTime: end,
        vetId: resourceId,
      });

      if (res?.status) {
        toast.success("Appointment updated successfully!");
      } else {
        toast.error(res?.message || "Failed to update appointment");
      }
    } catch (error) {
      console.error("Error updating appointment:", error);
      toast.error("Something went wrong while updating appointment");
    }
  };

  const CustomEvent = ({ event }) => {
    return (
      <div className="appointment-content">
        <span
          className="status-indicator"
          style={{
            backgroundColor: getStatusIndicatorColor(event.status),
            border: '2px solid rgba(255, 255, 255, 0.3)',
            boxShadow: '0 0 4px rgba(0, 0, 0, 0.2)'
          }}
        />
        <div className="appointment-text">
          <div className="appointment-time">
            {moment(event.start).format("HH:mm")}
          </div>
          <div className="appointment-owner">
            {event.petOwnerName || "Pet Owner"}
          </div>
        </div>
      </div>
    );
  };

  const formats = {
    timeGutterFormat: 'HH:mm',
    dayHeaderFormat: 'dddd, DD MMMM',
    eventTimeRangeFormat: ({ start, end }) => {
      return `${moment(start).format('HH:mm')} - ${moment(end).format('HH:mm')}`;
    },
  };

  const renderDateHeader = () => {
    return (
      <div className="flex justify-center items-center mb-4 px-2 sm:px-4">
        <span className="text-base sm:text-lg md:text-xl font-bold text-center break-words">
          {selectedDate.toLocaleDateString('en-GB', {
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
      <div className="clinic-header flex flex-col justify-center items-center">
        <img
          src={ user?.hospitalDetails?.profileImage || clinicInfo?.logo || avatar}
          alt="Clinic Logo"
          className="w-20 h-20 rounded-full object-cover mb-3 border-4 border-white shadow-lg"
          onError={(e) => (e.target.src = avatar)}
        />
        <h1 className="text-2xl md:text-2xl font-bold text-center">
          {clinicInfo.name || user?.hospitalDetails?.hospitalName}
        </h1>
      </div>

      <div className="flex flex-wrap sm:justify-between w-full sm:absolute items-center">
        <div
          className={`relative w-fit border rounded-md p-2 flex items-center transition-colors duration-200 ${isFocused ? 'border-secondary2' : 'border-gray-300'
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
        <DnDCalendar
          resourceIdAccessor="id"
          components={{
            event: CustomEvent,
            resourceHeader: ({ resource }) => (
              <div className="vet-resource-header flex flex-col items-center p-3 sm:p-5 bg-white">
                <img
                  src={resource.imageUrl || avatar}
                  alt={resource.firstName}
                  className="sm:w-20 sm:h-20 w-10 h-10 rounded-full object-contain mb-1 shadow-lg"
                  onError={(e) => (e.target.src = avatar)}
                />
                <span className="text-sm sm:text-md font-medium text-center whitespace-nowrap">
                  Dr. {resource.surName} {resource.firstName}
                </span>
              </div>
            ),
          }}
          localizer={localizer}
          events={events}
          resources={resources}
          defaultView="day"
          views={['day']}
          step={30}         
          timeslots={1}      
          min={new Date(1970, 1, 1, 7, 0, 0)}
          max={new Date(1970, 1, 1, 20, 0, 0)}
          formats={formats}  
          culture="en-GB"  
          className="h-screen"
          eventPropGetter={eventStyleGetter}
          selectable={true}
          resizable={true}
          toolbar={false}
          onSelectEvent={handleEventClick}
          onNavigate={() => { }}
          onEventDrop={handleEventDrop}
          onEventResize={handleEventDrop}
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
               setTreatmentResponse={setTreatmentResponse}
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
              treatmentResponse={treatmentResponse}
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
              petId={selectedEvent?.petId}
              ownerId={selectedEvent?.petOwnerId}
              vetId={selectedEvent?.resourceId}
               treatmentResponse={treatmentResponse}
            />
          )}

          {step === 4 && (
            <Symptoms
              open={openPopup}
              onClose={() => setOpenPopup(false)}
              setStep={setStep}
              appointmentId={selectedEvent?.id}
              ownerId={selectedEvent?.petOwnerId}
              vetId={selectedEvent?.resourceId}
              hospitalId={hospitalId}
              petId={selectedEvent?.petId}
               treatmentResponse={treatmentResponse}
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
               treatmentResponse={treatmentResponse}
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
               treatmentResponse={treatmentResponse}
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
              petId={selectedEvent?.petId}
              ownerId={selectedEvent?.petOwnerId}
              vetId={selectedEvent?.resourceId}
               treatmentResponse={treatmentResponse}
            />
          )}

          {step === 'diagnosisFurtherExamination' && (
            <DiagnosisFurtherExamination
              open={openPopup}
              onClose={() => setOpenPopup(false)}
              setStep={setStep}
              appointmentId={selectedEvent?.id}
              petId={selectedEvent?.petId}
              ownerId={selectedEvent?.petOwnerId}
              vetId={selectedEvent?.resourceId}
               treatmentResponse={treatmentResponse}
            />
          )}

          {step === 'furtherExam' && (
            <FurtherExamination
              open={openPopup}
              onClose={() => setOpenPopup(false)}
              setStep={setStep}
              appointmentId={selectedEvent?.id}
              petId={selectedEvent?.petId}
              ownerId={selectedEvent?.petOwnerId}
              vetId={selectedEvent?.resourceId}
               treatmentResponse={treatmentResponse}
            />
          )}

          {step === 'medicationPlan' && (
            <MedicationPlan
              open={openPopup}
              onClose={() => setOpenPopup(false)}
              setStep={setStep}
              appointmentId={selectedEvent?.id}
              petId={selectedEvent?.petId}
              ownerId={selectedEvent?.petOwnerId}
              vetId={selectedEvent?.resourceId}
               treatmentResponse={treatmentResponse}
            />
          )}

          {step === 'regularAppointment' && (
            <RegularAppointments
              open={openPopup}
              onClose={() => setOpenPopup(false)}
              setStep={setStep}
              appointmentId={selectedEvent?.id}
              petId={selectedEvent?.petId}
              ownerId={selectedEvent?.petOwnerId}
              vetId={selectedEvent?.resourceId}
               treatmentResponse={treatmentResponse}
            />
          )}

          {step === 'surgery' && (
            <Surgery
              open={openPopup}
              onClose={() => setOpenPopup(false)}
              setStep={setStep}
              appointmentId={selectedEvent?.id}
              petId={selectedEvent?.petId}
              ownerId={selectedEvent?.petOwnerId}
              vetId={selectedEvent?.resourceId}
               treatmentResponse={treatmentResponse}
            />
          )}

          {step === 'healthRecommendations' && (
            <HealthRecommendations
              open={openPopup}
              onClose={() => setOpenPopup(false)}
              setStep={setStep}
              appointmentId={selectedEvent?.id}
              petId={selectedEvent?.petId}
              ownerId={selectedEvent?.petOwnerId}
              vetId={selectedEvent?.resourceId}
               treatmentResponse={treatmentResponse}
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
