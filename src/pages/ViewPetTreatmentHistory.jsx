import React, { useEffect, useState } from 'react'
import { apiGET } from '../utils/apiHelper';
import { useNavigate, useParams } from 'react-router-dom';
import { IoArrowBackOutline } from 'react-icons/io5';

const ViewPetTreatmentHistory = () => {
  const { id } = useParams();
  const [treatmentList, setTreatmentList] = useState([]);

  const getEmployeeList = async () => {
    try {
      const response = await apiGET(`/treatment/get-all-treatment/${id}`);
      console.log(response?.data?.data);
      if (response?.data?.code === 200) {
        setTreatmentList(response?.data?.data?.treatment || []);
      }
    } catch (error) {
      console.error('Error fetching treatment details:', error.message);
    }
  };

  useEffect(() => {
    getEmployeeList();
  }, [id]);

  const navigate = useNavigate();

  const handleBack = () => {
    navigate(-1);
  };

  return (
    <div className="p-6 space-y-4 max-w-6xl mx-auto">
      <div className='flex items-center gap-2'>
        <button
          type="button"
          onClick={handleBack}
          className="text-lg text-gray-600 hover:text-black"
        >
          <IoArrowBackOutline />
        </button>
        <p className='font-semibold text-center'>Treatment History</p>

      </div>
      {treatmentList.map((treatment, index) => (
        <div key={index} className="bg-white rounded-2xl shadow p-6 space-y-4 border border-gray-200">
          {/* Header */}
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-semibold text-teal-700">{treatment.petName}</h3>
            <p className="text-sm text-gray-500">{new Date(treatment.createdAt).toLocaleDateString()}</p>
          </div>

          {/* Vitals */}
          <div>
            <h4 className="text-lg font-medium mb-2">Vital Parameters</h4>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
              <p>Temp: {treatment?.generalExamination?.vitalParameters?.temperature}°C</p>
              <p>Pulse: {treatment?.generalExamination?.vitalParameters?.pulse} bpm</p>
              <p>Resp: {treatment?.generalExamination?.vitalParameters?.respiration} bpm</p>
              <p>Capillary: {treatment?.generalExamination?.vitalParameters?.capillary} sec</p>
            </div>
          </div>

          {/* Symptoms */}
          <div>
            <h4 className="text-lg font-medium mb-2">Symptoms</h4>
            {treatment?.Symptoms?.areas?.map((area, i) => (
              <p key={i}><strong>{area.areaName}</strong>: {area.symptoms?.join(', ')}</p>
            ))}
            <p className="text-sm text-gray-600">
              Frequency: {treatment?.Symptoms?.frequency?.value} / {treatment?.Symptoms?.frequency?.unit}
            </p>
          </div>

          {/* Diagnosis */}
          <div>
            <h4 className="text-lg font-medium mb-2">Diagnosis</h4>
            <p><strong>Suspected:</strong> {treatment?.diagnosis?.suspectedDiagnosis}</p>
            <p><strong>Differential:</strong> {treatment?.diagnosis?.differentialDiagnosis}</p>
            <p><strong>Final:</strong> {treatment?.diagnosis?.finalDiagnosis}</p>
          </div>

          {/* Medication */}
          {treatment?.medicationPlan?.medications?.length > 0 && (
            <div>
              <h4 className="text-lg font-medium mb-2">Medications</h4>
              <ul className="list-disc pl-6 text-sm">
                {treatment.medicationPlan.medications.map((med, i) => (
                  <li key={i}>
                    {med.name} – {med.dosage} {med.form}, {med.timesPerDay}x / {med.frequency}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Prophylaxis */}
          <div>
            <h4 className="text-lg font-medium mb-2">Prophylaxis</h4>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <p>Vaccination: {treatment?.prophylaxis?.vaccination?.performed ? '✔️' : '❌'}</p>
              <p>Next: {treatment?.prophylaxis?.vaccination?.nextDate && new Date(treatment.prophylaxis.vaccination.nextDate).toLocaleDateString()}</p>
              <p>Deworming: {treatment?.prophylaxis?.deworming?.performed ? `${treatment.prophylaxis.deworming.type} (${treatment.prophylaxis.deworming.monthsAgo}m ago)` : '❌'}</p>
              <p>Ectoparasites: {treatment?.prophylaxis?.ectoparasites?.performed ? treatment.prophylaxis.ectoparasites.type : '❌'}</p>
            </div>
          </div>

          {/* Feeding */}
          <div>
            <h4 className="text-lg font-medium mb-2">Feeding</h4>
            <div className="flex flex-wrap gap-2 text-sm">
              {treatment?.Feeding?.map((foodObj, i) => {
                const type = Object.keys(foodObj)[0];
                return <span key={i} className="bg-green-100 px-2 py-1 rounded">{type}</span>;
              })}
            </div>
          </div>

          {/* Regular Appointments */}
          <div>
            <h4 className="text-lg font-medium mb-2">Regular Appointments</h4>
            <ul className="list-disc pl-6 text-sm">
              {treatment?.regularAppointments?.appointments?.map((appt, i) => (
                <li key={i}>
                  {appt.treatmentType} ({appt.subtype}) – every {appt.frequency.value} {appt.frequency.unit}
                </li>
              ))}
            </ul>
          </div>
        </div>
      ))}

      {treatmentList.length === 0 && (
        <p className="text-center text-gray-500 mt-8">No treatment records found for this pet.</p>
      )}
    </div>
  );
};

export default ViewPetTreatmentHistory;
