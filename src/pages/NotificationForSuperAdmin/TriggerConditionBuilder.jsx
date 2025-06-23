import React from "react";

const fieldOptions = [
  { key: "created At", value: "createdAt" },
  { key: "updated At", value: "updatedAt" },
  { key: "status", value: "status" },
  { key: "pet Type", value: "petType" },
  { key: "pet Name", value: "petName" },
  { key: "pet Breed", value: "petBreed" },
  { key: "date Of Birth", value: "dateOfBirth" },
  { key: "gender", value: "gender" },
  { key: "weight", value: "weight" },
  { key: "height", value: "height" },
  { key: "hair Color", value: "hairColor" },
  { key: "hair Structure", value: "hairStructure" },
  { key: "feeding Time", value: "feedingTime" },
  { key: "feed How Often", value: "feedHowOften" },
  { key: "walking Time", value: "walkingTime" },
  { key: "preferred Protein", value: "preferredProtein" },
  { key: "walking How Often", value: "walkingHowOften" },
  { key: "diseases If Any", value: "diseasesIfAny" },
  { key: "electric Chip Number", value: "electricChipNumber" },
  { key: "is Insurance Exist", value: "isInsuranceExist" },
  { key: "insurance Company", value: "insuranceCompany" },
  { key: "insurance Type", value: "insuranceType" },
  { key: "insurance Number", value: "insuranceNumber" },
  { key: "activity Type", value: "activityType" },
  { key: "sub Type", value: "subType" },
  { key: "repeat Type", value: "repeat.type.repeatType" },
  { key: "repeat Days", value: "repeat.type.repeatDays" },
  { key: "interval", value: "repeat.type.interval" },
  { key: "start Date", value: "repeat.type.startDate" },
  { key: "is Invited", value: "isInvited" },
  { key: "symptom Detail", value: "symptomDetail" },
  { key: "body Area", value: "bodyArea" },
  { key: "appearance", value: "appearance" },
  { key: "first Time Notice", value: "firstTimeNotice" },
  { key: "symptom Frequency", value: "symptomFrequency" },
  { key: "is Symptom Active", value: "isSymptomActive" },
  { key: "disease", value: "disease" },
  { key: "health status", value: "health_status" },
  { key: "symptom", value: "symptom" },
  { key: "medication", value: "medication" },
  { key: "createdBy", value: "createdBy" },
  { key: "likes", value: "likes" },
  { key: "posts", value: "posts" },
  { key: "postType", value: "postType" },
  { key: "privacy", value: "privacy" },
  { key: "createrRole", value: "createrRole" },
  { key: "tags", value: "tags" },
  { key: "category", value: "category" },
  { key: "points", value: "points" },
  { key: "weather temperature", value: "weather_temperature" },
  { key: "weather condition", value: "weather_condition" },
  { key: "weather city", value: "weather_city" },
  { key: "username", value: "username" },
  { key: "first Name", value: "firstName" },
  { key: "surname", value: "surName" },
  { key: "salutation", value: "salutation" },
  { key: "city", value: "city" },
  { key: "zipCode", value: "zipCode" },
  { key: "country", value: "country" },
  { key: "birth date", value: "birthdate" },
  { key: "is Above 16", value: "isAbove16" },
  { key: "is Email Verified", value: "isEmailVerified" },
  { key: "is Pet Added", value: "isPetAdded" },
  { key: "disease Details", value: "diseaseDetails" },
  { key: "medication", value: "medication" }
];


const operatorOptions = [
  "==", "!=", ">", ">=", "<", "<=", "contains", "not_contains",
  "in", "not_in", "exists", "not_exists", "starts_with", "ends_with", "matches"
];

const TriggerConditionBuilder = ({ conditionData, onChange }) => {
  const handleLogicChange = (e) => {
    onChange({ ...conditionData, logic: e.target.value });
  };

  const updateCondition = (index, field, value) => {
    const newConditions = [...conditionData.condition];
    newConditions[index] = {
      ...newConditions[index],
      [field]: value,
    };
    onChange({ ...conditionData, condition: newConditions });
  };

  const handleFieldChange = (index, value) => {
    updateCondition(index, "field", value);
  };

  const handleOperatorChange = (index, value) => {
    updateCondition(index, "operator", value);
  };

  const handleValueChange = (index, value) => {
    updateCondition(index, "value", value);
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
      <label className="block font-medium mb-1">Trigger Logic</label>
      <select
        className="w-full border p-2 rounded"
        value={conditionData.logic}
        onChange={handleLogicChange}
      >
        <option value="AND">AND</option>
        <option value="OR">OR</option>
      </select>

      {conditionData.condition.map((cond, index) => (
        <div
          key={index}
          className="grid grid-cols-12 gap-2 items-center border p-2 rounded"
        >
          <select
            className="col-span-3 border p-2 rounded"
            value={cond.field}
            onChange={(e) => handleFieldChange(index, e.target.value)}
          >
            <option value="">Field</option>
            {fieldOptions.map((field) => (
              <option key={field.key} value={field.value} className="capitalize">{field?.key?.replaceAll('_',' ')}</option>
            ))}
          </select>

          <select
            className="col-span-3 border p-2 rounded"
            value={cond.operator}
            onChange={(e) => handleOperatorChange(index, e.target.value)}
          >
            {operatorOptions.map((op) => (
              <option key={op} value={op} className="capitalize">{op.replaceAll('_',' ')}</option>
            ))}
          </select>

          <input
            className="col-span-5 border p-2 rounded"
            placeholder="Value"
            value={cond.value}
            onChange={(e) => handleValueChange(index, e.target.value)}
          />

          <button
            type="button"
            className="col-span-1 text-red-500"
            onClick={() => removeCondition(index)}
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
