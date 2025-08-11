import React, { useEffect, useState } from "react";
import { petBreedData } from "./PetBreedDataJson";
import { animalDiseases } from "./diseasesIfAnyJson";
import { diseaseTypes } from "./diseaseTypesJson";
import { medicineInstructions } from "./MedicationJson";
import { apiGET, apiPOST } from "../../utils/apiHelper";
import { symptomData } from "./symptomDataJson";

const operatorOptions = [
  "==", "!=", ">", ">=", "<", "<=", "contains", "not_contains",
  "in", "not_in", "exists", "not_exists", "starts_with", "ends_with", "matches"
];

const TriggerConditionBuilder = ({ formData, conditionData, onChange }) => {
  const [tempUsername, setTempUsername] = useState(null)
  const [patId, setPatId] = useState(null)
  const [patName, setPatName] = useState([])
  const [activityTypeID, setActivityTypeID] = useState(null)
  const [activityType, setActivityType] = useState([])
  const [subType, setSubType] = useState([])
  const [diseaseDetails, setDiseaseDetails] = useState([])
  const [username, setUsername] = useState([])
  const fieldOptions = [
    // pet details
    { key: "Pet Type", value: "petType", type: "select", data: [{ key: 'Dog', value: 'Dog' }, { key: 'Cat', value: "Cat" }] },
    { key: "Pet Name", value: "petName", type: "select", data: patName },
    { key: "Pet Breed", value: "petBreed", type: "select", data: petBreedData },
    { key: "Date Of Birth", value: "dateOfBirth", type: "date" },
    { key: "Gender", value: "gender", type: "select", data: [{ key: 'Male', value: 'Male' }, { key: 'Female', value: "Female" }] },
    { key: "Weight", value: "weight", type: "number" },
    { key: "Height", value: "height", type: "number" },
    { key: "Hair Color", value: "hairColor", type: "text" },
    { key: "Hair Structure", value: "hairStructure", type: "text" },
    { key: "Feeding Time", value: "feedingTime", type: "time" },
    { key: "Feed How Often", value: "feedHowOften", type: "number" },
    { key: "Walking Time", value: "walkingTime", type: "time" },
    { key: "Preferred Protein", value: "preferredProtein", type: "text" },
    { key: "Walking How Often", value: "walkingHowOften", type: "number" },
    { key: "Diseases If Any", value: "diseasesIfAny", type: "select", data: animalDiseases },
    { key: "Electric Chip Number", value: "electricChipNumber", type: "text" },
    { key: "Is Insurance Exist", value: "isInsuranceExist", type: "select", data: [{ key: 'Yes', value: 'Yes' }, { key: 'No', value: "No" }] },
    { key: "Insurance Company", value: "insuranceCompany", type: "text" },
    { key: "Insurance Type", value: "insuranceType", type: "text" },
    { key: "Insurance Number", value: "insuranceNumber", type: "text" },
    //activies
    { key: "Activity Type", value: "activityType", type: "select", data: activityType },
    { key: "Sub Type", value: "subType", type: "select", data: subType },
    { key: "Repeat Type", value: "repeat.type.repeatType", type: "select", data: [{ key: '1', value: '1' }, { key: '2', value: "2" }, { key: '3', value: "3" }] },
    { key: "Repeat Days", value: "repeat.type.repeatDays", type: "select", data: [{ key: 'Sunday', value: 'Sun' }, { key: 'Monday', value: "Mon" }] },
    { key: "Interval", value: "repeat.type.interval", type: "select", data: [{ key: 'Recurring', value: 'recurring' }, { key: 'Weekdays', value: "weekdays" }] },
    { key: "Start Date", value: "repeat.type.startDate", type: "date" },
    { key: "Is Invited", value: "isInvited", type: "select", data: [{ key: 'Yes', value: 'Yes' }, { key: 'No', value: "No" }] },
    //symptom
    { key: "Symptom Detail", value: "symptomDetail", type: "text" }, // ??
    { key: "Body Area", value: "bodyArea", type: "text" },
    { key: "Appearance", value: "appearance", type: "text" },
    { key: "First Time Notice", value: "firstTimeNotice", type: "text" }, // ??
    { key: "Symptom Frequency", value: "symptomFrequency", type: "number" },
    { key: "Is Symptom Active", value: "isSymptomActive", type: "select", data: [{ key: 'Yes', value: 'Yes' }, { key: 'No', value: "No" }] },
    //diseases
    { key: "Disease", value: "disease", type: "select", data: diseaseTypes },
    { key: "Health status", value: "health_status", type: "select", data: [{ key: 'Sick', value: 'sick' }, { key: 'Recovered', value: "recovered" }, { key: 'Changed Diagnosis', value: "changed diagnosis" }] },
    { key: "Symptom", value: "symptom", type: "select", data: symptomData },
    { key: "Medication", value: "medication", type: "select", data: medicineInstructions },
    { key: "Created By", value: "createdBy", type: "text" },
    //community
    { key: "Likes", value: "likes", type: "number" }, // ??
    { key: "Posts", value: "posts", type: "number" }, // ??
    { key: "Post Type", value: "postType", type: "select", data: [{ key: 'Image', value: 'image' }, { key: 'Video', value: "video" }, { key: 'Map', value: "map" }] },
    { key: "Privacy", value: "privacy", type: "select", data: [{ key: 'Public', value: 'public' }, { key: 'Private', value: "private" }] },
    { key: "CreaterRole", value: "createrRole", type: "select", data: [{ key: 'User', value: 'user' }, { key: 'Superadmin', value: "superadmin" }, { key: 'Admin', value: 'admin' }] },
    { key: "Tags", value: "tags", type: "text" },
    // points
    { key: "Category", value: "category", type: "text" },
    { key: "Points", value: "points", type: "text" },
    // external circumstance
    { key: "Weather Temperature", value: "weather_temperature", type: "number" },// ??
    { key: "Weather Condition", value: "weather_condition", type: "text" }, // ??
    { key: "Weather City", value: "weather_city", type: "text" },// ??
    //user
    { key: "Username", value: "username", type: "select", data: username },
    { key: "First Name", value: "firstName", type: "text" },
    { key: "Surname", value: "surName", type: "text" },
    { key: "Salutation", value: "salutation", type: "text" },
    { key: "City", value: "city", type: "text" },
    { key: "ZipCode", value: "zipCode", type: "number" },
    { key: "Country", value: "country", type: "text" },
    { key: "Birth date", value: "birthdate", type: "date" },
    { key: "Is Above 16", value: "isAbove16", type: "select", data: [{ key: 'Yes', value: 'Yes' }, { key: 'No', value: "No" }] },
    { key: "Is Email Verified", value: "isEmailVerified", type: "select", data: [{ key: 'Yes', value: 'Yes' }, { key: 'No', value: "No" }] },
    { key: "Is Pet Added", value: "isPetAdded", type: "select", data: [{ key: 'Yes', value: 'Yes' }, { key: 'No', value: "No" }] },
    // treatment
    // { key: "Disease Details", value: "diseaseDetails", type:"select", data: diseaseDetails},
    { key: "Disease Details", value: "diseaseDetails", type: "text" },
    { key: "Medication", value: "medication", type: "text" },
  ];
  const updateCondition = (index, field, value) => {
    const newConditions = [...conditionData.condition];
    if (newConditions[index].field == 'activityType') {
      setActivityTypeID(value);
    }
    if (newConditions[index].field == 'petName') {
      setPatId(value);
    }
    if (newConditions[index].field == 'Username') {
      setTempUsername(value);
    }

    newConditions[index] = {
      ...newConditions[index],
      [field]: value,
    };
    onChange({ ...conditionData, condition: newConditions });
  };

  const addCondition = () => {
    const newConditions = [...conditionData.condition, { field: "", operator: "==", value: "" }];
    onChange({ ...conditionData, condition: newConditions });
  };

  const removeCondition = (index) => {
    const newConditions = conditionData.condition.filter((_, i) => i !== index);
    onChange({ ...conditionData, condition: newConditions });
  };

  useEffect(() => {
    (async () => {
      try {
        const response = await apiPOST(`/user/search-patient-superadmin`, { username: formData?.name });
        if (response.status === 200) {
          setPatName(response.data.data?.petList?.map((dat) => {
            return ({ key: dat.petName, value: dat._id })
          }))
        }
      } catch (error) {
        console.error("Error fetching file details:", error.message);
      }
    })()
  }, [formData?.name])

  useEffect(() => {
    (async () => {
      try {
        const response = await apiGET(`/activity/get-activity-superadmin`);
        if (response.status === 200) {
          setActivityType(response.data.data?.map((dat) => {
            return ({ key: dat.activity, value: dat._id })
          }))
        }
      } catch (error) {
        console.error("Error fetching file details:", error.message);
      }
    })()
  }, [])

  useEffect(() => {
    (async () => {
      try {
        const response = await apiGET(`/sub-activity/get-subActivity-superadmin/${activityTypeID}`);
        if (response.status === 200) {
          setSubType(response.data.data?.map((dat) => {
            return ({ key: dat.subActivity, value: dat._id })
          }))
        }
      } catch (error) {
        console.error("Error fetching file details:", error.message);
      }
    })()
  }, [activityTypeID])

  // useEffect(()=>{
  //   (async()=>{
  //     try {
  //         const response = await apiGET(`/treatment/get-latest-treatment-superadmin/${patId}`);
  //         if (response.status === 200) {
  //           setDiseaseDetails(response.data.data?.map((dat)=>{
  //             return({key:dat.subActivity,value:dat._id})
  //           }))
  //         }
  //     } catch (error) {
  //       console.error("Error fetching file details:", error.message);
  //     }
  //     })()
  // },[patId])

  useEffect(() => {
    (async () => {
      try {
        const response = await apiGET(`/user/user-detail-superadmin`);
        if (response.status === 200) {
          setUsername(response.data.data?.data?.map((dat) => {
            return ({ key: dat.username, value: dat._id })
          }))
        }
      } catch (error) {
        console.error("Error fetching file details:", error.message);
      }
    })()
  }, [])

  return (
    <div className="space-y-4">
      <div>
        <h1 className='text-sm font-normal mb-2'>
          Trigger Logic<span className="text-red-600">*</span>
        </h1>
        <p className="text-[#838383] text-sm font-normal mb-6">
          <select
            className="flex items-center w-full bg-white border border-gray-300 rounded-full px-4 py-2 shadow-sm focus-within:ring-2 focus-within:ring-teal-500 outline-none"
            value={conditionData.logic}
            onChange={(e) => onChange({ ...conditionData, logic: e.target.value })}
          >
            <option value="AND">AND</option>
            <option value="OR">OR</option>
          </select>
        </p>
      </div>

      <div>
        <h1 className='text-sm font-normal mb-2'>Created At</h1>
        <p className="text-[#838383] text-sm font-normal mb-6">
          <input
            type="date"
            className="flex items-center w-full bg-white border border-gray-300 rounded-full px-4 py-2 shadow-sm focus-within:ring-2 focus-within:ring-teal-500 outline-none"
            placeholder="Created At"
            value={conditionData?.condition[0]?.value}
            onChange={(e) => updateCondition(0, "value", e.target.value)}
          />
        </p>
      </div>

      <div>
        <h1 className='text-sm font-normal mb-2'>Updated At</h1>
        <p className="text-[#838383] text-sm font-normal mb-6">
          <input
            type="date"
            className="flex items-center w-full bg-white border border-gray-300 rounded-full px-4 py-2 shadow-sm focus-within:ring-2 focus-within:ring-teal-500 outline-none"
            placeholder="Updated At"
            value={conditionData?.condition[1]?.value}
            onChange={(e) => updateCondition(1, "value", e.target.value)}
          />
        </p>
      </div>

      <div>
        <h1 className='text-sm font-normal mb-2'>Select Status</h1>
        <p className="text-[#838383] text-sm font-normal mb-6">
          <select
            className="flex items-center w-full bg-white border border-gray-300 rounded-full px-4 py-2 shadow-sm focus-within:ring-2 focus-within:ring-teal-500 outline-none"
            value={conditionData?.condition[2]?.value}
            onChange={(e) => updateCondition(2, "value", e.target.value)}
          >
            <option value={''}>Select Status</option>
            <option value={true}>Active</option>
            <option value={false}>Inactive</option>
          </select>
        </p>
      </div>

      {conditionData.condition.slice(3).map((cond, index) => (
        <div
          key={`condition-${index + 3}`}
          className="grid grid-cols-12 gap-2 items-center border-2 border-secondary2 p-4 rounded-xl"
        >
          <div className="col-span-3">
            <select
              className="flex items-center w-full bg-white border border-gray-300 rounded-full px-4 py-2 shadow-sm focus-within:ring-2 focus-within:ring-teal-500 outline-none"
              value={cond.field}
              onChange={(e) => updateCondition(index + 3, "field", e.target.value)}
            >
              <option value="">Select Field</option>
              {fieldOptions.map((field, idx) => (
                <option key={`field-${idx}`} value={field.value} className="capitalize">{field.key}</option>
              ))}
            </select>
          </div>

          <div className="col-span-3">
            <select
              className="flex items-center w-full bg-white border border-gray-300 rounded-full px-4 py-2 shadow-sm focus-within:ring-2 focus-within:ring-teal-500 outline-none"
              value={cond.operator}
              onChange={(e) => updateCondition(index + 3, "operator", e.target.value)}
            >
              {operatorOptions.map((op, idx) => (
                <option key={`op-${idx}`} value={op} className="capitalize">{op.replaceAll('_', ' ')}</option>
              ))}
            </select>
          </div>

          <div className="col-span-5">
            {(() => {
              const selectedField = fieldOptions.find(f => f.value == cond.field);
              const inputType = selectedField?.type || "text";

              if (inputType == "select" && selectedField?.data) {
                return (
                  <select
                    className="flex items-center w-full bg-white border border-gray-300 rounded-full px-4 py-2 shadow-sm focus-within:ring-2 focus-within:ring-teal-500 outline-none"
                    value={cond.value}
                    onChange={(e) => updateCondition(index + 3, "value", e.target.value)}
                  >
                    <option value="">Select Options</option>
                    {selectedField.data.map((opt, i) => (
                      <option key={`ottss-${i}`} value={opt.value}>{opt.key}</option>
                    ))}
                  </select>
                );
              }
              else {
                return (
                  <input
                    type={inputType}
                    className="flex items-center w-full bg-white border border-gray-300 rounded-full px-4 py-2 shadow-sm focus-within:ring-2 focus-within:ring-teal-500 outline-none"
                    placeholder="Value"
                    value={cond.value}
                    onChange={(e) => updateCondition(index + 3, "value", e.target.value)}
                  />
                );
              }
            })()}
          </div>

          <div className="col-span-1">
            <button
              type="button"
              className="text-red-500 text-lg font-bold w-full text-center"
              onClick={() => removeCondition(index + 3)}
            >
              ×
            </button>
          </div>
        </div>
      ))}

      <button
        type="button"
        className="text-sm text-blue-600 underline"
        onClick={addCondition}
      >
        + Add Condition
      </button>
    </div>
  );
};

export default TriggerConditionBuilder;