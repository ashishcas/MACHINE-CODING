import React, { useState, useEffect } from 'react';
import './style.css';

const ProgressBar = () => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => (prev >= 100 ? 0 : prev + 10));
    }, 800);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="progress-bar-wrapper">
      <h1>Progress Bar Demo</h1>
      <div className="progress-bar-container">
        <div 
          className="progress-bar-fill" 
          style={{ width: `${progress}%` }}
        >
          <span className="progress-label">{progress}%</span>
        </div>
      </div>
      <button className="reset-btn" onClick={() => setProgress(0)}>Reset</button>
    </div>
  );
};

export default ProgressBar;
