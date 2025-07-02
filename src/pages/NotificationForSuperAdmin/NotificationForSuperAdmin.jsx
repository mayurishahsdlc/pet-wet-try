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
                {value: '', field: 'createdAt', operator: '=='},
                {value: '', field: 'updatedAt', operator: '=='},
                {value: '', field: 'status', operator: '=='}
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
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleNestedChange = (section, key, value) => {
        setFormData((prev) => ({
        ...prev,
        [section]: { ...prev[section], [key]: value },
        }));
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


    const handleSubmit = async(e) => {
        e.preventDefault();
        try {
            const response = await apiPOST(`/scenerios/create`,formData);
            if (response.status === 200) {
                toast.success('Data Save Successfully');
            }
            else{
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
                Details <span className="text-red-600">*</span>
            </h2>

            <input
                type="text"
                name="name"
                placeholder="Enter name"
                className="w-full border rounded p-2"
                value={formData.name}
                onChange={handleChange}
                required
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <select
                    name="petType"
                    className="w-full border rounded p-2"
                    value={formData.petType}
                    onChange={handleChange}
                >
                    <option value="Dog">Dog</option>
                    <option value="Cat">Cat</option>
                    <option value="All">All</option>
                </select>

                <input
                    type="number"
                    name="priority"
                    placeholder="Priority (1 to 10)"
                    className="w-full border rounded p-2"
                    value={formData.priority}
                    onChange={handleChange}
                />
            </div>

            <select
                name="category"
                className="w-full border rounded p-2"
                value={formData.category}
                onChange={handleChange}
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

            <TriggerConditionBuilder
                formData={formData}
                conditionData={formData.trigger_condition}
                onChange={handleTriggerChange}
            />

            <div>
                <label className="block font-medium mb-2">Timing <span className="text-red-600">*</span></label>
                <select
                    className="w-full border p-2 mb-2 rounded"
                    value={formData.timing.type}
                    onChange={(e) => handleTimingNestedChange("type", e.target.value)}
                >
                    <option value="immediate">Immediate</option>
                    <option value="fixed_time">Fixed Time</option>
                    <option value="relative_to_event">Relative to Event</option>
                    <option value="before_event">Before Event</option>
                    <option value="after_event">After Event</option>
                    <option value="interval">Interval</option>
                    <option value="seasonal">Seasonal</option>
                </select>

                <input
                    type="time"
                    placeholder="Time of Day (HH:mm)"
                    className="w-full border p-2 mb-2 rounded"
                    value={formData.timing.timeOfDay}
                    onChange={(e) => handleTimingNestedChange("timeOfDay", e.target.value)}
                />

                <input
                    type="number"
                    placeholder="Offset (minutes)"
                    className="w-full border p-2 mb-2 rounded"
                    value={formData.timing.offset}
                    onChange={(e) => handleTimingNestedChange("offset", e.target.value)}
                />

                <label className="block text-[12px]">Select Reference</label>
                <select
                    className="w-full border p-2 mb-2 rounded"
                    value={formData.timing.referenceField}
                    onChange={(e) => handleTimingNestedChange("referenceField", e.target.value)}
                >
                    <option value="">Reference Field</option>
                    <option value="createdAt">Created At</option>
                    <option value="updatedAt">Updated At</option>
                    <option value="startTime">Start Time</option>
                    <option value="confirmedAt">Confirmed At</option>
                    <option value="birthdate">Birthdate</option>
                    <option value="dateOfBirth">Date of Birth</option>
                </select>

                <input
                    type="number"
                    placeholder="Interval Days"
                    className="w-full border p-2 mb-2 rounded"
                    value={formData.timing.intervalDays}
                    onChange={(e) => handleTimingNestedChange("intervalDays", e.target.value)}
                />

                <div className="grid grid-cols-2 gap-2">
                    <div>
                        <label className="block text-[12px]">Seasonal From (DD-MM)</label>
                        <input
                            type="date"
                            placeholder="Seasonal From (DD-MM)"
                            className="w-full border p-2 mb-2 rounded"
                            value={formData.timing.seasonalWindow.from}
                            onChange={(e) => handleSeasonalChange("from", e.target.value)}
                        />
                    </div>
                    <div>
                        <label className="block text-[12px]">Seasonal To (DD-MM)</label>
                        <input
                            type="date"
                            placeholder="Seasonal To (DD-MM)"
                            className="w-full border p-2 mb-2 rounded"
                            value={formData.timing.seasonalWindow.to}
                            onChange={(e) => handleSeasonalChange("to", e.target.value)}
                        />
                    </div>
                </div>

                <label className="block text-[12px]">Repeat Until Time (HH:mm)</label>
                <input
                    type="time"
                    placeholder="Repeat Until Time (HH:mm)"
                    className="w-full border p-2 mb-2 rounded"
                    value={formData.timing.repeatUntilTime}
                    onChange={(e) => handleTimingNestedChange("repeatUntilTime", e.target.value)}
                />

                <input
                    type="number"
                    placeholder="Repeat Every Minutes"
                    className="w-full border p-2 mb-2 rounded"
                    value={formData.timing.repeatEveryMinutes}
                    onChange={(e) => handleTimingNestedChange("repeatEveryMinutes", e.target.value)}
                />
            </div>

            <div>
                <label className="block font-medium mb-2">Notification <span className="text-red-600">*</span></label>
                <input
                    placeholder="Title"
                    className="w-full border p-2 mb-2 rounded"
                    value={formData.notification.title}
                    onChange={(e) =>
                        handleNestedChange("notification", "title", e.target.value)
                    }
                />
                <input
                    placeholder="Message"
                    className="w-full border p-2 mb-2 rounded"
                    value={formData.notification.message}
                    onChange={(e) =>
                        handleNestedChange("notification", "message", e.target.value)
                    }
                />
                <input
                    placeholder="Deeplink"
                    className="w-full border p-2 mb-2 rounded"
                    value={formData.notification.deeplink}
                    onChange={(e) =>
                        handleNestedChange("notification", "deeplink", e.target.value)
                    }
                />
                <select
                    className="w-full border p-2 rounded"
                    value={formData.notification.type}
                    onChange={(e) =>
                        handleNestedChange("notification", "type", e.target.value)
                    }
                >
                    <option value="info">Info</option>
                    <option value="warning">Warning</option>
                    <option value="alert">Alert</option>
                    <option value="success">Success</option>
                </select>
            </div>

            <div>
                <label className="block font-medium mb-2">Expected Response <span className="text-red-600">*</span></label>

                {formData.expected_response.action.map((item, index) => (
                    <div className="flex gap-2 mb-2 items-center w-full" key={`expected_response-${index}`}>
                    <input
                        type="text"
                        placeholder="Label"
                        className="w-full border p-2 rounded"
                        value={item.label}
                        onChange={(e) =>
                        handleExpectedActionChange(index, "label", e.target.value)
                        }
                    />
                    <input
                        type="text"
                        placeholder="Value"
                        className="w-full border p-2 rounded"
                        value={item.value}
                        onChange={(e) =>
                        handleExpectedActionChange(index, "value", e.target.value)
                        }
                    />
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
                <label className="block font-medium mb-2">Recommedation <span className="text-red-600">*</span></label>
                <input
                    placeholder="Title"
                    className="w-full border p-2 mb-2 rounded"
                    value={formData.recommedation.title}
                    onChange={(e) =>
                        handleNestedChange("recommedation", "title", e.target.value)
                    }
                />
                <input
                    placeholder="Message"
                    className="w-full border p-2 mb-2 rounded"
                    value={formData.recommedation.message}
                    onChange={(e) =>
                        handleNestedChange("recommedation", "message", e.target.value)
                    }
                />
                <select
                    className="w-full border p-2 rounded"
                    value={formData.recommedation.screen}
                    onChange={(e) =>
                        handleNestedChange("recommedation", "screen", e.target.value)
                    }
                >
                    <option value="fitness">Fitness</option>
                    <option value="symptom">Symptom</option>
                </select>
            </div>

            <div>
                <label className="block font-medium mb-2">Email <span className="text-red-600">*</span></label>
                <input
                    placeholder="Subject"
                    className="w-full border p-2 mb-2 rounded"
                    value={formData.email.subject}
                    onChange={(e) =>
                        handleNestedChange("email", "subject", e.target.value)
                    }
                />
                <input
                    placeholder="Message"
                    className="w-full border p-2 mb-2 rounded"
                    value={formData.email.message}
                    onChange={(e) =>
                        handleNestedChange("email", "message", e.target.value)
                    }
                />
            </div>

            <div>
                <label className="block font-medium mb-2">Avatar Text & Sound <span className="text-red-600">*</span></label>
                <input
                    placeholder="Avatar Text"
                    className="w-full border p-2 mb-2 rounded"
                    value={formData.avatar_text}
                    onChange={(e) => setFormData({ ...formData, avatar_text: e.target.value })}
                />
                <input
                    placeholder="Sound"
                    className="w-full border p-2 mb-2 rounded"
                    value={formData.sound}
                    onChange={(e) => setFormData({ ...formData, sound: e.target.value })}
                />
                <input
                    type="number"
                    placeholder="Cooldown Hours"
                    className="w-full border p-2 mb-2 rounded"
                    value={formData.cooldownHours}
                    onChange={(e) => setFormData({ ...formData, cooldownHours: e.target.value })}
                />
            </div>

            <button
                type="submit"
                className="bg-secondary text-white px-4 py-2 rounded"
            >
                Submit
            </button>
        </form>
    );
};

export default NotificationForSuperAdmin;
