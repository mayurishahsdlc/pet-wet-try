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
  const [active, setActive] = useState(value?.active || false);
  const [weeklySchedule, setWeeklySchedule] = useState(defaultWeeklySchedule);

  const [useDefaultTime, setUseDefaultTime] = useState(false);
  const [defaultStartTime, setDefaultStartTime] = useState(new Date());
  const [defaultEndTime, setDefaultEndTime] = useState(new Date());
  const [selectedDefaultDays, setSelectedDefaultDays] = useState([]);
  const [unavailableDays, setUnavailableDays] = useState([]);

  useEffect(() => {
    setActive(value?.active || false);

    if (value?.weeklySchedule) {
      const convertedSchedule = {};
      for (const day of weekdays) {
        const daySlots = value.weeklySchedule[day] || [];
        convertedSchedule[day] = daySlots.map((slot) => ({
          startTime: new Date(slot.startTime),
          endTime: new Date(slot.endTime),
        }));
      }
      setWeeklySchedule(convertedSchedule);
    } else {
      setWeeklySchedule(defaultWeeklySchedule);
    }
  }, [value]);

  useEffect(() => {
    if (useDefaultTime && selectedDefaultDays.length > 0) {
      const updatedSchedule = { ...weeklySchedule };
      selectedDefaultDays.forEach((day) => {
        if (!unavailableDays.includes(day)) {
          updatedSchedule[day] = [
            {
              startTime: defaultStartTime,
              endTime: defaultEndTime,
            },
          ];
        }
      });
      setWeeklySchedule(updatedSchedule);
    }
  }, [useDefaultTime, defaultStartTime, defaultEndTime, selectedDefaultDays]);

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

        <LocalizationProvider dateAdapter={AdapterDateFns}>
          <div className="border rounded-lg p-4 bg-[#f9f9f9] space-y-3">
            <div className="flex items-center gap-3">
              <Switch
                checked={active}
                onChange={() => setActive(!active)}
                sx={{
                  "& .MuiSwitch-switchBase.Mui-checked": {
                    color: "#30d5c8",
                  },
                  "& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track": {
                    backgroundColor: "#30d5c8",
                  },
                }}
              />
              <span>{active ? "Schedule is active and bookable" : "Schedule is inactive"}</span>
            </div>
            <div className="flex items-center gap-3">
              <Switch
                checked={useDefaultTime}
                onChange={() => setUseDefaultTime(!useDefaultTime)}
                sx={{
                  "& .MuiSwitch-switchBase.Mui-checked": {
                    color: "#30d5c8",
                  },
                  "& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track": {
                    backgroundColor: "#30d5c8",
                  },
                }}
              />
              <span>Use default time for selected days</span>
            </div>

            {useDefaultTime && (
              <div className="flex flex-col gap-6">
                
                <div className="flex flex-wrap gap-2">
                  {weekdays.map((day) => (
                    <Button
                      key={day}
                      variant={selectedDefaultDays.includes(day) ? "contained" : "outlined"}
                      onClick={() => {
                        if (selectedDefaultDays.includes(day)) {
                          setSelectedDefaultDays(selectedDefaultDays.filter((d) => d !== day));
                        } else {
                          setSelectedDefaultDays([...selectedDefaultDays, day]);
                        }
                      }}
                      sx={{
                        backgroundColor: selectedDefaultDays.includes(day) ? "#30d5c8" : undefined,
                        color: selectedDefaultDays.includes(day) ? "#fff" : "#30d5c8",
                        borderColor: "#30d5c8",
                        borderRadius: "20px",
                        textTransform: "none",
                        padding: "4px 12px",
                        fontSize: "13px",
                      }}
                    >
                      {day}
                    </Button>
                  ))}
                </div>

                <div className="flex items-center gap-4">
                  <TimePicker
                    label="Default From"
                    ampm={false}
                    value={defaultStartTime}
                    onChange={(val) => setDefaultStartTime(val)}
                    renderInput={(params) => <TextField {...params} size="small" />}
                  />
                  <TimePicker
                    label="Default To"
                    ampm={false}
                    value={defaultEndTime}
                    minTime={defaultStartTime}
                    onChange={(val) => setDefaultEndTime(val)}
                    renderInput={(params) => <TextField {...params} size="small" />}
                  />
                </div>
              </div>
            )}
          </div>

          <div className="space-y-6 mt-4">
            {weekdays.map((day) => (
              <div key={day} className="border rounded-lg p-4">
                <div className="flex justify-between items-center mb-2">
                  <strong>{day}</strong>
                  <div className="flex items-center gap-2">
                    {/* <Switch
                      checked={!unavailableDays.includes(day)}
                      onChange={() => {
                        if (unavailableDays.includes(day)) {
                          setUnavailableDays(unavailableDays.filter((d) => d !== day));
                        } else {
                          setUnavailableDays([...unavailableDays, day]);
                          setWeeklySchedule((prev) => ({ ...prev, [day]: [] }));
                        }
                      }}
                      sx={{
                        "& .MuiSwitch-switchBase.Mui-checked": {
                          color: "#30d5c8",
                        },
                        "& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track": {
                          backgroundColor: "#30d5c8",
                        },
                      }}
                    />
                    <span>{unavailableDays.includes(day) ? "Unavailable" : "Available"}</span> */}
                    <Button
                      onClick={() => handleAddTimeRange(day)}
                      size="small"
                      startIcon={<AddCircle />}
                      sx={{
                        backgroundColor: "#30d5c8",
                        borderRadius: "10px",
                        padding: "4px 10px 3px 10px",
                        color: "white",
                        "&:hover": {
                          backgroundColor: "#30d5c8",
                        },
                        "&.Mui-disabled": {
                          backgroundColor: "#bdbdbd",
                          color: "#ffffff",
                        },
                      }}
                      disabled={unavailableDays.includes(day)}
                    >
                      Add Time
                    </Button>

                  </div>
                </div>

                {unavailableDays.includes(day) ? (
                  <p className="text-sm text-gray-400 italic">This day is marked as unavailable.</p>
                ) : weeklySchedule?.[day]?.length === 0 ? (
                  <p className="text-sm text-gray-500">No working hours</p>
                ) : null}

                {!unavailableDays.includes(day) &&
                  weeklySchedule[day]?.map((range, index) => (
                    <div key={index} className="flex items-center gap-4 mb-2">
                      <TimePicker
                        label="From"
                        ampm={false}
                        value={range.startTime}
                        onChange={(value) => handleTimeChange(day, index, "startTime", value)}
                        renderInput={(params) => <TextField {...params} size="small" />}
                      />
                      <TimePicker
                        label="To"
                        ampm={false}
                        value={range.endTime}
                        minTime={range.startTime}
                        onChange={(value) => handleTimeChange(day, index, "endTime", value)}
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
            backgroundColor: "#edf1f5",
            borderRadius: "10px",
            padding: "6px 20px 6px 20px",
            color: "gray",
            "&:hover": {
              backgroundColor: "#edf1f5",
            },
          }}
        >
          Cancel
        </Button>

        <Button
          onClick={handleSave}
          variant="contained"
          sx={{
            backgroundColor: "#30d5c8",
            borderRadius: "10px",
            padding: "6px 20px 6px 20px",
            color: "white",
            "&:hover": {
              backgroundColor: "#30d5c8",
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
