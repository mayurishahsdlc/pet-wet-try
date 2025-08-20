import React from 'react';
import homeIcon from '../../images/treatmentIcons/home.svg'; 
import anamnesisIcon from '../../images/treatmentIcons/anamnesis.svg'; 
import diagnosisIcon from '../../images/treatmentIcons/diagnosis.svg'; 
import treatmentIcon from '../../images/treatmentIcons/treatment.svg';
import summaryIcon from '../../images/treatmentIcons/summary.svg';

const TreatmentStepper = ({ 
  currentStep, 
  setStep, 
  isAnamnesisComplete = false, 
  isDiagnosisComplete = false, 
  isTreatmentComplete = false 
}) => {
  const steps = [
    {
      id: 'home',
      label: 'Home',
      icon: homeIcon,
      stepNumber: 1,
      completed: true,
      action: () => setStep && setStep(1)
    },
    {
      id: 'anamnesis',
      label: 'Anamnesis',
      icon: anamnesisIcon,
      stepNumber: 2,
      completed: isAnamnesisComplete,
      action: () => setStep && setStep(2)
    },
    {
      id: 'diagnosis',
      label: 'Diagnosis',
      icon: diagnosisIcon,
      stepNumber: 3,
      completed: isDiagnosisComplete,
      action: () => setStep && setStep("generalExamination")
    },
    {
      id: 'treatment',
      label: 'Treatment',
      icon: treatmentIcon,
      stepNumber: 4,
      completed: isTreatmentComplete,
      action: () => setStep && setStep("medicationPlan")
    },
    {
      id: 'summary',
      label: 'Summary',
      icon: summaryIcon,
      stepNumber: 5,
      completed: false,
      action: () => setStep && setStep("summary")
    }
  ];

  const getCurrentStepNumber = () => {
    const currentStepData = steps.find(step => step.id === currentStep);
    return currentStepData ? currentStepData.stepNumber : 1;
  };

  const getProgressPercentage = () => {
    let completedSteps = 0;
    
    if (steps[0].completed) completedSteps++; 
    if (isAnamnesisComplete) completedSteps++;
    if (isDiagnosisComplete) completedSteps++;
    if (isTreatmentComplete) completedSteps++;
    return Math.max(0, (completedSteps - 1) / 3) * 100;
  };

  return (
    <div className="w-full px-2 sm:px-4 md:px-6 py-2 sm:py-3 md:py-4 bg-white border-b border-gray-200">
      <div className="text-center mb-2 sm:mb-3 md:mb-4 hidden sm:block">
        <h2 className="text-base sm:text-lg md:text-xl font-semibold text-gray-800">Treatment Process</h2>
      </div>

      <div className="flex items-center justify-between relative">

        <div 
          className="absolute top-[16px] sm:top-[18px] md:top-[22px] h-0.5 bg-gray-300 z-0" 
          style={{
            left: `calc(${100 / steps.length}% / 2 + ${100 / steps.length / 4}%)`, 
            right: `calc(${100 / steps.length}% / 2 + ${100 / steps.length / 4}%)` 
          }}
        />

        <div
          className="absolute top-[16px] sm:top-[18px] md:top-[22px] h-0.5 bg-secondary2 z-0 transition-all duration-500"
          style={{
            left: `calc(${100 / steps.length}% / 2 + ${100 / steps.length / 10}%)`,
            width: `calc((${100 - (100 / steps.length * 2)}%) * ${getProgressPercentage() / 100})`
          }}
        />

        {steps.map((step, index) => {
          const isCompleted = step.completed;
          const isActive = step.id === currentStep;
          const isLastStep = index === steps.length - 1;

          return (
            <div
              key={step.id}
              className="flex flex-col items-center relative z-10 cursor-pointer min-w-0 flex-1"
              onClick={step.action}
            >
              <div className={`
                w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center transition-all duration-300 flex-shrink-0 relative z-20 border-2 sm:border-3 md:border-4 border-white shadow-md sm:shadow-lg
                ${isCompleted
                  ? 'bg-secondary2'
                  : isActive
                    ? 'bg-secondary2'
                    : isLastStep
                      ? 'bg-teal-100' 
                      : 'bg-gray-200'
                }
              `}>
                {isCompleted ? (
                  <span className="text-white text-sm sm:text-base md:text-lg font-bold">✓</span>
                ) : (
                  <img 
                    src={step.icon} 
                    alt={step.label}
                    className={`w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 ${
                      isActive || isCompleted ? '' : 
                      isLastStep ? 'filter brightness-0 saturate-100' : 'filter grayscale'
                    }`}
                  />
                )}
              </div>

              <span className={`
                hidden sm:block mt-1 sm:mt-1.5 md:mt-2 text-xs sm:text-sm md:text-base font-medium transition-all duration-300 text-center leading-tight max-w-full
                ${isCompleted || isActive || isLastStep
                  ? 'text-secondary2 font-semibold'
                  : 'text-gray-500'
                }
              `}>
                {step.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default TreatmentStepper;
