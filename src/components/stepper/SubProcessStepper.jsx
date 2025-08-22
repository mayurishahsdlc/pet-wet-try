import React from 'react';

const SubProcessStepper = ({ processType, currentSubStep, setStep, completionStatus }) => {
  
  const processSteps = {
    anamnesis: [
      { id: 'home', label: 'Home', icon: '🏠', stepValue: 'home', completed: true },
      { id: 'prophylaxis', label: 'Anamnesis', icon: '💝', stepValue: 2, completed: completionStatus.anamnesis },
      { id: 'generalExamination', label: 'General Examination', icon: '🔬', stepValue: 'generalExamination', active: true },
      { id: 'furtherExamination', label: 'Further Examinations', icon: '🔬', stepValue: 'diagnosisFurtherExamination', completed: false },
      { id: 'diagnosisProcess', label: 'Diagnosis Process', icon: '📝', stepValue: 'furtherExam', completed: false },
      { id: 'treatment', label: 'Treatment', icon: '🔗', stepValue: 'medicationPlan', completed: completionStatus.treatment },
      { id: 'summary', label: 'Summary', icon: '✅', stepValue: 'summary', completed: false }
    ],
    diagnosis: [
      { id: 'home', label: 'Home', icon: '🏠', stepValue: 'home', completed: true },
      { id: 'anamnesis', label: 'Anamnesis', icon: '💝', stepValue: 2, completed: completionStatus.anamnesis },
      { id: 'generalExamination', label: 'General Examination', icon: '🔬', stepValue: 'generalExamination', active: true },
      { id: 'furtherExamination', label: 'Further Examinations', icon: '🔬', stepValue: 'diagnosisFurtherExamination', completed: false },
      { id: 'diagnosisProcess', label: 'Diagnosis Process', icon: '📝', stepValue: 'furtherExam', completed: false },
      { id: 'treatment', label: 'Treatment', icon: '🔗', stepValue: 'medicationPlan', completed: completionStatus.treatment },
      { id: 'summary', label: 'Summary', icon: '✅', stepValue: 'summary', completed: false }
    ],
    treatment: [
      { id: 'home', label: 'Home', icon: '🏠', stepValue: 'home', completed: true },
      { id: 'anamnesis', label: 'Anamnesis', icon: '💝', stepValue: 2, completed: completionStatus.anamnesis },
      { id: 'generalExamination', label: 'General Examination', icon: '🔬', stepValue: 'generalExamination', completed: completionStatus.diagnosis },
      { id: 'furtherExamination', label: 'Further Examinations', icon: '🔬', stepValue: 'diagnosisFurtherExamination', completed: completionStatus.diagnosis },
      { id: 'diagnosisProcess', label: 'Diagnosis Process', icon: '📝', stepValue: 'furtherExam', completed: completionStatus.diagnosis },
      { id: 'treatment', label: 'Treatment', icon: '🔗', stepValue: 'medicationPlan', active: true },
      { id: 'summary', label: 'Summary', icon: '✅', stepValue: 'summary', completed: false }
    ]
  };

  const steps = processSteps[processType] || [];

  const getStepStyle = (step, index) => {
    const isActive = step.active;
    const isCompleted = step.completed;
    
    if (isCompleted) {
      return {
        container: 'text-teal-500',
        circle: 'bg-teal-500 text-white border-teal-500',
        connector: index < steps.length - 1 ? 'bg-teal-500' : ''
      };
    } else if (isActive) {
      return {
        container: 'text-teal-500',
        circle: 'bg-teal-500 text-white border-teal-500',
        connector: index < steps.length - 1 ? 'bg-gray-300' : ''
      };
    } else {
      return {
        container: 'text-gray-400',
        circle: 'bg-white text-gray-400 border-gray-300',
        connector: index < steps.length - 1 ? 'bg-gray-300' : ''
      };
    }
  };

  return (
    <div className="w-full px-4 py-4 mb-4 bg-gray-50 rounded-lg">
      {/* Process Title */}
      <div className="flex items-center justify-center mb-4">
        <div className="flex items-center space-x-2">
          <span className="text-2xl">🔬</span>
          <h3 className="text-lg font-semibold text-gray-800 capitalize">
            {processType} Process
          </h3>
        </div>
        <button 
          className="ml-auto text-gray-400 hover:text-gray-600"
          onClick={() => setStep('home')} // Close sub-stepper
        >
          ✕
        </button>
      </div>

      {/* Sub Steps */}
      <div className="flex items-center justify-between relative overflow-x-auto">
        <div className="flex items-center space-x-8 min-w-max mx-auto">
          {steps.map((step, index) => {
            const styles = getStepStyle(step, index);
            
            return (
              <div key={step.id} className="flex flex-col items-center relative">
                {/* Connector Line */}
                {index < steps.length - 1 && (
                  <div 
                    className={`absolute top-6 left-8 w-16 h-0.5 ${styles.connector} z-0`}
                  />
                )}
                
                {/* Step Circle */}
                <div 
                  className={`
                    relative z-10 w-12 h-12 rounded-full border-2 flex items-center justify-center 
                    cursor-pointer transition-all duration-200 hover:scale-105 
                    ${styles.circle}
                  `}
                  onClick={() => setStep(step.stepValue)}
                >
                  <span className="text-lg">
                    {step.completed ? '✓' : step.icon}
                  </span>
                </div>
                
                {/* Step Label */}
                <span className={`mt-2 text-xs font-medium text-center max-w-20 ${styles.container}`}>
                  {step.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default SubProcessStepper;