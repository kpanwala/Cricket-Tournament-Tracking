import React, { useState } from 'react';
import './stepper.css';

const Stepper = ({activeStep, steps, onStepClick, maxTraversed}) => {
  return (
    <div className="stepper-container">
      <div className="stepper-wrapper">
        {
          steps!=null && steps!=undefined && steps?.map((step, index) => {
            const stepNumber = index + 1;
            const isCompleted = activeStep > stepNumber;
            const isActive = activeStep === stepNumber;

            return (
              <div key={index} className="step-item" onClick={() => {if(stepNumber <= maxTraversed) onStepClick(stepNumber)}} style={{ cursor: 'pointer' }}>
                {index !== 0 && (
                  <div className={`line ${activeStep >= stepNumber ? 'line-active' : ''}`}></div>
                )}
                
                <div className={`step-circle ${isActive ? 'active' : ''} ${isCompleted ? 'completed' : ''}`}>
                  {isCompleted ? '✓' : stepNumber}
                </div>
                
                <span className={`step-label ${isActive ? 'label-active' : ''}`}>
                  {step}
                </span>
              </div>
            );
          })
        }
      </div>
    </div>
  );
};

export default Stepper;