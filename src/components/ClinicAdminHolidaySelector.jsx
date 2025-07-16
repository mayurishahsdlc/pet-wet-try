import React, { useEffect, useState } from 'react';
import { apiGET, apiPOST } from '../utils/apiHelper';
import moment from 'moment';
import { toast } from 'react-toastify';

const ClinicAdminHolidaySelector = ({ hospitalId, setIsClinicHolidayListChanged }) => {
    const [stateList, setStateList] = useState([]);
    const [selectedState, setSelectedState] = useState('');
    const [publicHolidays, setPublicHolidays] = useState([]);
    const [selectedHolidays, setSelectedHolidays] = useState([]);
    const [savedHospitalHolidays, setSavedHospitalHolidays] = useState([]);

    const fetchStates = async () => {
        try {
            const res = await apiGET('/holiday/get-statename');
            if (res.status === 200) setStateList(res.data.data);
        } catch (err) {
            console.error('State fetch error:', err);
        }
    };

    const fetchPublicHolidays = async (state) => {
        try {
            const res = await apiGET(`/holiday/get-holidaies-statewise?filter={state:${state}}`);
            if (res.status === 200) setPublicHolidays(res.data.data?.holidays || []);
        } catch (err) {
            console.error('Holidays fetch error:', err);
        }
    };

    const fetchHospitalHolidays = async () => {
        try {
            const res = await apiGET(`/holiday/get-holidays-by-hospitalId/${hospitalId}`);
            if (res.status === 200) setSavedHospitalHolidays(res.data.data);
        } catch (err) {
            console.error('Hospital holidays fetch error:', err);
        }
    };

    const handleHolidayToggle = (holiday) => {
        const exists = selectedHolidays.find(
            (h) => h.date === holiday.date && h.state === holiday.state
        );
        if (exists) {
            setSelectedHolidays(selectedHolidays.filter(
                (h) => !(h.date === holiday.date && h.state === holiday.state)
            ));
        } else {
            setSelectedHolidays([
                ...selectedHolidays,
                {
                    ...holiday,
                    openTime: '',
                    closeTime: ''
                }
            ]);
        }
    };

    const updateHolidayTime = (date, state, field, value) => {
        setSelectedHolidays((prev) =>
            prev.map((h) =>
                h.date === date && h.state === state
                    ? { ...h, [field]: value }
                    : h
            )
        );
    };

    const handleSave = async () => {
        if (!selectedHolidays.length) {
            return toast.warning('Please select at least one holiday');
        }

        for (let item of selectedHolidays) {
            if (item.openTime && item.closeTime) {
                const open = moment(item.openTime, "HH:mm");
                const close = moment(item.closeTime, "HH:mm");

                if (close.isSameOrBefore(open)) {
                    return toast.warning(
                        `Closing time must be after opening time for ${item.occasion} (${moment(item.date).format("DD MMM")})`
                    );
                }
            }
        }

        const payload = selectedHolidays.map((item) => ({
            state: item.state,
            date: item.date,
            occasion: item.occasion,
            hospitalId: hospitalId,
            openTime: item.openTime || null,
            closeTime: item.closeTime || null
        }));

        try {
            const res = await apiPOST('/holiday/add-holiday-by-admin', payload);
            if (res.status === 201) {
                toast.success('Holidays saved successfully');
                fetchHospitalHolidays();
                setIsClinicHolidayListChanged(true);
                setSelectedHolidays([]);
                setSelectedState('');
                setPublicHolidays([]);
            } else {
                toast.error('Failed to save holidays');
            }
        } catch (err) {
            console.error('Save error:', err);
            toast.error('API error');
        }
    };



    useEffect(() => {
        fetchStates();
        fetchHospitalHolidays();
    }, []);

    useEffect(() => {
        if (selectedState) fetchPublicHolidays(selectedState);
    }, [selectedState]);

    useEffect(() => {
        if (!Array.isArray(savedHospitalHolidays)) return;

        const preselected = publicHolidays
            .filter((h) =>
                savedHospitalHolidays.some((s) =>
                    s.state === h.state && moment(s.date).isSame(h.date, 'day')
                )
            )
            .map((h) => {
                const saved = savedHospitalHolidays.find((s) =>
                    s.state === h.state && moment(s.date).isSame(h.date, 'day')
                );
                return {
                    ...h,
                    openTime: saved?.openTime || '',
                    closeTime: saved?.closeTime || ''
                };
            });

        setSelectedHolidays(preselected);
    }, [publicHolidays, savedHospitalHolidays]);

    const isButtonDisabled = selectedHolidays.length === 0;

    return (
        <div className="p-6 bg-white border rounded-xl shadow-sm">
            <h3 className="text-xl font-semibold mb-4">
                Set your clinic’s opening hours for public holidays
            </h3>

            <div className="mb-6">
                <label className="block text-sm font-medium mb-2">Select State</label>
                <select
                    className="w-full max-w-xs border rounded px-3 py-2"
                    value={selectedState}
                    onChange={(e) => setSelectedState(e.target.value)}
                >
                    <option value="">-- Choose State --</option>
                    {stateList.map((state, idx) => (
                        <option key={idx} value={state}>{state}</option>
                    ))}
                </select>
            </div>

            <div className="overflow-x-auto border rounded">
                <table className="min-w-full text-sm">
                    <thead className="bg-gray-100">
                        <tr>
                            <th className="px-4 py-2">Select</th>
                            <th className="px-4 py-2">Occasion</th>
                            <th className="px-4 py-2">Date</th>
                            <th className="px-4 py-2">State</th>
                            <th className="px-4 py-2">Opening Time</th>
                            <th className="px-4 py-2">Closing Time</th>
                        </tr>
                    </thead>
                    <tbody>
                        {publicHolidays.map((holiday) => {
                            const isChecked = selectedHolidays.some(
                                (h) => h.date === holiday.date && h.state === holiday.state
                            );
                            const selected = selectedHolidays.find(
                                (h) => h.date === holiday.date && h.state === holiday.state
                            );
                            return (
                                <tr key={holiday._id}>
                                    <td className="px-4 py-2">
                                        <input
                                            type="checkbox"
                                            checked={isChecked}
                                            onChange={() => handleHolidayToggle(holiday)}
                                        />
                                    </td>
                                    <td className="px-4 py-2">{holiday.occasion}</td>
                                    <td className="px-4 py-2">{moment(holiday.date).format('DD MMM YYYY')}</td>
                                    <td className="px-4 py-2">{holiday.state}</td>
                                    <td className="px-4 py-2">
                                        {isChecked && (
                                            <input
                                                type="time"
                                                className="border rounded px-2 py-1"
                                                value={selected?.closeTime || ''}
                                                min={selected?.openTime || ''}
                                                onChange={(e) =>
                                                    updateHolidayTime(holiday.date, holiday.state, 'closeTime', e.target.value)
                                                }
                                            />
                                        )}
                                    </td>

                                    <td className="px-4 py-2">
                                        {isChecked && (
                                            <input
                                                type="time"
                                                className="border rounded px-2 py-1"
                                                value={selected?.closeTime || ''}
                                                onChange={(e) =>
                                                    updateHolidayTime(holiday.date, holiday.state, 'closeTime', e.target.value)
                                                }
                                            />
                                        )}
                                    </td>
                                </tr>
                            );
                        })}
                        {publicHolidays.length === 0 && (
                            <tr>
                                <td colSpan="6" className="text-center py-4 text-gray-500">
                                    No holidays found for selected state
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            <div className="flex justify-end mt-6">
                <button
                    onClick={handleSave}
                    disabled={isButtonDisabled}
                    className={`px-6 py-2 rounded-lg transition-colors duration-150 ${isButtonDisabled
                        ? 'bg-gray-400 text-white cursor-not-allowed'
                        : 'bg-secondary text-white hover:bg-secondary-dark'
                        }`}
                >
                    Save Selected Holidays
                </button>
            </div>
        </div>
    );
};

export default ClinicAdminHolidaySelector;
