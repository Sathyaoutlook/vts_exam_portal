import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import Sidebar from './Sidebar';

const Exam = () => {
  const [currentStep, setCurrentStep] = useState(1); 
  const [answers, setAnswers] = useState({});

  const questions = [
    { id: 1, text: "where label text can be aligned ?" },
    { id: 2, text: "where label text can be aligned ?" },
    { id: 3, text: "where label text can be aligned ?" },
    { id: 4, text: "where label text can be aligned ?" },
    { id: 5, text: "where label text can be aligned ?" },
    { id: 6, text: "where label text can be aligned ?" },
    { id: 7, text: "where label text can be aligned ?" },
    { id: 8, text: "where label text can be aligned ?" },
    { id: 9, text: "where label text can be aligned ?" },
    { id: 10, text: "where label text can be aligned ?" }
  ];

  const options = ["Top", "Right", "Center", "Left"];

  const handleAnswerChange = (questionId, answer) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: answer
    }));
  };

  const handleNext = () => {
    setCurrentStep(2);
  };

  const handlePrevious = () => {
    setCurrentStep(1);
  };

  const handleSubmit = () => {
    setCurrentStep(3);
  };

  const handleDone = () => {
    // Reset or redirect as needed
    setCurrentStep(1);
    setAnswers({});
  };

  const renderQuestions = (startIndex, endIndex) => {
    return questions.slice(startIndex, endIndex).map((question) => (
      <div key={question.id} className="question-item mb-4">
        <div className="question-text mb-3">
          <span className="fw-medium">{question.id}. {question.text}</span>
        </div>
        <div className="options-container">
          <div className="options-grid">
            {options.map((option) => (
              <div key={option} className="option-wrapper">
                <div className="form-check option-item">
                  <input
                    className="form-check-input"
                    type="radio"
                    name={`question-${question.id}`}
                    id={`q${question.id}-${option.toLowerCase()}`}
                    value={option}
                    checked={answers[question.id] === option}
                    onChange={() => handleAnswerChange(question.id, option)}
                  />
                  <label 
                    className="form-check-label" 
                    htmlFor={`q${question.id}-${option.toLowerCase()}`}
                  >
                    {option}
                  </label>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    ));
  };

  const renderQuestionsScreen = () => (
    <div className="exam-content">
      <div className="exam-header text-center mb-4">
        <h2 className="exam-title">Figma Technical Questions</h2>
      </div>
      
      <div className="questions-box">
        <div className="questions-container">
          {currentStep === 1 && renderQuestions(0, 5)}
          {currentStep === 2 && renderQuestions(5, 10)}
        </div>

        <div className="navigation-buttons d-flex justify-content-center gap-3 mt-4">
          {currentStep === 1 ? (
            <button 
              className="btn btn-next px-4 py-2"
              onClick={handleNext}
            >
              Next
            </button>
          ) : (
            <>
              <button 
                className="btn btn-previous px-4 py-2"
                onClick={handlePrevious}
              >
                Previous
              </button>
              <button 
                className="btn btn-submit px-4 py-2"
                onClick={handleSubmit}
              >
                Submit
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );

  const renderCompletionScreen = () => (
    <div className="completion-screen text-center">
      <div className="success-icon-container mb-4">
        <div className="success-background">
          <div className="success-circle">
            <svg width="60" height="60" viewBox="0 0 60 60" fill="none">
              <circle cx="30" cy="30" r="25" fill="#22C55E" stroke="#22C55E" strokeWidth="2"/>
              <path d="M20 30L26 36L40 22" stroke="white" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
        </div>
      </div>
      
      <div className="completion-message mb-4">
        <h3 className="thank-you-text">Thank You your response</h3>
        <h3 className="submitted-text">has been submitted</h3>
      </div>
      
      <button 
        className="btn btn-done px-5 py-2"
        onClick={handleDone}
      >
        Done
      </button>
    </div>
  );

  return (
    <>
      <div className="exam-layout">
        <Sidebar />
        <div className="exam-main-content">
          <div className="exam-container">
            {currentStep === 3 ? renderCompletionScreen() : renderQuestionsScreen()}
          </div>
        </div>
      </div>
      
      <style jsx>{`
        .exam-layout {
          display: flex;
          min-height: 100vh;
        }

        .exam-main-content {
          flex: 1;
          background-color: none;
        }

        .exam-container {
          background-color: none;
          min-height: 100vh;
          padding: 20px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .exam-content {
          background-color: none;
          border-radius: 8px;
          padding: 40px;
          width: 100%;
          max-width: 800px;
          margin: 0 auto;
        }

        .questions-box {
          background: #E7F7AB9E;
          border-radius: 8px;
          padding: 40px;
        }

        .exam-title {
          color: #333;
          font-size: 1.8rem;
          font-weight: 600;
          margin-bottom: 0;
        }

        .questions-container {
          margin: 30px 0;
        }

        .question-item {
          margin-bottom: 2.5rem;
        }

        .question-text {
          color: #333;
          font-size: 1.1rem;
          line-height: 1.5;
          font-weight: 500;
        }

        .options-container {
          margin-top: 1.2rem;
          margin-left: 20px;
        }

        .options-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 12px 16px;
          width: 100%;
        }

        .option-wrapper {
          display: flex;
          width: 100%;
        }

        .option-item {
          display: flex;
          align-items: center;
          padding: 12px 16px;
          border-radius: 8px;
          transition: all 0.2s ease;
          width: 100%;
          min-height: 48px;
          border: 1px solid transparent;
          cursor: pointer;
        }

        .option-item:hover {
          background-color: rgba(212, 225, 87, 0.15);
          border-color: rgba(212, 225, 87, 0.3);
        }

        .form-check-input {
          width: 18px;
          height: 18px;
          border: 2px solid #666;
          margin: 0;
          margin-right: 12px;
          flex-shrink: 0;
          position: relative;
          cursor: pointer;
        }

        .form-check-input:checked {
          background-color: #666;
          border-color: #666;
        }

        .form-check-input:focus {
          box-shadow: 0 0 0 0.2rem rgba(102, 102, 102, 0.25);
          border-color: #666;
        }

        .form-check-label {
          color: #333;
          font-size: 0.95rem;
          cursor: pointer;
          user-select: none;
          flex: 1;
          line-height: 1.4;
          margin: 0;
          font-weight: 400;
        }

        .btn-previous {
          background-color: #1a365d;
          color: white;
          border: none;
          border-radius: 4px;
          font-weight: 500;
        }

        .btn-previous:hover {
          background-color: #2d3748;
          color: white;
        }

        .btn-next, .btn-submit {
          background-color: #d4e157;
          color: #333;
          border: none;
          border-radius: 4px;
          font-weight: 500;
        }

        .btn-next:hover, .btn-submit:hover {
          background-color: #c0ca33;
          color: #333;
        }

        .completion-screen {
          background-color: none;
          padding: 60px 40px;
          border-radius: 8px;
          width: 100%;
          max-width: 600px;
          margin: 0 auto;
        }

        .success-background {
          position: relative;
          width: 120px;
          height: 120px;
          margin: 0 auto;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .success-background::before {
          content: '';
          position: absolute;
          width: 100%;
          height: 100%;
          border-radius: 50%;
          background: linear-gradient(45deg, #e8f5e9, #c8e6c9);
          opacity: 0.3;
        }

        .success-circle {
          position: relative;
          z-index: 1;
        }

        .thank-you-text, .submitted-text {
          color: #333;
          font-size: 1.5rem;
          font-weight: 400;
          margin: 0;
          line-height: 1.3;
        }

        .btn-done {
          background-color: #d4e157;
          color: #333;
          border: none;
          border-radius: 4px;
          font-weight: 500;
          font-size: 1.1rem;
        }

        .btn-done:hover {
          background-color: #c0ca33;
          color: #333;
        }

        /* Large screens */
        @media (min-width: 1200px) {
          .exam-layout {
            margin-left: 270px;
          }
          
          .exam-content {
            max-width: 1000px;
          }
          
          .options-grid {
            grid-template-columns: repeat(4, 1fr);
            gap: 12px 20px;
          }
        }

        /* Medium-large screens (1025px - 1199px) */
        @media (max-width: 1199px) and (min-width: 1025px) {
          .exam-layout {
            margin-left: 270px;
          }
          
          .exam-container {
            padding: 20px;
          }

          .exam-content {
            padding: 30px;
            max-width: 900px;
          }

          .questions-box {
            padding: 35px;
          }
          
          .exam-title {
            font-size: 1.7rem;
            margin-bottom: 1.5rem;
          }

          .question-item {
            margin-bottom: 2.5rem;
          }
          
          .options-grid {
            grid-template-columns: repeat(4, 1fr);
            gap: 12px 18px;
          }
        }

        /* Tablets and small laptops (769px - 1024px) */
        @media (max-width: 1024px) and (min-width: 769px) {
          .exam-layout {
            margin-left: 250px;
          }
          
          .exam-container {
            padding: 15px;
          }

          .exam-content {
            padding: 25px 20px;
            max-width: 750px;
          }

          .questions-box {
            padding: 30px 25px;
          }

          .exam-title {
            font-size: 1.6rem;
            margin-bottom: 1.25rem;
          }

          .question-text {
            font-size: 1rem;
            margin-bottom: 1rem;
          }

          .question-item {
            margin-bottom: 2rem;
          }

          .options-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 10px 16px;
          }

          .navigation-buttons {
            margin-top: 2rem;
          }

          .completion-screen {
            padding: 45px 25px;
            max-width: 450px;
          }

          .thank-you-text, .submitted-text {
            font-size: 1.4rem;
          }
        }

        /* iPad and tablet portrait (768px) - CENTERED LAYOUT */
        @media (max-width: 768px) and (min-width: 577px) {
          .exam-layout {
            flex-direction: column;
            margin-left: 0;
            justify-content: center;
            align-items: center;
          }

          .exam-main-content {
            margin-left: 0;
            width: 100%;
            max-width: 700px;
          }

          .exam-container {
            padding: 20px;
            justify-content: center;
          }

          .exam-content {
            padding: 30px 25px;
            max-width: 650px;
          }

          .questions-box {
            padding: 30px 25px;
          }

          .exam-title {
            font-size: 1.5rem;
            margin-bottom: 1.5rem;
          }
          
          .question-text {
            font-size: 1rem;
          }
          
          .form-check-label {
            font-size: 0.9rem;
          }

          .options-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 10px 14px;
          }

          .completion-screen {
            padding: 40px 30px;
            max-width: 500px;
          }

          .thank-you-text, .submitted-text {
            font-size: 1.3rem;
          }

          .success-background {
            width: 100px;
            height: 100px;
          }

          .success-circle svg {
            width: 50px;
            height: 50px;
          }
        }

        /* Mobile devices (max-width: 576px) */
        @media (max-width: 576px) {
          .exam-layout {
            flex-direction: column;
            margin-left: 0;
          }

          .exam-main-content {
            margin-left: 0;
          }

          .exam-container {
            padding: 15px;
            min-height: auto;
          }

          .exam-content {
            padding: 20px 15px;
          }

          .questions-box {
            padding: 20px 15px;
          }

          .exam-title {
            font-size: 1.3rem;
            margin-bottom: 1rem;
            margin-right: 25px;
          }

          .question-text {
            font-size: 0.9rem;
            margin-bottom: 1rem;
          }
          
          .question-item {
            margin-bottom: 1.8rem;
          }

          .options-grid {
            grid-template-columns: 1fr;
            gap: 8px;
          }

          .option-item {
            padding: 10px 12px;
            min-height: 44px;
          }
          
          .form-check-input {
            width: 16px;
            height: 16px;
            margin-right: 10px;
          }

          .form-check-label {
            font-size: 0.85rem;
          }

          .navigation-buttons {
            flex-direction: column;
            gap: 10px !important;
            margin-top: 1.5rem;
          }

          .navigation-buttons .btn {
            width: 100%;
            padding: 12px 20px;
            font-size: 1rem;
          }

          .completion-screen {
            padding: 30px 15px;
          }
          
          .thank-you-text, .submitted-text {
            font-size: 1.1rem;
          }

          .success-background {
            width: 80px;
            height: 80px;
          }

          .success-circle svg {
            width: 40px;
            height: 40px;
          }
          
          .btn-done {
            padding: 12px 30px;
            font-size: 1rem;
          }
        }

        /* Extra small devices (max-width: 400px) */
        @media (max-width: 400px) {
          .exam-container {
            padding: 10px;
          }
          
          .exam-content {
            padding: 15px 10px;
          }

          .questions-box {
            padding: 15px 10px;
          }
          
          .exam-title {
            font-size: 1.2rem;
          }
          
          .question-text {
            font-size: 0.85rem;
          }
          
          .option-item {
            padding: 8px 10px;
            min-height: 40px;
          }
          
          .form-check-input {
            width: 14px;
            height: 14px;
            margin-right: 8px;
          }
          
          .form-check-label {
            font-size: 0.8rem;
          }
          
          .thank-you-text, .submitted-text {
            font-size: 1rem;
          }
          
          .completion-screen {
            padding: 25px 10px;
          }
        }

        /* Landscape mobile phones */
        @media (max-height: 500px) and (max-width: 900px) {
          .exam-container {
            min-height: auto;
            padding: 10px;
          }
          
          .exam-content {
            padding: 15px;
          }
          
          .questions-box {
            padding: 20px;
          }
          
          .completion-screen {
            padding: 20px 15px;
          }
        }
      `}</style>
    </>
  );
};

export default Exam;