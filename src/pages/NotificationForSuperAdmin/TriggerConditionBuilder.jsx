import React from "react";

const fieldOptions = [
  // pet details
  { key: "Pet Type", value: "petType", type:"text" },
  { key: "Pet Name", value: "petName", type:"text" },
  { key: "Pet Breed", value: "petBreed", type:"text" },
  { key: "Date Of Birth", value: "dateOfBirth", type:"date" },
  { key: "Gender", value: "gender", type:"select",data:[{key:'Male',value:'Male'},{key:'Female',value:"Female"}] },
  { key: "Weight", value: "weight", type:"number" },
  { key: "Height", value: "height", type:"number" },
  { key: "Hair Color", value: "hairColor", type:"text" },
  { key: "Hair Structure", value: "hairStructure", type:"text" },
  { key: "Feeding Time", value: "feedingTime", type:"time" },
  { key: "Feed How Often", value: "feedHowOften", type:"number" },
  { key: "Walking Time", value: "walkingTime", type:"time" },
  { key: "Preferred Protein", value: "preferredProtein", type:"text" },
  { key: "Walking How Often", value: "walkingHowOften", type:"number" },
  { key: "Diseases If Any", value: "diseasesIfAny", type:"api" },
  { key: "Electric Chip Number", value: "electricChipNumber", type:"text" },
  { key: "Is Insurance Exist", value: "isInsuranceExist", type:"select", data:[{key:'Yes',value:'Yes'},{key:'No',value:"No"}] },
  { key: "Insurance Company", value: "insuranceCompany", type:"text" },
  { key: "Insurance Type", value: "insuranceType", type:"text" },
  { key: "Insurance Number", value: "insuranceNumber", type:"text" },
  //activies
  { key: "Activity Type", value: "challengeId.activityType", type:"text" },
  { key: "Sub Type", value: "challengeId.subType", type:"text" },
  { key: "Repeat Type", value: "challengeId.repeat.type.repeatType", type:"" }, //
  { key: "Repeat Days", value: "challengeId.repeat.type.repeatDays", type:"" }, //
  { key: "Interval", value: "challengeId.repeat.type.interval", type:"" }, //
  { key: "Start Date", value: "challengeId.repeat.type.startDate", type:"" }, //
  { key: "Is Invited", value: "challengeId.isInvited", type:"" }, //
  { key: "Activity Skipped", value: "activitySkipped", type:"" }, //
  //symptom
  { key: "Symptom Detail", value: "symptomDetail", type:"" }, //
  { key: "Body Area", value: "bodyArea", type:"text" },
  { key: "Appearance", value: "appearance", type:"" }, //
  { key: "First Time Notice", value: "firstTimeNotice", type:"" },
  { key: "Symptom Frequency", value: "symptomFrequency", type:"number" },
  { key: "Is Symptom Active", value: "isSymptomActive", type:"select", data:[{key:'Yes',value:'Yes'},{key:'No',value:"No"}] },
  //diseases
  { key: "Disease", value: "disease", type:"" }, //
  { key: "Health status", value: "health_status", type:"" }, //
  { key: "Symptom", value: "symptom", type:"api" }, //
  { key: "Medication", value: "medication", type:"" }, //
  { key: "Created By", value: "createdBy", type:"" },
  { key: "Likes", value: "likes", type:"number" },
  //community
  { key: "Posts", value: "posts", type:"number" },
  { key: "Post Type", value: "postType", type:"" }, //
  { key: "Privacy", value: "privacy", type:"" }, //
  { key: "CreaterRole", value: "createrRole", type:"" }, //
  { key: "Tags", value: "tags", type:"number" },
  // points
  { key: "Category", value: "category", type:"" }, //
  { key: "Points", value: "points", type:"number" }, 
  // external circumstance
  { key: "Weather Temperature", value: "weather_temperature", type:"number" },
  { key: "Weather Condition", value: "weather_condition", type:"" }, //
  { key: "Weather City", value: "weather_city", type:"text" },
  //user
  { key: "Username", value: "username", type:"text" },
  { key: "First Name", value: "firstName", type:"text" },
  { key: "Surname", value: "surName", type:"text" },
  { key: "Salutation", value: "salutation", type:"text" },
  { key: "City", value: "city", type:"text" },
  { key: "ZipCode", value: "zipCode", type:"number" },
  { key: "Country", value: "country", type:"text" },
  { key: "Birth date", value: "birthdate", type:"date" },
  { key: "Is Above 16", value: "isAbove16", type:"select", data:[{key:'Yes',value:'Yes'},{key:'No',value:"No"}] },
  { key: "Is Email Verified", value: "isEmailVerified", type:"select", data:[{key:'Yes',value:'Yes'},{key:'No',value:"No"}] },
  { key: "Is Pet Added", value: "isPetAdded", type:"select", data:[{key:'Yes',value:'Yes'},{key:'No',value:"No"}] },
   // treatment
  { key: "Disease Details", value: "diseaseDetails", type:"text" },
  { key: "Medication", value: "medication", type:"text" },
];

const operatorOptions = [
  "==", "!=", ">", ">=", "<", "<=", "contains", "not_contains",
  "in", "not_in", "exists", "not_exists", "starts_with", "ends_with", "matches"
];

const TriggerConditionBuilder = ({ conditionData, onChange }) => {
  const updateCondition = (index, field, value) => {
    const newConditions = [...conditionData.condition];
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

  return (
    <div className="space-y-4">
      <label className="block font-medium mb-1">Trigger Logic <span className="text-red-600">*</span></label>
      <select
        className="w-full border p-2 rounded"
        value={conditionData.logic}
        onChange={(e) => onChange({ ...conditionData, logic: e.target.value })}
      >
        <option value="AND">AND</option>
        <option value="OR">OR</option>
      </select>

      <div>
        <label className="block text-[12px]">Created At</label>
        <input
          type="date"
          className="w-full border p-2 mb-2 rounded"
          placeholder="Created At"
          value={conditionData?.condition[0]?.value}
          onChange={(e) => updateCondition(0, "value", e.target.value)}
        />
      </div>
      <div>
        <label className="block text-[12px]">Updated At</label>
        <input
          type="date"
          className="w-full border p-2 mb-2 rounded"
          placeholder="Updated At"
          value={conditionData?.condition[1]?.value}
          onChange={(e) => updateCondition(1, "value", e.target.value)}
        />
      </div>
      <div>
        <label className="block text-[12px]">Select Status</label>
        <select
          className="w-full border p-2 mb-2 rounded"
          value={conditionData?.condition[2]?.value}
          onChange={(e) => updateCondition(2, "value", e.target.value)}
        >
          <option value={''}>Select Status</option>
          <option value={true}>Active</option>
          <option value={false}>Inactive</option>
        </select>
      </div>

      {conditionData.condition.slice(3).map((cond, index) => (
        <div
          key={`condition-${index + 3}`}
          className="grid grid-cols-12 gap-2 items-center border p-2 rounded"
        >
          <select
            className="col-span-3 border p-2 rounded"
            value={cond.field}
            onChange={(e) => updateCondition(index + 3, "field", e.target.value)}
          >
            <option value="">Select Field</option>
            {fieldOptions.map((field,idx) => (
              <option key={`field-${idx}`} value={field.value} className="capitalize">{field.key}</option>
            ))}
          </select>

          <select
            className="col-span-3 border p-2 rounded"
            value={cond.operator}
            onChange={(e) => updateCondition(index + 3, "operator", e.target.value)}
          >
            {operatorOptions.map((op,idx) => (
              <option key={`op-${idx}`} value={op} className="capitalize">{op.replaceAll('_',' ')}</option>
            ))}
          </select>

          {/* <input
            type="text"
            className="col-span-5 border p-2 rounded"
            placeholder="Value"
            value={cond.value}
            onChange={(e) => updateCondition(index + 3, "value", e.target.value)}
          /> */}

          {(() => {
            const selectedField = fieldOptions.find(f => f.value == cond.field);
            const inputType = selectedField?.type || "text";

            if (inputType == "select" && selectedField?.data) {
              return (
                <select
                  className="col-span-5 border p-2 rounded"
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
            else{
              return (
                <input
                  type={inputType}
                  className="col-span-5 border p-2 rounded"
                  placeholder="Value"
                  value={cond.value}
                  onChange={(e) => updateCondition(index + 3, "value", e.target.value)}
                />
              );
            }
          })()}


          <button
            type="button"
            className="col-span-1 text-red-500"
            onClick={() => removeCondition(index + 3)}
          >
            ×
          </button>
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

