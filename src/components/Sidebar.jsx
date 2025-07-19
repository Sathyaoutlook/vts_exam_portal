import React, { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import '../assets/Sidebar.css';

import overviewIcon from '../assets/overview-icon.png';
import designingIcon from '../assets/designing-icon.png';
import developmentIcon from '../assets/development.png';
import examIcon from '../assets/exam-icon.png';
import resultIcon from '../assets/result-icon.png';
import vtsLogo from '../assets/VTS_LOGO_1.png';

const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(window.innerWidth >= 992);

  useEffect(() => {
    const handleResize = () => {
      setIsOpen(window.innerWidth >= 992);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const toggleSidebar = () => setIsOpen(!isOpen);
  const closeSidebar = () => window.innerWidth < 992 && setIsOpen(false);

  const menuItems = [
    { icon: overviewIcon, text: 'Overview', path: '/overview' },
    { icon: designingIcon, text: 'Designing', path: '/designing' },
    { icon: developmentIcon, text: 'Development', path: '/development' },
    { icon: examIcon, text: 'Exam', path: '/exam' },
    { icon: resultIcon, text: 'Result', path: '/Resultpage' }
  ];

  return (
    <>
      <button
        className="btn btn-dark d-lg-none position-fixed"
        style={{
          top: '15px',
          right: '5px',
          zIndex: 1100,
          border: 'none',
          borderRadius: '5px',
          padding: '8px 12px'
        }}
        onClick={toggleSidebar}
      >
        <span style={{ fontSize: '20px', color: 'white' }}>☰</span>
      </button>

      {isOpen && window.innerWidth < 992 && (
        <div
          className="position-fixed d-lg-none"
          style={{
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0,0,0,0.5)',
            zIndex: 1040
          }}
          onClick={closeSidebar}
        />
      )}

      <div
        className={`position-fixed d-flex flex-column ${isOpen ? 'translate-x-0' : 'translate-x-n100'} d-lg-flex`}
        style={{
          top: 0,
          left: 0,
          width: '280px',
          height: '100vh',
          backgroundColor: '#1a1a1a',
          zIndex: 1050,
          transition: 'transform 0.3s ease-in-out',
          transform: isOpen ? 'translateX(0)' : 'translateX(-100%)'
        }}
      >
        <div className="d-flex align-items-center justify-content-between p-3" style={{ backgroundColor: '#f8f9fa' }}>
          <div className="d-flex align-items-center">
            <div
              className="rounded-circle d-flex align-items-center justify-content-center me-3"
              style={{
                width: '75px',
                height: '75px',
                border: '1px solid #4CAF50',
                overflow: 'hidden'
              }}
            >
              <img
                src={vtsLogo}
                alt="VTS Logo"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover'
                }}
              />
            </div>
            <div>
              <h5 className="mb-0 text-dark fw-bold">VTS Exam</h5>
              <small className="text-dark fw-bold fs-5">Portal</small>
            </div>
          </div>
          <button
            className="btn btn-link text-white d-lg-none p-0"
            onClick={closeSidebar}
            style={{ fontSize: '20px', textDecoration: 'none' }}
          >
            ×
          </button>
        </div>

        <div className="flex-column px-3 py-4">
          {menuItems.map((item, index) => (
            <NavLink
              key={index}
              to={item.path}
              onClick={closeSidebar}
              className={({ isActive }) => 
                `d-flex align-items-center p-3 rounded ${
                  isActive ? 'text-warning fw-bold' : 'text-light hover-bg-secondary'
                } text-decoration-none mb-3`
              }
              style={{
                transition: 'background-color 0.2s ease',
                fontSize: '18px'
              }}
            >
              <img
                src={item.icon}
                alt={item.text}
                className="me-3"
                style={{
                  width: '24px',
                  height: '24px',
                  filter: ({ isActive }) => isActive ? 'brightness(1.5) saturate(1.5)' : 'none'
                }}
              />
              <span>{item.text}</span>
            </NavLink>
          ))}
        </div>
      </div>
    </>
  );
};

export default Sidebar;