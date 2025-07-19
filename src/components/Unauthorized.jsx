import React from 'react';
import { useNavigate } from 'react-router-dom';

const Unauthorized = () => {
  const navigate = useNavigate();
  
  return (
    <div className="unauthorized-container">
      <h1>401 - Unauthorized Access</h1>
      <p>You don't have permission to access this page.</p>
      <button onClick={() => navigate('/')} className="btn btn-primary">
        Back to Login
      </button>
    </div>
  );
};

export default Unauthorized;