import React from 'react';
import { FaCheck } from 'react-icons/fa';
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
  const isAllProcessesComplete = isAnamnesisComplete && isDiagnosisComplete && isTreatmentComplete;

  const steps = [
    {
      id: 'home',
      label: 'Home',
      icon: homeIcon,
      stepNumber: 1,
      completed: true,
      action: () => setStep && setStep('home')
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
      completed: isAllProcessesComplete && currentStep === "summary",
      action: () => setStep && setStep("summary")
    }
  ];

  const getCurrentStepNumber = () => {
    const stepMapping = {
      'home': 1,
      2: 2,
      3: 2,
      4: 2,
      5: 2,
      6: 2,
      'anamnesis': 2,
      'generalExamination': 3,
      'diagnosisFurtherExamination': 3,
      'furtherExam': 3,
      'diagnosis': 3,
      'medicationPlan': 4,
      'regularAppointment': 4,
      'surgery': 4,
      'healthRecommendations': 4,
      'treatment': 4,
      'summary': 5
    };

    return stepMapping[currentStep] || 1;
  };

  const getProgressPercentage = () => {
    let completedSteps = 1;
    
    if (isAnamnesisComplete) completedSteps++; 
    if (isDiagnosisComplete) completedSteps++;  
    if (isTreatmentComplete) completedSteps++; 
    if (currentStep === "summary" && isAllProcessesComplete) completedSteps++;
    
    return Math.max(0, (completedSteps - 1) / 4) * 100;
  };

  const currentStepNumber = getCurrentStepNumber();
  const totalSteps = steps.length;

  return (
    <div className="w-full px-2 sm:px-4 md:px-6 py-2 sm:py-3 md:py-4 bg-white border-b border-gray-200">
      <div className="text-center mb-2 sm:mb-3 md:mb-4 hidden sm:block">
        <h2 className="text-sm sm:text-base md:text-lg lg:text-xl font-semibold text-gray-800">Treatment Process</h2>
      </div>

      <div className="flex items-center justify-between relative px-1 sm:px-0">
        <div 
          className="absolute top-[12px] xs:top-[14px] sm:top-[16px] md:top-[20px] h-0.5 bg-gray-300 z-0" 
          style={{
            left: '8%',
            right: '8%'
          }}
        />
        
        <div
          className="absolute top-[12px] xs:top-[14px] sm:top-[16px] md:top-[20px] h-0.5 bg-secondary2 z-0 transition-all duration-300"
          style={{
            left: '8%',
            width: `${84 * (getProgressPercentage() / 100)}%`
          }}
        ></div>

        {steps.map((step, index) => {
          const stepNumber = step.stepNumber;
          const isCompleted = step.completed;
          const isActive = currentStepNumber === stepNumber;
          const isLastStep = index === steps.length - 1;
          
          const isSummaryAvailable = isLastStep && isAllProcessesComplete;

          return (
            <div
              key={step.id}
              className="flex flex-col items-center relative z-10 cursor-pointer flex-1 max-w-[60px] xs:max-w-[70px] sm:max-w-[80px] md:max-w-none"
              onClick={step.action}
            >
              <div className={`
                w-6 h-6 xs:w-7 xs:h-7 sm:w-8 sm:h-8 md:w-10 md:h-10 lg:w-12 lg:h-12 
                rounded-full flex items-center justify-center text-xs font-medium 
                transition-all duration-300 flex-shrink-0
                ${isCompleted
                  ? 'bg-secondary2 text-white'
                  : isActive
                    ? 'bg-secondary2 text-white'
                    : isLastStep && isSummaryAvailable
                      ? 'bg-secondary2 text-white'
                      : isLastStep
                        ? 'bg-teal-100 text-teal-600'
                        : 'bg-gray-400 text-white'
                }
              `}>
                {isCompleted ? (
                  <FaCheck className="w-2 h-2 xs:w-2.5 xs:h-2.5 sm:w-3 sm:h-3 md:w-4 md:h-4" />
                ) : (
                  <img 
                    src={step.icon} 
                    alt={step.label}
                    className={`w-3 h-3 xs:w-3.5 xs:h-3.5 sm:w-4 sm:h-4 md:w-5 md:h-5 lg:w-6 lg:h-6 ${
                      isActive ? 'filter brightness-0 invert' : 
                      isLastStep && isSummaryAvailable ? 'filter brightness-0 invert' :
                      isLastStep ? 'filter brightness-0 saturate-100' : 
                      'filter brightness-0 invert'
                    }`}
                  />
                )}
              </div>

              <span className={`
                mt-1 xs:mt-1.5 sm:mt-2 
                text-[8px] xs:text-[9px] sm:text-[10px] md:text-xs lg:text-sm 
                font-medium sm:font-semibold 
                transition-all duration-300 text-center leading-tight 
                w-full px-0.5 overflow-hidden
                ${isCompleted || isActive || (isLastStep && isSummaryAvailable)
                  ? 'text-black'
                  : isLastStep
                    ? 'text-teal-600'
                    : 'text-gray-500'
                }
              `}>
                <span className="block sm:hidden">
                  {step.label === 'Anamnesis' ? 'Anam.' : 
                   step.label === 'Diagnosis' ? 'Diag.' : 
                   step.label === 'Treatment' ? 'Treat.' : 
                   step.label === 'Summary' ? 'Sum.' : 
                   step.label}
                </span>
                <span className="hidden sm:block">
                  {step.label}
                </span>
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default TreatmentStepper;