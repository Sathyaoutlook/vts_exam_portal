import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import Sidebar from './Sidebar';
import trainer1 from '../assets/images/trainer1.jpg';
import trainer2 from '../assets/images/trainer2.jpg';
import trainer3 from '../assets/images/trainer3.jpg';

const DesignerPage = () => {
  const [showFilter, setShowFilter] = useState(false);
  const [filterData, setFilterData] = useState({
    traineesName: '',
    courseName: '',
    durations: '',
    classMode: 'online'
  });
  const [isFilterApplied, setIsFilterApplied] = useState(false);

  const activeTrainers = [
    {
      id: 1,
      name: 'Priya',
      role: 'UI Designer',
      avatar: trainer1,
      status: 'online'
    },
    {
      id: 2,
      name: 'Rithika',
      role: 'UX Designer',
      avatar: trainer2,
      status: 'online'
    },
    {
      id: 3,
      name: 'Reshma',
      role: 'UI Designer',
      avatar: trainer3,
      status: 'offline'
    }
  ];

  const allTrainees = [
    {
      id: 1,
      name: 'Kavya',
      durations: '90 Days',
      courseName: 'UI/UX Design',
      classMode: 'online',
      email: 'Kavyauiux@vts.in',
      phone: '9156800278',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8cmFuZG9tJTIwcGVvcGxlfGVufDB8fDB8fHww'
    },
    {
      id: 2,
      name: 'Kavya',
      durations: '90 Days',
      courseName: 'UI/UX Design',
      classMode: 'online',
      email: 'Kavyauiux@vts.in',
      phone: '9156800278',
      avatar: 'https://images.unsplash.com/photo-1529626465034-c309a25b5447?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8cmFuZG9tJTIwcGVvcGxlfGVufDB8fDB8fHww'
    },
    {
      id: 3,
      name: 'Kavya',
      durations: '90 Days',
      courseName: 'UI/UX Design',
      classMode: 'online',
      email: 'Kavyauiux@vts.in',
      phone: '9156800278',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fHJhbmRvbSUyMHBlb3BsZXxlbnwwfHwwfHx8MA%3D%3D'
    },
    {
      id: 4,
      name: 'Kavya',
      durations: '90 Days',
      courseName: 'UI/UX Design',
      classMode: 'online',
      email: 'Kavyauiux@vts.in',
      phone: '9156800278',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fHJhbmRvbSUyMHBlb3BsZXxlbnwwfHwwfHx8MA%3D%3D'
    },
    {
      id: 5,
      name: 'Kavya',
      durations: '90 Days',
      courseName: 'UI/UX Design',
      classMode: 'online',
      email: 'Kavyauiux@vts.in',
      phone: '9156800278',
      avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fHJhbmRvbSUyMHBlb3BsZXxlbnwwfHwwfHx8MA%3D%3D'
    },
    {
      id: 6,
      name: 'Kavya',
      durations: '90 Days',
      courseName: 'UI/UX Design',
      classMode: 'online',
      email: 'Kavyauiux@vts.in',
      phone: '9156800278',
      avatar: 'https://images.unsplash.com/photo-1539571696357-abccd90ff0a3?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzJ8fHJhbmRvbSUyMHBlb3BsZXxlbnwwfHwwfHx8MA%3D%3D'
    },
    {
      id: 7,
      name: 'Ramesh',
      durations: '90 Days',
      courseName: 'UI/UX Design',
      classMode: 'offline',
      email: 'Rameshuiux@vts.in',
      phone: '8916800278',
      avatar: 'https://images.unsplash.com/photo-1520607162513-77705c0f5b81?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mzh8fHJhbmRvbSUyMHBlb3BsZXxlbnwwfHwwfHx8MA%3D%3D'
    },
    {
      id: 8,
      name: 'Ramesh',
      durations: '90 Days',
      courseName: 'UI/UX Design',
      classMode: 'offline',
      email: 'Rameshuiux@vts.in',
      phone: '8916800278',
      avatar: 'https://images.unsplash.com/photo-1525134479668-1bee5c760a63?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NDV8fHJhbmRvbSUyMHBlb3BsZXxlbnwwfHwwfHx8MA%3D%3D'
    },
    {
      id: 9,
      name: 'Ramesh',
      durations: '90 Days',
      courseName: 'UI/UX Design',
      classMode: 'offline',
      email: 'Rameshuiux@vts.in',
      phone: '8916800278',
      avatar: 'https://images.unsplash.com/photo-1504257432389-52343bd3eb64?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NTB8fHJhbmRvbSUyMHBlb3BsZXxlbnwwfHwwfHx8MA%3D%3D'
    },
    {
      id: 10,
      name: 'Ramesh',
      durations: '90 Days',
      courseName: 'UI/UX Design',
      classMode: 'offline',
      email: 'Rameshuiux@vts.in',
      phone: '8916800278',
      avatar: 'https://images.unsplash.com/photo-1530268729831-4b0b9e1702a8?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NTZ8fHJhbmRvbSUyMHBlb3BsZXxlbnwwfHwwfHx8MA%3D%3D'
    },
    {
      id: 11,
      name: 'Ramesh',
      durations: '90 Days',
      courseName: 'UI/UX Design',
      classMode: 'offline',
      email: 'Rameshuiux@vts.in',
      phone: '8916800278',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fHJhbmRvbSUyMHBlb3BsZXxlbnwwfHwwfHx8MA%3D%3D'
    },
    {
      id: 12,
      name: 'Ramesh',
      durations: '90 Days',
      courseName: 'UI/UX Design',
      classMode: 'offline',
      email: 'Rameshuiux@vts.in',
      phone: '8916800278',
      avatar: 'https://images.unsplash.com/photo-1525134479668-1bee5c760a63?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NDV8fHJhbmRvbSUyMHBlb3BsZXxlbnwwfHwwfHx8MA%3D%3D'
    },
  ];

  const handleFilterChange = (field, value) => {
    setFilterData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const filteredTrainees = allTrainees.filter(trainee => {
    return (
      trainee.classMode === filterData.classMode &&
      trainee.name.toLowerCase().includes(filterData.traineesName.toLowerCase()) &&
      trainee.courseName.toLowerCase().includes(filterData.courseName.toLowerCase()) &&
      trainee.durations.toLowerCase().includes(filterData.durations.toLowerCase())
    );
  });

  const handleFilterSubmit = () => {
    setShowFilter(false);
    setIsFilterApplied(true);
  };

  return (
    <>
      <div className="designer-layout">
        <Sidebar />
        
        <div className="main-content">
          <div className="header-section">
            <div className="container">
              <div className="row justify-content-center">
                <div className="col-lg-8 col-md-10 col-sm-12">
                  <div className="d-flex justify-content-between align-items-center gap-4 flex-wrap">
                    {!isFilterApplied && (
                      <div className="search-container flex-grow-1">
                        <div className="input-group">
                          <input
                            type="text"
                            className="form-control search-input"
                            placeholder="Search"
                          />
                          <button className="btn search-btn" type="button">
                            <i className="fas fa-search"></i>
                          </button>
                        </div>
                      </div>
                    )}
                    <div className="header-actions d-flex gap-3 flex-wrap">
                      {!isFilterApplied && (
                        <button 
                          className="btn filter-btn"
                          onClick={() => setShowFilter(true)}
                        >
                          <i className="fas fa-filter me-2"></i>
                          Filter
                        </button>
                      )}
                      {!isFilterApplied && (
                        <button className="btn add-trainees-btn">
                          <i className="fas fa-plus me-2"></i>
                          Add Trainees
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="content-section">
            <div className="container">
              <div className="row justify-content-center">
                {!isFilterApplied && (
                  <>
                    <div className="col-lg-6 col-md-8 col-10 mb-4">
                      <div className="card trainers-card mx-auto">
                        <div className="card-header">
                          <h6 className="card-title mb-0">Active Trainers</h6>
                        </div>
                        <div className="card-body">
                          {activeTrainers.map((trainer) => (
                            <div key={trainer.id} className="trainer-item position-relative">
                              <div className="trainer-avatar">
                                <img
                                  src={trainer.avatar}
                                  alt={trainer.name}
                                  className="avatar-circle"
                                />
                                <span className={`status-badge ${trainer.status}`}></span>
                              </div>
                              <div className="trainer-info">
                                <h6 className="trainer-name">{trainer.name}</h6>
                                <p className="trainer-role">{trainer.role}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="col-lg-6 col-md-8 col-10 mb-4">
                      <div className="card exam-card mx-auto">
                        <div className="card-body text-center d-flex flex-column">
                          <button className="btn upload-exam-btn w-100 mb-4">
                            Upload New Exam
                          </button>
                          <div className="exam-dates mt-auto">
                            <div className="exam-date-item">
                              <span className="date">May 15, 2025</span>
                              <span className="time">2:30 PM</span>
                            </div>
                            <div className="exam-date-item">
                              <span className="date">May 16, 2025</span>
                              <span className="time">10:00 AM</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="col-lg-12 col-md-10 col-10">
                      <div className="card upload-card mx-auto">
                        <div className="card-header">
                          <h6 className="card-title mb-0">Upload Question Paper</h6>
                        </div>
                        <div className="card-body">
                          <div className="upload-area">
                            <div className="upload-placeholder">
                              <i className="fas fa-cloud-upload-alt upload-icon"></i>
                              <p className="upload-text">Click or drag file to upload</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </>
                )}
              </div>

              {isFilterApplied && (
                <div className="trainees-section mt-5">
                  <div className="d-flex align-items-center mb-4">
                    <h5 className="mb-0 me-3">Trainer Name</h5>
                    <i className="fas fa-chevron-right text-muted me-3"></i>
                    <h5 className="mb-0 me-3">
                      {filterData.classMode === 'online' ? 'Online Trainees' : 'Offline Trainees'}
                    </h5>
                    <i className="fas fa-chevron-right text-muted"></i>
                  </div>
                  <div className="row">
                    {filteredTrainees.length > 0 ? (
                      filteredTrainees.map((trainee) => (
                        <div key={trainee.id} className="col-xl-4 col-lg-6 col-md-6 col-sm-12 mb-4">
                          <div className="card trainee-detail-card h-100">
                            <div className="card-body d-flex flex-column">
                              <div className="d-flex align-items-center mb-3">
                                <img src={trainee.avatar} alt={trainee.name} className="trainee-avatar-lg me-3" />
                                <h5 className="trainee-name-lg mb-0">{trainee.name}</h5>
                                <button className="btn btn-edit ms-auto">
                                  <i className="fas fa-pencil-alt"></i>
                                </button>
                              </div>
                              <div className="trainee-details flex-grow-1">
                                <p><span className="detail-label">Durations :</span> {trainee.durations}</p>
                                <p><span className="detail-label">Course Name :</span> {trainee.courseName}</p>
                                <p><span className="detail-label">Class Mode :</span> {trainee.classMode === 'online' ? 'Online' : 'Offline'}</p>
                                <p><i className="fas fa-envelope me-2"></i>{trainee.email}</p>
                                <p><i className="fas fa-phone me-2"></i>{trainee.phone}</p>
                              </div>
                              <div className="d-flex justify-content-end mt-3">
                                <button className="btn btn-view-more">View More</button>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="col-12 text-center">
                        <p>No trainees found for the selected filter.</p>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {showFilter && (
          <div className="modal-overlay" onClick={() => setShowFilter(false)}>
            <div className="filter-modal" onClick={(e) => e.stopPropagation()}>
              <div className="modal-header">
                <h5 className="modal-title">Filter By</h5>
                <button 
                  className="btn-close"
                  onClick={() => setShowFilter(false)}
                >
                  &times;
                </button>
              </div>
              <div className="modal-body">
                <div className="form-group mb-3">
                  <label className="form-label">Trainees Name</label>
                  <input
                    type="text"
                    className="form-control"
                    value={filterData.traineesName}
                    onChange={(e) => handleFilterChange('traineesName', e.target.value)}
                  />
                </div>
                <div className="form-group mb-3">
                  <label className="form-label">Course Name</label>
                  <input
                    type="text"
                    className="form-control"
                    value={filterData.courseName}
                    onChange={(e) => handleFilterChange('courseName', e.target.value)}
                  />
                </div>
                <div className="form-group mb-3">
                  <label className="form-label">Durations</label>
                  <input
                    type="text"
                    className="form-control"
                    value={filterData.durations}
                    onChange={(e) => handleFilterChange('durations', e.target.value)}
                  />
                </div>
                <div className="form-group mb-4">
                  <label className="form-label">Class Mode</label>
                  <div className="form-check">
                    <input
                      className="form-check-input"
                      type="radio"
                      name="classMode"
                      id="online"
                      checked={filterData.classMode === 'online'}
                      onChange={() => handleFilterChange('classMode', 'online')}
                    />
                    <label className="form-check-label" htmlFor="online">
                      Online
                    </label>
                  </div>
                  <div className="form-check">
                    <input
                      className="form-check-input"
                      type="radio"
                      name="classMode"
                      id="offline"
                      checked={filterData.classMode === 'offline'}
                      onChange={() => handleFilterChange('classMode', 'offline')}
                    />
                    <label className="form-check-label" htmlFor="offline">
                      Offline
                    </label>
                  </div>
                </div>
                <button 
                  className="btn submit-btn w-100"
                  onClick={handleFilterSubmit}
                >
                  Submit
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      <style jsx>{`
        .designer-layout {
          display: flex;
          min-height: 100vh;
          background-color: #f8f9fa;
          font-family: "Inter", sans-serif;
        }
        .main-content {
          flex: 1;
          margin-left: 250px;
        }
        .header-section {
          background: white;
          padding: 20px 0;
          border-bottom: 1px solid #e9ecef;
          position: sticky;
          top: 0;
          z-index: 1000;
          margin-bottom: 30px;
        }
        .search-container {
          max-width: 400px;
        }
        .search-input {
          border: 2px solid #e9ecef;
          border-right: none;
          padding: 10px 15px;
          font-size: 14px;
          border-radius: 8px 0 0 8px;
        }
        .search-input:focus {
          border-color: #d4e157;
          box-shadow: none;
        }
        .search-btn {
          background-color: #d4e157;
          border: 2px solid #d4e157;
          color: #333;
          height: 44px;
          border-radius: 0 8px 8px 0;
        }
        .search-btn:hover {
          background-color: #c0ca33;
          border-color: #c0ca33;
        }
        .header-actions {
          display: flex;
          gap: 10px;
        }
        .filter-btn {
          background-color: #6c757d;
          color: white;
          border: none;
          padding: 10px 20px;
          border-radius: 8px;
          font-size: 14px;
        }
        .filter-btn:hover {
          background-color: #5a6268;
          color: white;
        }
        .add-trainees-btn {
          background-color: #343a40;
          color: white;
          border: none;
          padding: 10px 20px;
          border-radius: 8px;
          font-size: 14px;
        }
        .add-trainees-btn:hover {
          background-color: #23272b;
          color: white;
        }
        .content-section {
          padding: 30px 0;
        }
        .card {
          border: none;
          border-radius: 12px;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
        }
        .card-header {
          background: transparent;
          border-bottom: 1px solid rgba(0, 0, 0, 0.1);
          padding: 20px 20px 15px;
        }
        .card-title {
          font-size: 16px;
          font-weight: 600;
          color: #333;
        }
        .card-body {
          padding: 20px;
        }
        .trainers-card {
          background: #E7F7AB;
          width: 90%;
          position: relative;
          left: 35px;
        }
        .trainer-item {
          display: flex;
          align-items: center;
          margin-bottom: 20px;
          position: relative;
        }
        .trainer-avatar {
          position: relative;
          margin-right: 15px;
        }
        .avatar-circle {
          width: 50px;
          height: 50px;
          border-radius: 50%;
          object-fit: cover;
          border: 2px solid #fff;
          box-shadow: 0 2px 4px rgba(0,0,0,0.1);
        }
        .status-badge {
          position: absolute;
          bottom: 0;
          right: 0;
          width: 12px;
          height: 12px;
          border-radius: 50%;
          border: 2px solid white;
        }
        .status-badge.online {
          background-color: #4CAF50;
        }
        .status-badge.offline {
          background-color: #9E9E9E;
        }
        .trainer-info {
          flex: 1;
        }
        .trainer-name {
          font-size: 16px;
          font-weight: 600;
          color: #333;
          margin: 0;
        }
        .trainer-role {
          font-size: 14px;
          color: #666;
          margin: 0;
        }
        .upload-card {
          background: white;
          width: 90%;
        }
        .upload-area {
          min-height: 200px;
          border: 2px dashed #d4e157;
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.3s ease;
        }
        .upload-area:hover {
          background-color: #f8f9fa;
          border-color: #c0ca33;
        }
        .upload-placeholder {
          text-align: center;
          color: #666;
        }
        .upload-icon {
          font-size: 48px;
          color: #d4e157;
          margin-bottom: 15px;
          display: block;
        }
        .upload-text {
          margin: 0;
          font-size: 14px;
        }
        .exam-card {
          background: #E7F7AB;
        }
        .upload-exam-btn {
          background-color: #d4e157;
          color: #333;
          border: none;
          padding: 12px 24px;
          border-radius: 8px;
          font-weight: 500;
        }
        .upload-exam-btn:hover {
          background-color: #c0ca33;
          color: #333;
        }
        .exam-dates {
          display: flex;
          flex-direction: column;
          gap: 15px;
        }
        .exam-date-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 10px;
          background: rgba(255, 255, 255, 0.5);
          border-radius: 6px;
        }
        .date {
          font-weight: 500;
          color: #333;
        }
        .time {
          font-size: 14px;
          color: #666;
        }
        .modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.5);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1050;
          padding: 20px;
        }
        .filter-modal {
          background: white;
          border-radius: 12px;
          width: 100%;
          max-width: 400px;
          max-height: 90vh;
          overflow-y: auto;
        }
        .modal-header {
          padding: 20px 20px 15px;
          border-bottom: 1px solid #e9ecef;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .modal-title {
          font-size: 18px;
          font-weight: 600;
          color: #333;
          margin: 0;
        }
        .btn-close {
          background: none;
          border: none;
          font-size: 24px;
          color: #666;
          cursor: pointer;
          padding: 0;
          width: 30px;
          height: 30px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .btn-close:hover {
          color: #333;
        }
        .modal-body {
          padding: 20px;
        }
        .form-label {
          font-weight: 500;
          color: #333;
          margin-bottom: 8px;
        }
        .form-control {
          border: 2px solid #e9ecef;
          border-radius: 6px;
          padding: 10px 12px;
          font-size: 14px;
        }
        .form-control:focus {
          border-color: #d4e157;
          box-shadow: none;
        }
        .form-check {
          margin-bottom: 10px;
        }
        .form-check-input {
          border: 2px solid #666;
        }
        .form-check-input:checked {
          background-color: #666;
          border-color: #666;
        }
        .form-check-label {
          color: #333;
          font-size: 14px;
        }
        .submit-btn {
          background-color: #d4e157;
          color: #333;
          border: none;
          padding: 12px 24px;
          border-radius: 6px;
          font-weight: 500;
        }
        .submit-btn:hover {
          background-color: #c0ca33;
          color: #333;
        }

        .trainees-section {
            margin-left: 30px;
        }

        .trainee-detail-card {
          background: #E7F7AB;
          border-radius: 12px;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
          padding: 15px;
          height: 300px; /* Adjusted height */
          width: 93%; /* Ensure it takes full column width */
        }

        .trainee-avatar-lg {
          width: 50px;
          height: 50px;
          border-radius: 50%;
          object-fit: cover;
          border: 3px solid #fff;
          box-shadow: 0 2px 6px rgba(0,0,0,0.1);
        }

        .trainee-name-lg {
          font-size: 16px;
          font-weight: 700;
          color: #333;
        }

        .btn-edit {
          background: none;
          border: none;
          color: #666;
          font-size: 16px;
          padding: 0;
        }

        .btn-edit:hover {
          color: #333;
        }

        .trainee-details p {
          font-size: 13px;
          color: #555;
          margin-bottom: 6px;
          display: flex;
          align-items: center;
        }

        .trainee-details .detail-label {
          font-weight: 600;
          color: #333;
          margin-right: 5px;
        }

        .trainee-details i {
          color: #666;
        }

        .btn-view-more {
          background-color: #343a40;
          color: white;
          border: none;
          padding: 8px 15px;
          border-radius: 6px;
          font-weight: 500;
          transition: background-color 0.2s ease;
          font-size: 13px;
          width: auto; /* Allow button to size based on content */
          align-self: flex-end; /* Align to the right within flex column */
        }

        .btn-view-more:hover {
          background-color: #23272b;
        }

        @media (max-width: 1199px) {
          .main-content {
            margin-left: 220px;
          }
        }
        @media (max-width: 991px) {
          .main-content {
            margin-left: 0;
          }
          .header-actions {
            justify-content: flex-start;
          }
          .search-container {
            max-width: none;
          }
          .trainee-detail-card {
            height: auto; /* Allow height to adjust on smaller screens */
          }
        }
        @media (max-width: 768px) {
          .header-section {
            padding: 15px 0;
          }
          .content-section {
            padding: 20px 0;
          }
          .header-actions {
            flex-direction: column;
            gap: 8px;
          }
          .filter-btn, .add-trainees-btn {
            width: 100%;
          }
          .card-body {
            padding: 15px;
          }
          .card-header {
            padding: 15px 15px 10px;
          }
          .trainers-card,
          .exam-card,
          .upload-card {
            width: 100%;
            left: 0;
          }
        }
        @media (max-width: 576px) {
          .modal-overlay {
            padding: 10px;
          }
          .filter-modal {
            max-height: 95vh;
          }
          .modal-header {
            padding: 15px 15px 10px;
          }
          .modal-body {
            padding: 15px;
          }
          .trainer-item {
            margin-bottom: 15px;
          }
          .avatar-circle {
            width: 45px;
            height: 45px;
          }
          .exam-date-item {
            flex-direction: column;
            text-align: center;
            gap: 5px;
          }
          .trainers-card{
            position: static;
          }
          .d-flex.justify-content-between.align-items-center.gap-4.flex-wrap {
            flex-direction: column;
            align-items: stretch !important;
          }
          .search-container {
            width: 100%;
          }
          .header-actions {
            width: 100%;
          }
        }
        @media (max-width: 400px) {
          .upload-area {
            min-height: 120px;
          }
          .upload-icon {
            font-size: 36px;
          }
          .upload-text {
            font-size: 12px;
          }
        }
      `}</style>
    </>
  );
};

export default DesignerPage;
