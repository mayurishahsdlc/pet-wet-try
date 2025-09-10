import React, { useEffect, useState } from 'react'
import { apiGET } from '../utils/apiHelper';
import { useNavigate, useParams } from 'react-router-dom';
import { IoArrowBackOutline, IoSearchOutline, IoChevronDownOutline, IoChevronUpOutline, IoDocumentAttachOutline, IoImageOutline } from 'react-icons/io5';

const ViewPetTreatmentHistory = () => {
  const { id } = useParams();
  const [treatmentList, setTreatmentList] = useState([]);
  const [petDetails, setPetDetails] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedRecords, setExpandedRecords] = useState(new Set());
  const [loading, setLoading] = useState(true);

  const getPetDetails = async () => {
    try {
      const response = await apiGET(`/pet/get-pet-details/${id}`);
      if (response?.data?.code === 200) {
        setPetDetails(response?.data?.data);
      }
    } catch (error) {
      console.error('Error fetching pet details:', error.message);
    }
  };

  const getTreatmentList = async () => {
    try {
      const response = await apiGET(`/treatment/get-all-treatment/${id}`);
      if (response?.data?.code === 200) {
        const sortedTreatments = (response?.data?.data?.treatment || []).sort(
          (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
        );
        setTreatmentList(sortedTreatments);
      }
    } catch (error) {
      console.error('Error fetching treatment details:', error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getPetDetails();
    getTreatmentList();
  }, [id]);

  const navigate = useNavigate();
  const handleBack = () => {
    navigate(-1);
  };

  const toggleExpanded = (index) => {
    const newExpanded = new Set(expandedRecords);
    if (newExpanded.has(index)) {
      newExpanded.delete(index);
    } else {
      newExpanded.add(index);
    }
    setExpandedRecords(newExpanded);
  };

  const filteredTreatments = treatmentList.filter(treatment => {
    const searchTerm = searchQuery.toLowerCase();
    
    const searchFields = [
      treatment.petName,
      treatment?.diagnosis?.suspectedDiagnosis,
      treatment?.diagnosis?.differentialDiagnosis,
      treatment?.diagnosis?.finalDiagnosis,
      treatment?.Symptoms?.areas?.map(area => `${area.areaName} ${area.symptoms?.join(' ')}`).join(' '),
      treatment?.medicationPlan?.medications?.map(med => `${med.name} ${med.dosage} ${med.form}`).join(' '),
      treatment?.prophylaxis?.vaccination?.type,
      treatment?.prophylaxis?.deworming?.type,
      treatment?.prophylaxis?.ectoparasites?.type
    ];

    return searchFields.some(field => 
      field && field.toString().toLowerCase().includes(searchTerm)
    );
  });

  const renderAttachments = (treatment) => {
    const attachments = treatment?.attachments || [];
    if (attachments.length === 0) return null;

    return (
      <div className="mt-3">
        <h5 className="text-sm font-medium mb-2">Attachments:</h5>
        <div className="flex flex-wrap gap-2">
          {attachments.map((attachment, i) => (
            <a
              key={i}
              href={attachment.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 text-xs bg-blue-50 text-blue-700 px-2 py-1 rounded hover:bg-blue-100"
            >
              {attachment.type === 'image' ? <IoImageOutline /> : <IoDocumentAttachOutline />}
              {attachment.name || `Attachment ${i + 1}`}
            </a>
          ))}
        </div>
      </div>
    );
  };

  if (loading) {
    return (
      <div className="p-6 max-w-6xl mx-auto">
        <div className="flex justify-center items-center h-64">
          <div className="text-gray-500">Loading...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6 max-w-6xl mx-auto">
      <div className='flex items-center gap-2'>
        <button
          type="button"
          onClick={handleBack}
          className="text-lg text-gray-600 hover:text-black"
        >
          <IoArrowBackOutline />
        </button>
        <p className='font-semibold text-xl'>Pet Treatment History</p>
      </div>

      {petDetails && (
        <div className="bg-gradient-to-r from-teal-50 to-blue-50 rounded-2xl shadow-sm p-6 border border-gray-200">
          <h2 className="text-2xl font-bold text-teal-700 mb-4">Pet Information</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div>
              <h3 className="text-lg font-semibold text-gray-700">{petDetails.name}</h3>
              <p className="text-sm text-gray-600">Pet Name</p>
            </div>
            <div>
              <p className="text-lg font-medium">{petDetails.species}</p>
              <p className="text-sm text-gray-600">Species</p>
            </div>
            <div>
              <p className="text-lg font-medium">{petDetails.breed}</p>
              <p className="text-sm text-gray-600">Breed</p>
            </div>
            <div>
              <p className="text-lg font-medium">{petDetails.age} {petDetails.ageUnit}</p>
              <p className="text-sm text-gray-600">Age</p>
            </div>
            <div>
              <p className="text-lg font-medium capitalize">{petDetails.gender}</p>
              <p className="text-sm text-gray-600">Gender</p>
            </div>
            <div>
              <p className="text-lg font-medium">{petDetails.weight} kg</p>
              <p className="text-sm text-gray-600">Weight</p>
            </div>
            <div>
              <p className="text-lg font-medium">{petDetails.ownerName}</p>
              <p className="text-sm text-gray-600">Owner</p>
            </div>
            <div>
              <p className="text-lg font-medium">{petDetails.ownerContact}</p>
              <p className="text-sm text-gray-600">Contact</p>
            </div>
            <div>
              <p className="text-lg font-medium">{petDetails.microchipNumber || 'N/A'}</p>
              <p className="text-sm text-gray-600">Microchip</p>
            </div>
          </div>
          {petDetails.medicalHistory && (
            <div className="mt-4">
              <h4 className="font-medium text-gray-700">Medical History:</h4>
              <p className="text-sm text-gray-600 mt-1">{petDetails.medicalHistory}</p>
            </div>
          )}
        </div>
      )}

      <div className="bg-white rounded-xl shadow-sm p-4 border border-gray-200">
        <div className="relative">
          <IoSearchOutline className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search treatment history (medications, diagnoses, symptoms...)"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 text-sm rounded-xl border-[1.5px] border-[#F2F2F6] outline-none focus:ring-2 focus:ring-secondary2 focus:border-secondary2 placeholder-gray-400"
          />
        </div>
        {searchQuery && (
          <p className="text-sm text-gray-600 mt-2">
            Found {filteredTreatments.length} record(s) matching "{searchQuery}"
          </p>
        )}
      </div>

      <div className="space-y-4">
        <h2 className="text-xl font-bold text-gray-800">Treatment Records</h2>
        
        <div className="max-h-[600px] overflow-y-auto space-y-4 pr-2">
          {filteredTreatments.map((treatment, index) => {
            const isExpanded = expandedRecords.has(index);
            
            return (
              <div key={index} className="bg-white rounded-xl shadow-sm p-4 border border-gray-200 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-4">
                    <h3 className="text-lg font-semibold text-teal-700">{treatment.petName}</h3>
                    <span className="text-sm bg-secondary text-white px-2 py-1 rounded">
                      {new Date(treatment.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  <button
                    onClick={() => toggleExpanded(index)}
                    className="text-gray-500 hover:text-gray-700 transition-colors"
                  >
                    {isExpanded ? <IoChevronUpOutline size={20} /> : <IoChevronDownOutline size={20} />}
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 text-sm mb-3">
                  {treatment?.diagnosis?.finalDiagnosis && (
                    <div>
                      <span className="font-medium text-gray-700">Diagnosis:</span>
                      <p className="text-gray-600 truncate">{treatment.diagnosis.finalDiagnosis}</p>
                    </div>
                  )}
                  {treatment?.medicationPlan?.medications?.length > 0 && (
                    <div>
                      <span className="font-medium text-gray-700">Medications:</span>
                      <p className="text-gray-600 truncate">
                        {treatment.medicationPlan.medications.length} prescribed
                      </p>
                    </div>
                  )}
                  {treatment?.generalExamination?.vitalParameters?.temperature && (
                    <div>
                      <span className="font-medium text-gray-700">Temperature:</span>
                      <p className="text-gray-600">{treatment.generalExamination.vitalParameters.temperature}°C</p>
                    </div>
                  )}
                </div>

                {isExpanded && (
                  <div className="space-y-4 pt-3 border-t border-gray-100">
                    {treatment?.generalExamination?.vitalParameters && (
                      <div>
                        <h4 className="text-base font-medium mb-2 text-gray-800">Vital Parameters</h4>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm bg-gray-50 p-3 rounded">
                          <p>Temp: {treatment.generalExamination.vitalParameters.temperature}°C</p>
                          <p>Pulse: {treatment.generalExamination.vitalParameters.pulse} bpm</p>
                          <p>Resp: {treatment.generalExamination.vitalParameters.respiration} bpm</p>
                          <p>Capillary: {treatment.generalExamination.vitalParameters.capillary} sec</p>
                        </div>
                      </div>
                    )}

                    {treatment?.Symptoms?.areas?.length > 0 && (
                      <div>
                        <h4 className="text-base font-medium mb-2 text-gray-800">Symptoms</h4>
                        <div className="bg-red-50 p-3 rounded">
                          {treatment.Symptoms.areas.map((area, i) => (
                            <p key={i} className="text-sm mb-1">
                              <strong className="text-red-500">{area.areaName}:</strong> {area.symptoms?.join(', ')}
                            </p>
                          ))}
                          {treatment?.Symptoms?.frequency && (
                            <p className="text-xs text-gray-600 mt-2">
                              Frequency: {treatment.Symptoms.frequency.value} / {treatment.Symptoms.frequency.unit}
                            </p>
                          )}
                        </div>
                      </div>
                    )}

                    {treatment?.diagnosis && (
                      <div>
                        <h4 className="text-base font-medium mb-2 text-gray-800">Diagnosis</h4>
                        <div className="bg-yellow-50 p-3 rounded space-y-1 text-sm">
                          {treatment.diagnosis.suspectedDiagnosis && (
                            <p><strong>Suspected:</strong> {treatment.diagnosis.suspectedDiagnosis}</p>
                          )}
                          {treatment.diagnosis.differentialDiagnosis && (
                            <p><strong>Differential:</strong> {treatment.diagnosis.differentialDiagnosis}</p>
                          )}
                          {treatment.diagnosis.finalDiagnosis && (
                            <p><strong>Final:</strong> {treatment.diagnosis.finalDiagnosis}</p>
                          )}
                        </div>
                      </div>
                    )}

                    {treatment?.medicationPlan?.medications?.length > 0 && (
                      <div>
                        <h4 className="text-base font-medium mb-2 text-gray-800">Medications</h4>
                        <div className="bg-green-50 p-3 rounded">
                          <ul className="space-y-1 text-sm">
                            {treatment.medicationPlan.medications.map((med, i) => (
                              <li key={i} className="flex items-start gap-2">
                                <span className="w-2 h-2 bg-green-400 rounded-full mt-2 flex-shrink-0"></span>
                                <span>
                                  <strong>{med.name}</strong> – {med.dosage} {med.form}, {med.timesPerDay}x / {med.frequency}
                                </span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    )}

                    {treatment?.prophylaxis && (
                      <div>
                        <h4 className="text-base font-medium mb-2 text-gray-800">Prophylaxis</h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm bg-blue-50 p-3 rounded">
                          <div>
                            <p>Vaccination: {treatment.prophylaxis.vaccination?.performed ? '✔️ Done' : '❌ Not done'}</p>
                            {treatment.prophylaxis.vaccination?.nextDate && (
                              <p className="text-xs text-gray-600">Next: {new Date(treatment.prophylaxis.vaccination.nextDate).toLocaleDateString()}</p>
                            )}
                          </div>
                          <div>
                            <p>Deworming: {treatment.prophylaxis.deworming?.performed ? 
                              `✔️ ${treatment.prophylaxis.deworming.type} (${treatment.prophylaxis.deworming.monthsAgo}m ago)` : 
                              '❌ Not done'
                            }</p>
                          </div>
                          <div>
                            <p>Ectoparasites: {treatment.prophylaxis.ectoparasites?.performed ? 
                              `✔️ ${treatment.prophylaxis.ectoparasites.type}` : 
                              '❌ Not done'
                            }</p>
                          </div>
                        </div>
                      </div>
                    )}

                    {treatment?.Feeding?.length > 0 && (
                      <div>
                        <h4 className="text-base font-medium mb-2 text-gray-800">Feeding</h4>
                        <div className="flex flex-wrap gap-2">
                          {treatment.Feeding.map((foodObj, i) => {
                            const type = Object.keys(foodObj)[0];
                            return (
                              <span key={i} className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-xs font-medium">
                                {type}
                              </span>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {treatment?.regularAppointments?.appointments?.length > 0 && (
                      <div>
                        <h4 className="text-base font-medium mb-2 text-gray-800">Regular Appointments</h4>
                        <div className="bg-purple-50 p-3 rounded">
                          <ul className="space-y-1 text-sm">
                            {treatment.regularAppointments.appointments.map((appt, i) => (
                              <li key={i} className="flex items-start gap-2">
                                <span className="w-2 h-2 bg-purple-500 rounded-full mt-2 flex-shrink-0"></span>
                                <span>
                                  {appt.treatmentType} ({appt.subtype}) – every {appt.frequency.value} {appt.frequency.unit}
                                </span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    )}

                    {renderAttachments(treatment)}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {filteredTreatments.length === 0 && !searchQuery && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No treatment records found for this pet.</p>
          </div>
        )}

        {filteredTreatments.length === 0 && searchQuery && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No treatment records match your search criteria.</p>
            <button
              onClick={() => setSearchQuery('')}
              className="mt-2 text-teal-600 hover:text-teal-800 underline"
            >
              Clear search
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ViewPetTreatmentHistory;