import React, { useState } from "react";
import TriggerConditionBuilder from "./TriggerConditionBuilder";
import { apiPOST } from "../../utils/apiHelper";
import { toast } from "react-toastify";

const NotificationForSuperAdmin = () => {
    const [formData, setFormData] = useState({
        name: "",
        petType: "Dog",
        priority: 5,
        category: "",
        trigger_condition: {
            logic: "AND",
            condition: [
                { value: '', field: 'createdAt', operator: '==' },
                { value: '', field: 'updatedAt', operator: '==' },
                { value: '', field: 'status', operator: '==' }
            ],
        },
        timing: {
            type: "immediate",
            timeOfDay: "",
            offset: 0,
            referenceField: "",
            intervalDays: 0,
            seasonalWindow: {
                from: "",
                to: "",
            },
            repeatUntilTime: "",
            repeatEveryMinutes: 0,
        },
        notification: {
            title: "",
            message: "",
            deeplink: "",
            type: "info",
        },
        expected_response: {
            action: [{ label: "", value: "" }],
        },
        recommedation: {
            title: "",
            message: "",
            screen: "fitness",
        },
        email: {
            subject: "",
            message: "",
        },
        avatar_text: "",
        sound: "",
        cooldownHours: 0,
    });

    const handleChange = (e) => {
        const { name, value } = e.target;

        if (name === "priority") {
            const numericValue = parseInt(value, 10);
            if (value === '' || (numericValue >= 1 && numericValue <= 10)) {
                setFormData((prev) => ({ ...prev, [name]: value }));
            }
            return;
        }

        if (name === "name") {
            const onlyLetters = /^[a-zA-Z\s]*$/;

            if (onlyLetters.test(value)) {
                // Capitalize first letter of each word while typing
                const formatted = value.replace(/\b\w/g, (char) => char.toUpperCase());

                if (formatted.length <= 30) {
                    setFormData((prev) => ({ ...prev, [name]: formatted }));
                }
            }
            return;
        }


        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleNestedChange = (section, key, value) => {
        // ✅ Just update the formData
        setFormData((prev) => ({
            ...prev,
            [section]: { ...prev[section], [key]: value },
        }));
    };

    const validateEmail = (value) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const hasSpacesOrSpecialChars = /[\s!#$%^&*()+=\[\]{};':"\\|,<>\/?~`]/.test(
            value.replace('@', '').replace('.', '')
        );

        if (value && (!emailRegex.test(value) || hasSpacesOrSpecialChars)) {
            toast.error(
                'Email must be in valid format (user@example.com) without spaces or special characters'
            );
        }
    };


    const handleTimingNestedChange = (key, value) => {
        setFormData((prev) => ({
            ...prev,
            timing: {
                ...prev.timing,
                [key]: value,
            },
        }));
    };

    const handleSeasonalChange = (key, value) => {
        setFormData((prev) => ({
            ...prev,
            timing: {
                ...prev.timing,
                seasonalWindow: {
                    ...prev.timing.seasonalWindow,
                    [key]: value,
                },
            },
        }));
    };

    const handleExpectedActionChange = (index, key, value) => {
        const updatedActions = [...formData.expected_response.action];
        updatedActions[index][key] = value;
        setFormData((prev) => ({
            ...prev,
            expected_response: { action: updatedActions },
        }));
    };

    const handleRemoveExpectedAction = (index) => {
        const updated = formData.expected_response.action.filter((_, i) => i !== index);
        setFormData((prev) => ({
            ...prev,
            expected_response: {
                ...prev.expected_response,
                action: updated,
            },
        }));
    };

    const handleTriggerChange = (newData) => {
        setFormData((prev) => ({ ...prev, trigger_condition: newData }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await apiPOST(`/scenerios/create`, formData);
            if (response.status === 201) {
                toast.success('Data Save Successfully');
            }
            else {
                toast.error('Something went wrong!!!');
            }
        } catch (error) {
            console.error("Error fetching file details:", error.message);
        }
    };

    return (
        <form
            onSubmit={handleSubmit}
            className="p-6 bg-white rounded-xl shadow-md space-y-6"
        >
            <h2 className="font-medium text-black text-lg">
                Details
            </h2>

            <div>
                <h1 className='text-sm font-normal mb-2'>
                    Name<span className="text-red-600">*</span>
                </h1>
                <p className="text-[#838383] text-sm font-normal mb-6">
                    <input
                        type="text"
                        name="name"
                        placeholder="Enter Name"
                        value={formData.name}
                        onChange={handleChange}
                        className="flex items-center w-full bg-white border border-gray-300 rounded-full px-4 py-2 shadow-sm focus-within:ring-2 focus-within:ring-teal-500 outline-none"
                        required
                    />
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <h1 className='text-sm font-normal mb-2'>
                        Pet Type
                    </h1>
                    <p className="text-[#838383] text-sm font-normal mb-6">
                        <select
                            name="petType"
                            value={formData.petType}
                            onChange={handleChange}
                            className="flex items-center w-full bg-white border border-gray-300 rounded-full px-4 py-2 shadow-sm focus-within:ring-2 focus-within:ring-teal-500 outline-none"
                        >
                            <option value="Dog">Dog</option>
                            <option value="Cat">Cat</option>
                            <option value="All">All</option>
                        </select>
                    </p>
                </div>

                <div>
                    <h1 className='text-sm font-normal mb-2'>
                        Priority
                    </h1>
                    <p className="text-[#838383] text-sm font-normal mb-6">
                        <input
                            type="number"
                            name="priority"
                            placeholder="Priority (1 to 10)"
                            min="1"
                            max="10"
                            value={formData.priority}
                            onChange={handleChange}
                            onKeyDown={(e) => {
                                if (["-", "e", "+"].includes(e.key)) {
                                    e.preventDefault();
                                }
                            }}
                            className="flex items-center w-full bg-white border border-gray-300 rounded-full px-4 py-2 shadow-sm focus-within:ring-2 focus-within:ring-teal-500 outline-none"
                        />

                    </p>
                </div>
            </div>

            <div>
                <h1 className='text-sm font-normal mb-2'>
                    Category<span className="text-red-600">*</span>
                </h1>
                <p className="text-[#838383] text-sm font-normal mb-6">
                    <select
                        name="category"
                        value={formData.category}
                        onChange={handleChange}
                        className="flex items-center w-full bg-white border border-gray-300 rounded-full px-4 py-2 shadow-sm focus-within:ring-2 focus-within:ring-teal-500 outline-none"
                        required
                    >
                        <option value="">Select Category</option>
                        <option value="pet_info">Pet Info</option>
                        <option value="user_account">User Account</option>
                        <option value="disease">Disease</option>
                        <option value="symptom">Symptom</option>
                        <option value="activity">Activity</option>
                        <option value="post">Post</option>
                        <option value="avatar">Avatar</option>
                        <option value="weight_log">Weight Log</option>
                        <option value="vet_updates">Vet Updates</option>
                    </select>
                </p>
            </div>

            <TriggerConditionBuilder
                formData={formData}
                conditionData={formData.trigger_condition}
                onChange={handleTriggerChange}
            />

            <div>
                <h1 className='text-sm font-normal mb-2'>
                    Timing<span className="text-red-600">*</span>
                </h1>
                <div className="space-y-4">
                    <div>
                        <p className="text-[#838383] text-sm font-normal mb-4">
                            <select
                                value={formData.timing.type}
                                onChange={(e) => handleTimingNestedChange("type", e.target.value)}
                                className="flex items-center w-full bg-white border border-gray-300 rounded-full px-4 py-2 shadow-sm focus-within:ring-2 focus-within:ring-teal-500 outline-none"
                            >
                                <option value="immediate">Immediate</option>
                                <option value="fixed_time">Fixed Time</option>
                                <option value="relative_to_event">Relative to Event</option>
                                <option value="before_event">Before Event</option>
                                <option value="after_event">After Event</option>
                                <option value="interval">Interval</option>
                                <option value="seasonal">Seasonal</option>
                            </select>
                        </p>
                    </div>

                    <div>
                        <p className="text-[#838383] text-sm font-normal mb-4">
                            <input
                                type="time"
                                placeholder="Time of Day (HH:mm)"
                                value={formData.timing.timeOfDay}
                                onChange={(e) => handleTimingNestedChange("timeOfDay", e.target.value)}
                                className="flex items-center w-full bg-white border border-gray-300 rounded-full px-4 py-2 shadow-sm focus-within:ring-2 focus-within:ring-teal-500 outline-none"
                            />
                        </p>
                    </div>

                    <div>
                        <p className="text-[#838383] text-sm font-normal mb-4">
                            <input
                                type="text"
                                placeholder="Offset (minutes)"
                                value={formData.timing.offset}
                                onChange={(e) => {
                                    const value = e.target.value;
                                    if (value === '' || (/^\d+$/.test(value) && parseInt(value) >= 0 && parseInt(value) <= 59)) {
                                        handleTimingNestedChange("offset", value);
                                    }
                                }}
                                onKeyPress={(e) => {
                                    if (!/[0-9]/.test(e.key)) {
                                        e.preventDefault();
                                    }
                                }}
                                className="flex items-center w-full bg-white border border-gray-300 rounded-full px-4 py-2 shadow-sm focus-within:ring-2 focus-within:ring-teal-500 outline-none"
                            />
                        </p>
                    </div>

                    <div>
                        <h1 className="text-[12px] mb-2">Select Reference</h1>
                        <p className="text-[#838383] text-sm font-normal mb-4">
                            <select
                                value={formData.timing.referenceField}
                                onChange={(e) => handleTimingNestedChange("referenceField", e.target.value)}
                                className="flex items-center w-full bg-white border border-gray-300 rounded-full px-4 py-2 shadow-sm focus-within:ring-2 focus-within:ring-teal-500 outline-none"
                            >
                                <option value="">Reference Field</option>
                                <option value="createdAt">Created At</option>
                                <option value="updatedAt">Updated At</option>
                                <option value="startTime">Start Time</option>
                                <option value="confirmedAt">Confirmed At</option>
                                <option value="birthdate">Birthdate</option>
                                <option value="dateOfBirth">Date of Birth</option>
                            </select>
                        </p>
                    </div>

                    <div>
                        <p className="text-[#838383] text-sm font-normal mb-4">
                            <input
                                type="text"
                                placeholder="Interval Days"
                                value={formData.timing.intervalDays}
                                onChange={(e) => {
                                    const value = e.target.value;
                                    if (value === '' || (/^\d+$/.test(value) && parseInt(value) > 0)) {
                                        handleTimingNestedChange("intervalDays", value);
                                    }
                                }}
                                onKeyPress={(e) => {
                                    if (!/[0-9]/.test(e.key)) {
                                        e.preventDefault();
                                    }
                                }}
                                className="flex items-center w-full bg-white border border-gray-300 rounded-full px-4 py-2 shadow-sm focus-within:ring-2 focus-within:ring-teal-500 outline-none"
                            />
                        </p>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                        <div>
                            <h1 className="text-[12px] mb-2">Seasonal From (DD-MM)</h1>
                            <p className="text-[#838383] text-sm font-normal mb-4">
                                <input
                                    type="date"
                                    placeholder="Seasonal From (DD-MM)"
                                    value={formData.timing.seasonalWindow.from}
                                    onChange={(e) => handleSeasonalChange("from", e.target.value)}
                                    className="flex items-center w-full bg-white border border-gray-300 rounded-full px-4 py-2 shadow-sm focus-within:ring-2 focus-within:ring-teal-500 outline-none"
                                />
                            </p>
                        </div>
                        <div>
                            <h1 className="text-[12px] mb-2">Seasonal To (DD-MM)</h1>
                            <p className="text-[#838383] text-sm font-normal mb-4">
                                <input
                                    type="date"
                                    placeholder="Seasonal To (DD-MM)"
                                    value={formData.timing.seasonalWindow.to}
                                    onChange={(e) => handleSeasonalChange("to", e.target.value)}
                                    className="flex items-center w-full bg-white border border-gray-300 rounded-full px-4 py-2 shadow-sm focus-within:ring-2 focus-within:ring-teal-500 outline-none"
                                />
                            </p>
                        </div>
                    </div>

                    <div>
                        <h1 className="text-[12px] mb-2">Repeat Until Time (HH:mm)</h1>
                        <p className="text-[#838383] text-sm font-normal mb-4">
                            <input
                                type="time"
                                placeholder="Repeat Until Time (HH:mm)"
                                value={formData.timing.repeatUntilTime}
                                onChange={(e) => handleTimingNestedChange("repeatUntilTime", e.target.value)}
                                className="flex items-center w-full bg-white border border-gray-300 rounded-full px-4 py-2 shadow-sm focus-within:ring-2 focus-within:ring-teal-500 outline-none"
                            />
                        </p>
                    </div>

                    <div>
                        <p className="text-[#838383] text-sm font-normal mb-4">
                            <input
                                type="text"
                                placeholder="Repeat Every Minutes"
                                value={formData.timing.repeatEveryMinutes}
                                onChange={(e) => {
                                    const value = e.target.value;
                                    if (value === '' || (/^\d+$/.test(value) && parseInt(value) >= 1 && parseInt(value) <= 59)) {
                                        handleTimingNestedChange("repeatEveryMinutes", value);
                                    }
                                }}
                                onKeyPress={(e) => {
                                    if (!/[0-9]/.test(e.key)) {
                                        e.preventDefault();
                                    }
                                }}
                                className="flex items-center w-full bg-white border border-gray-300 rounded-full px-4 py-2 shadow-sm focus-within:ring-2 focus-within:ring-teal-500 outline-none"
                            />
                        </p>
                    </div>

                    <div>
                        <h1 className="text-[12px] mb-2">Cooldown Hours</h1>
                        <p className="text-[#838383] text-sm font-normal mb-4">
                            <input
                                type="text"
                                placeholder="Cooldown Hours"
                                value={formData.timing.cooldownHours || ''}
                                onChange={(e) => {
                                    const value = e.target.value;
                                    if (value === '' || (/^\d+$/.test(value) && parseInt(value) >= 1 && parseInt(value) <= 24)) {
                                        handleTimingNestedChange("cooldownHours", value);
                                    }
                                }}
                                onKeyPress={(e) => {
                                    if (!/[0-9]/.test(e.key)) {
                                        e.preventDefault();
                                    }
                                }}
                                className="flex items-center w-full bg-white border border-gray-300 rounded-full px-4 py-2 shadow-sm focus-within:ring-2 focus-within:ring-teal-500 outline-none"
                            />
                        </p>
                    </div>
                </div>
            </div>
            <div>
                <h1 className='text-sm font-normal mb-2'>
                    Notification<span className="text-red-600">*</span>
                </h1>
                <div className="space-y-4">
                    <p className="text-[#838383] text-sm font-normal mb-4">
                        <input
                            placeholder="Title"
                            value={formData.notification.title}
                            onChange={(e) =>
                                handleNestedChange("notification", "title", e.target.value)
                            }
                            className="flex items-center w-full bg-white border border-gray-300 rounded-full px-4 py-2 shadow-sm focus-within:ring-2 focus-within:ring-teal-500 outline-none"
                        />
                    </p>
                    <p className="text-[#838383] text-sm font-normal mb-4">
                        <input
                            placeholder="Message"
                            value={formData.notification.message}
                            onChange={(e) =>
                                handleNestedChange("notification", "message", e.target.value)
                            }
                            className="flex items-center w-full bg-white border border-gray-300 rounded-full px-4 py-2 shadow-sm focus-within:ring-2 focus-within:ring-teal-500 outline-none"
                        />
                    </p>
                    <p className="text-[#838383] text-sm font-normal mb-4">
                        <input
                            placeholder="Deeplink"
                            value={formData.notification.deeplink}
                            onChange={(e) =>
                                handleNestedChange("notification", "deeplink", e.target.value)
                            }
                            className="flex items-center w-full bg-white border border-gray-300 rounded-full px-4 py-2 shadow-sm focus-within:ring-2 focus-within:ring-teal-500 outline-none"
                        />
                    </p>
                    <p className="text-[#838383] text-sm font-normal mb-4">
                        <select
                            value={formData.notification.type}
                            onChange={(e) =>
                                handleNestedChange("notification", "type", e.target.value)
                            }
                            className="flex items-center w-full bg-white border border-gray-300 rounded-full px-4 py-2 shadow-sm focus-within:ring-2 focus-within:ring-teal-500 outline-none"
                        >
                            <option value="info">Info</option>
                            <option value="warning">Warning</option>
                            <option value="alert">Alert</option>
                            <option value="success">Success</option>
                        </select>
                    </p>
                </div>
            </div>

            <div>
                <h1 className='text-sm font-normal mb-2'>
                    Expected Response<span className="text-red-600">*</span>
                </h1>

                {formData.expected_response.action.map((item, index) => (
                    <div className="flex gap-2 mb-4 items-center w-full" key={`expected_response-${index}`}>
                        <p className="text-[#838383] text-sm font-normal flex-1">
                            <input
                                type="text"
                                placeholder="Label"
                                value={item.label}
                                onChange={(e) =>
                                    handleExpectedActionChange(index, "label", e.target.value)
                                }
                                className="flex items-center w-full bg-white border border-gray-300 rounded-full px-4 py-2 shadow-sm focus-within:ring-2 focus-within:ring-teal-500 outline-none"
                            />
                        </p>
                        <p className="text-[#838383] text-sm font-normal flex-1">
                            <input
                                type="text"
                                placeholder="Value"
                                value={item.value}
                                onChange={(e) =>
                                    handleExpectedActionChange(index, "value", e.target.value)
                                }
                                className="flex items-center w-full bg-white border border-gray-300 rounded-full px-4 py-2 shadow-sm focus-within:ring-2 focus-within:ring-teal-500 outline-none"
                            />
                        </p>
                        <button
                            type="button"
                            onClick={() => handleRemoveExpectedAction(index)}
                            className="text-red-500 text-lg font-bold"
                        >
                            ×
                        </button>
                    </div>
                ))}

                {formData.expected_response.action.length < 4 && (
                    <button
                        type="button"
                        className="text-sm text-blue-600 underline"
                        onClick={() =>
                            setFormData((prev) => ({
                                ...prev,
                                expected_response: {
                                    ...prev.expected_response,
                                    action: [
                                        ...prev.expected_response.action,
                                        { label: "", value: "" },
                                    ],
                                },
                            }))
                        }
                    >
                        + Add
                    </button>
                )}
            </div>

            <div>
                <h1 className='text-sm font-normal mb-2'>
                    Recommedation<span className="text-red-600">*</span>
                </h1>
                <div className="space-y-4">
                    <p className="text-[#838383] text-sm font-normal mb-4">
                        <input
                            placeholder="Title"
                            value={formData.recommedation.title}
                            onChange={(e) =>
                                handleNestedChange("recommedation", "title", e.target.value)
                            }
                            className="flex items-center w-full bg-white border border-gray-300 rounded-full px-4 py-2 shadow-sm focus-within:ring-2 focus-within:ring-teal-500 outline-none"
                        />
                    </p>
                    <p className="text-[#838383] text-sm font-normal mb-4">
                        <input
                            placeholder="Message"
                            value={formData.recommedation.message}
                            onChange={(e) =>
                                handleNestedChange("recommedation", "message", e.target.value)
                            }
                            className="flex items-center w-full bg-white border border-gray-300 rounded-full px-4 py-2 shadow-sm focus-within:ring-2 focus-within:ring-teal-500 outline-none"
                        />
                    </p>
                    <p className="text-[#838383] text-sm font-normal mb-4">
                        <select
                            value={formData.recommedation.screen}
                            onChange={(e) =>
                                handleNestedChange("recommedation", "screen", e.target.value)
                            }
                            className="flex items-center w-full bg-white border border-gray-300 rounded-full px-4 py-2 shadow-sm focus-within:ring-2 focus-within:ring-teal-500 outline-none"
                        >
                            <option value="fitness">Fitness</option>
                            <option value="symptom">Symptom</option>
                        </select>
                    </p>
                </div>
            </div>

            <div>
                <h1 className='text-sm font-normal mb-2'>
                    Email<span className="text-red-600">*</span>
                </h1>
                <div className="space-y-4">
                    <p className="text-[#838383] text-sm font-normal mb-4">
                        <input
                            type="email"
                            placeholder="Enter email address (user@example.com)"
                            value={formData.email.subject}
                            onChange={(e) =>
                                handleNestedChange("email", "subject", e.target.value)
                            }
                            onBlur={(e) => validateEmail(e.target.value)}  // ✅ ADD THIS
                            className="flex items-center w-full bg-white border border-gray-300 rounded-full px-4 py-2 shadow-sm focus-within:ring-2 focus-within:ring-teal-500 outline-none"
                        />

                    </p>
                    <p className="text-[#838383] text-sm font-normal mb-4">
                        <input
                            placeholder="Message"
                            value={formData.email.message}
                            onChange={(e) =>
                                handleNestedChange("email", "message", e.target.value)
                            }
                            className="flex items-center w-full bg-white border border-gray-300 rounded-full px-4 py-2 shadow-sm focus-within:ring-2 focus-within:ring-teal-500 outline-none"
                        />
                    </p>
                </div>
            </div>

            <div>
                <h1 className='text-sm font-normal mb-2'>
                    Avatar Text & Sound<span className="text-red-600">*</span>
                </h1>
                <div className="space-y-4">
                    <p className="text-[#838383] text-sm font-normal mb-4">
                        <input
                            placeholder="Avatar Text"
                            value={formData.avatar_text}
                            onChange={(e) => setFormData({ ...formData, avatar_text: e.target.value })}
                            className="flex items-center w-full bg-white border border-gray-300 rounded-full px-4 py-2 shadow-sm focus-within:ring-2 focus-within:ring-teal-500 outline-none"
                        />
                    </p>
                    <p className="text-[#838383] text-sm font-normal mb-4">
                        <input
                            placeholder="Sound"
                            value={formData.sound}
                            onChange={(e) => setFormData({ ...formData, sound: e.target.value })}
                            className="flex items-center w-full bg-white border border-gray-300 rounded-full px-4 py-2 shadow-sm focus-within:ring-2 focus-within:ring-teal-500 outline-none"
                        />
                    </p>
                    <p className="text-[#838383] text-sm font-normal mb-4">
                        <input
                            type="number"
                            placeholder="Cooldown Hours"
                            value={formData.cooldownHours}
                            onChange={(e) => setFormData({ ...formData, cooldownHours: e.target.value })}
                            className="flex items-center w-full bg-white border border-gray-300 rounded-full px-4 py-2 shadow-sm focus-within:ring-2 focus-within:ring-teal-500 outline-none"
                        />
                    </p>
                </div>
            </div>

            <div className="flex justify-center items-center">
                <button
                    type="submit"
                    className="bg-secondary text-white px-4 py-2 rounded-xl w-full"
                >
                    Submit
                </button>
            </div>
        </form>
    );
};

export default NotificationForSuperAdmin;