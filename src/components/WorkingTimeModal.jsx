import React, { useEffect, useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Switch,
  Button,
  TextField,
  IconButton,
} from "@mui/material";
import { TimePicker } from "@mui/x-date-pickers/TimePicker";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { AddCircle, RemoveCircle } from "@mui/icons-material";

const weekdays = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

const defaultTimeRange = () => ({
  startTime: new Date(),
  endTime: new Date(),
});

const defaultWeeklySchedule = {
  Monday: [],
  Tuesday: [],
  Wednesday: [],
  Thursday: [],
  Friday: [],
  Saturday: [],
  Sunday: [],
};

const WorkingTimeModal = ({ open, onClose, type, value, onChange }) => {

  console.log(value);


  const [active, setActive] = useState(value?.active || false);
  const [weeklySchedule, setWeeklySchedule] = useState(defaultWeeklySchedule);

  useEffect(() => {
    setActive(value?.active || false);

    if (value?.weeklySchedule) {
      const convertedSchedule = {};
      for (const day of weekdays) {
        const daySlots = value.weeklySchedule[day] || [];
        convertedSchedule[day] = daySlots.map(slot => ({
          startTime: new Date(slot.startTime),
          endTime: new Date(slot.endTime),
        }));
      }
      setWeeklySchedule(convertedSchedule);
    } else {
      setWeeklySchedule(defaultWeeklySchedule);
    }
  }, [value]);


  const handleAddTimeRange = (day) => {
    const updatedDay = [...(weeklySchedule[day] || []), defaultTimeRange()];
    setWeeklySchedule({
      ...weeklySchedule,
      [day]: updatedDay,
    });
  };

  const handleRemoveTimeRange = (day, index) => {
    const updatedDay = weeklySchedule[day].filter((_, i) => i !== index);
    setWeeklySchedule({
      ...weeklySchedule,
      [day]: updatedDay,
    });
  };

  const handleTimeChange = (day, index, key, value) => {
    const updatedDay = weeklySchedule[day].map((range, i) =>
      i === index ? { ...range, [key]: value } : range
    );
    setWeeklySchedule({
      ...weeklySchedule,
      [day]: updatedDay,
    });
  };

  const handleSave = () => {
    onChange(type, {
      active,
      weeklySchedule,
    });
    onClose();
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
      <DialogTitle>
        {type === "regularDaysWorkingHrs"
          ? "Regular Working Times"
          : "Certain Days Working Times"}
      </DialogTitle>
      <DialogContent className="space-y-4">
        <div className="flex items-center gap-3">
          <Switch
            checked={active}
            onChange={() => setActive(!active)}
            sx={{
              '& .MuiSwitch-switchBase.Mui-checked': {
                color: '#30d5c8',
              },
              '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': {
                backgroundColor: '#30d5c8',
              },
            }}
          />

          <span>{active ? "Schedule is active and bookable" : "Schedule is inactive"}</span>
        </div>

        <LocalizationProvider dateAdapter={AdapterDateFns}>
          <div className="space-y-6 mt-4">
            {weekdays.map((day) => (
              <div key={day} className="border rounded-lg p-4">
                <div className="flex justify-between items-center mb-2">
                  <strong>{day}</strong>
                  <Button
                    onClick={() => handleAddTimeRange(day)}
                    size="small"
                    startIcon={<AddCircle />}
                    sx={{
                      backgroundColor: '#30d5c8',
                      borderRadius: "10px",
                      padding: "4px 10px 3px 10px",
                      color: 'white',
                      '&:hover': {
                        backgroundColor: '#30d5c8',
                      },
                    }}
                  >
                    Add Time
                  </Button>
                </div>

                {weeklySchedule?.[day]?.length === 0 && (
                  <p className="text-sm text-gray-500">No working hours</p>
                )}

                {weeklySchedule[day]?.map((range, index) => (
                  <div key={index} className="flex items-center gap-4 mb-2">
                    <TimePicker
                      label="From"
                      ampm={false}
                      value={range.startTime}
                      onChange={(value) =>
                        handleTimeChange(day, index, "startTime", value)
                      }
                      renderInput={(params) => <TextField {...params} size="small" />}
                    />
                    <TimePicker
                      label="To"
                      ampm={false}
                      value={range.endTime}
                      minTime={range.startTime}
                      onChange={(value) =>
                        handleTimeChange(day, index, "endTime", value)
                      }
                      renderInput={(params) => <TextField {...params} size="small" />}
                    />

                    <IconButton
                      onClick={() => handleRemoveTimeRange(day, index)}
                      size="small"
                      color="error"
                    >
                      <RemoveCircle />
                    </IconButton>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </LocalizationProvider>
      </DialogContent>

      <DialogActions>
        <Button
          onClick={onClose}
          sx={{
            backgroundColor: '#edf1f5',
            borderRadius: "10px",
            padding: "6px 20px 6px 20px",
            color: 'gray',
            '&:hover': {
              backgroundColor: '#edf1f5',
            },
          }}
        >
          Cancel
        </Button>

        <Button
          onClick={handleSave}
          variant="contained"
          sx={{
            backgroundColor: '#30d5c8',
            borderRadius: "10px",
            padding: "6px 20px 6px 20px",
            color: 'white',
            '&:hover': {
              backgroundColor: '#30d5c8',
            },
          }}
        >
          Save
        </Button>

      </DialogActions>
    </Dialog>
  );
};

export default WorkingTimeModal;



// import React, { useState } from "react";
// import {
//   Dialog,
//   DialogTitle,
//   DialogContent,
//   DialogActions,
//   Switch,
//   Button,
//   TextField,
//   IconButton,
// } from "@mui/material";
// import { TimePicker } from "@mui/x-date-pickers/TimePicker";
// import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
// import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
// import { AddCircle, RemoveCircle } from "@mui/icons-material";

// const weekdays = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

// const defaultTimeRange = () => ({
//   from: '09:00',
//   to: '17:00'
// });

// const defaultWeeklySchedule = {
//   Monday: [],
//   Tuesday: [],
//   Wednesday: [],
//   Thursday: [],
//   Friday: [],
//   Saturday: [],
//   Sunday: [],
// };

// const WorkingTimeModal = ({ open, onClose, type, value, onChange }) => {
//   const [active, setActive] = useState(value?.active || false);
//   const [weeklySchedule, setWeeklySchedule] = useState(
//     value?.weeklySchedule || defaultWeeklySchedule
//   );

//   useEffect(() => {
//     setActive(value?.active || false);
//     setWeeklySchedule(value?.weeklySchedule || defaultWeeklySchedule);
//   }, [value]);

//   const handleSave = () => {
//     onChange(type, {
//       active,
//       weeklySchedule
//     });
//     onClose();
//   };

//   return (
//     <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
//       <DialogTitle>Create New Working Times</DialogTitle>
//       <DialogContent className="space-y-4">
//         <Switch
//           checked={workingTime?.active}
//           onChange={() => handleToggleActive()}
//           color="primary"
//         />
//         <span>{workingTime?.active ? "Schedule is active and bookable" : "Schedule is inactive"}</span>

//         <LocalizationProvider dateAdapter={AdapterDateFns}>
//           <div className="space-y-6 mt-4">
//             {weekdays.map((day) => (
//               <div key={day} className="border rounded-lg p-4">
//                 <div className="flex justify-between items-center mb-2">
//                   <strong>{day}</strong>
//                   <Button onClick={() => handleAddTimeRange(day)} size="small">
//                     Add Time
//                   </Button>
//                 </div>

//                 {workingTime?.weeklySchedule[day].length === 0 && (
//                   <p className="text-sm text-gray-500">No working hours</p>
//                 )}

//                 {Array.isArray(workingTime?.weeklySchedule?.[day]) &&
//                   workingTime.weeklySchedule[day].map((range, index) => (
//                     <div key={index} className="flex items-center gap-4 mb-2">
//                       <TimePicker
//                         label="From"
//                         ampm={false}
//                         value={range.startTime}
//                         onChange={(value) =>
//                           handleTimeChange(day, index, "startTime", value)
//                         }
//                         renderInput={(params) => (
//                           <TextField {...params} size="small" />
//                         )}
//                       />
//                       <TimePicker
//                         label="To"
//                         ampm={false}
//                         value={range.endTime}
//                         onChange={(value) =>
//                           handleTimeChange(day, index, "endTime", value)
//                         }
//                         renderInput={(params) => (
//                           <TextField {...params} size="small" />
//                         )}
//                       />
//                       <IconButton
//                         onClick={() => handleRemoveTimeRange(day, index)}
//                         size="small"
//                         color="error"
//                       >
//                         <RemoveCircle />
//                       </IconButton>
//                     </div>
//                   ))}
//               </div>
//             ))}
//           </div>
//         </LocalizationProvider>
//       </DialogContent>

//       <DialogActions>
//         <Button onClick={onClose} color="error">
//           Cancel
//         </Button>
//         <Button onClick={handleSave} variant="contained">
//           Save
//         </Button>
//       </DialogActions>
//     </Dialog>
//   );
// };

// export default WorkingTimeModal;
