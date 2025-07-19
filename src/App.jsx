import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Manager from './components/Manager';
import Exam from './components/Exam';
import DesignerPage from './components/DesignerPage';
import ResultsPage from './components/ResultsPage';
import Login from './components/Login';
import ProtectedRoute from './components/ProtectedRoute';
import Unauthorized from './components/Unauthorized';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/unauthorized" element={<Unauthorized />} />
        
        <Route path="/Manager" element={
          <ProtectedRoute allowedRoles={['Admin']}>
            <Manager />
          </ProtectedRoute>
        } />
        
        <Route path="/exam" element={
          <ProtectedRoute allowedRoles={['Admin', 'Trainer', 'Trainee']}>
            <Exam />
          </ProtectedRoute>
        } />
        
        <Route path="/designing" element={
          <ProtectedRoute allowedRoles={['Admin', 'Trainer']}>
            <DesignerPage />
          </ProtectedRoute>
        } />
        
        <Route path="/Resultpage" element={
          <ProtectedRoute allowedRoles={['Admin', 'Trainer']}>
            <ResultsPage />
          </ProtectedRoute>
        } />
      </Routes>
    </BrowserRouter>
  );
}

export default App;