
import React from 'react';

interface StepperProps {
  currentStep: number;
}

const steps = ['Address', 'Order Summary', 'Payment'];

const CheckoutStepper: React.FC<StepperProps> = ({ currentStep }) => {
  return (
    <div className="w-full px-4 sm:px-8 py-4 bg-white border-b">
      <div className="flex items-center">
        {steps.map((step, index) => {
          const stepNumber = index + 1;
          const isCompleted = stepNumber < currentStep;
          const isActive = stepNumber === currentStep;

          return (
            <React.Fragment key={step}>
              <div className="flex flex-col items-center text-center w-1/3">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center font-bold transition-colors duration-300 border-2 ${
                    isActive ? 'bg-blue-600 text-white border-blue-600' : isCompleted ? 'bg-green-500 text-white border-green-500' : 'bg-gray-200 text-gray-500 border-gray-200'
                  }`}
                >
                  {isCompleted ? '✓' : stepNumber}
                </div>
                <p className={`mt-2 text-xs font-semibold ${isActive ? 'text-blue-600' : 'text-gray-500'}`}>
                  {step}
                </p>
              </div>
              {index < steps.length - 1 && (
                <div className={`flex-1 h-0.5 mx-2 ${isCompleted || isActive ? 'bg-blue-500' : 'bg-gray-200'}`} />
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
};

export default CheckoutStepper;
