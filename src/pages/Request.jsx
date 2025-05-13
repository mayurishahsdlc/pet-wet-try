import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { apiPOST, apiPUT } from '../utils/apiHelper';
import { toast } from 'react-toastify';


const Request = () => {
    const [leaveType, setLeaveType] = useState('');
    const [fromDate, setFromDate] = useState('');
    const [toDate, setToDate] = useState('');
    const [duration, setDuration] = useState('Full Day');
    const [reason, setReason] = useState('');
    const [startTime, setStartTime] = useState('');
    const [endTime, setEndTime] = useState('');
    const user = useSelector((state) => state.auth.user);

    // Check if time selection is needed
    const isTimeBasedLeave = duration === 'Half Day' || duration === '1 Hour' || duration === '2 Hours' || duration === '3 Hours';

    const validateFOrm = async () => {
        if (!leaveType || !fromDate || !reason) {
            toast.error("Please fill all required fields.");
            return;
        }

        // Convert to leaveType enum used in backend
        let mappedLeaveType = "full-day";
        if (duration === "Half Day") mappedLeaveType = "half-day";
        else if (["1 Hour", "2 Hours", "3 Hours"].includes(duration)) mappedLeaveType = "hourly";

        // Construct start and end date in UTC
        let startDateUTC, endDateUTC;

        if (mappedLeaveType === "full-day") {
            startDateUTC = new Date(fromDate + "T00:00:00Z").toISOString();
            endDateUTC = new Date(toDate + "T23:59:59Z").toISOString();
        } else {
            if (!startTime || !endTime) {
                toast.error("Please provide start and end time.");
                return;
            }

            const localStart = new Date(`${fromDate}T${startTime}`);
            const localEnd = new Date(`${fromDate}T${endTime}`);

            startDateUTC = localStart.toISOString();
            endDateUTC = localEnd.toISOString();
        }

        const payload = {
            hospitalId: user?.hospitalId,
            leaveType: mappedLeaveType,
            startDate: startDateUTC,
            endDate: mappedLeaveType === "full-day" ? endDateUTC : endDateUTC,
            reason,
            isPaidLeave: false
        };

        // console.log("Submitting payload:", payload);
        // return
        try {
            const res = await apiPOST("employee-leave/apply", payload);
            console.log("Response:", res?.data.status);
            if (res?.data.status ) {
                toast.success("Leave applied successfully");

                // Reset form fields
                setLeaveType('');
                setFromDate('');
                setToDate('');
                setDuration('Full Day');
                setReason('');
                setStartTime('');
                setEndTime('');
            } else {
                toast.error(res.data.message || "Failed to apply leave");
            }
        } catch (error) {
            console.error(error);
            toast.error("Error submitting leave request");
        }
    }
    return (
        <div className="min-h-screen bg-gray-50 px-6 py-10">
            <div className="max-w-4xl mx-auto">
                <h1 className="text-2xl font-semibold text-gray-800 mb-6">Apply for Leave</h1>

                <div className="bg-white p-6 rounded-xl shadow-md space-y-6">
                    {/* Leave Type */}
                    <div>
                        <label className="block text-sm font-medium mb-1">
                            Leave Type <span className="text-red-500">*</span>
                        </label>
                        <select
                            value={leaveType}
                            onChange={(e) => setLeaveType(e.target.value)}
                            className="w-full border rounded-md p-2"
                        >
                            <option value="">Select Leave Type</option>
                            <option value="sick">Sick Leave</option>
                            <option value="casual">Casual Leave</option>
                            <option value="emergency">Emergency Leave</option>
                            <option value="other">Other</option>
                        </select>
                    </div>

                    {/* Date Selection */}
                    <div>
                        <label className="block text-sm font-medium mb-1">
                            Select Date <span className="text-red-500">*</span>
                        </label>
                        <div className="flex gap-2">
                            <input
                                type="date"
                                className="w-1/2 border rounded-md p-2"
                                value={fromDate}
                                onChange={(e) => setFromDate(e.target.value)}
                            />
                            <input
                                type="date"
                                className="w-1/2 border rounded-md p-2"
                                value={toDate}
                                onChange={(e) => setToDate(e.target.value)}
                                disabled={duration !== 'Full Day'}
                            />
                        </div>
                    </div>

                    {/* Duration */}
                    <div>
                        <label className="block text-sm font-medium mb-1">Duration</label>
                        <select
                            value={duration}
                            onChange={(e) => {
                                setDuration(e.target.value);
                                setStartTime('');
                                setEndTime('');
                            }}
                            className="w-full border rounded-md p-2"
                        >
                            <option value="Full Day">Full Day</option>
                            <option value="Half Day">Half Day</option>
                            <option value="1 Hour">1 Hour</option>
                            <option value="2 Hours">2 Hours</option>
                            <option value="3 Hours">3 Hours</option>
                        </select>
                    </div>

                    {/* Time Picker (if duration requires it) */}
                    {isTimeBasedLeave && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium mb-1">
                                    Start Time <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="time"
                                    className="w-full border rounded-md p-2"
                                    value={startTime}
                                    onChange={(e) => setStartTime(e.target.value)}
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1">
                                    End Time <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="time"
                                    className="w-full border rounded-md p-2"
                                    value={endTime}
                                    onChange={(e) => setEndTime(e.target.value)}
                                />
                            </div>
                        </div>
                    )}

                    {/* Reason */}
                    <div>
                        <label className="block text-sm font-medium mb-1">
                            Reason <span className="text-red-500">*</span>
                        </label>
                        <textarea
                            value={reason}
                            onChange={(e) => setReason(e.target.value)}
                            className="w-full border rounded-md p-2"
                            rows={3}
                            placeholder="Enter reason for leave..."
                        />
                    </div>

                    {/* Upload Proof */}


                    {/* Buttons */}
                    <div className="flex justify-end gap-3 pt-4">
                        <button className="px-4 py-2 border rounded-md">Cancel</button>
                        <button className="px-4 py-2 bg-teal-500 text-white rounded-md hover:bg-teal-600 transition" onClick={() => validateFOrm()}>
                            Submit
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Request;
