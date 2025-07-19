import Sidebar from '../components/Sidebar';
import '../assets/Manager.css';

const Manager = () => {
  const trainers = [
    {
      id: 1,
      name: "Priya",
      role: "Fullstack Developer",
      trainees: 15,
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face"
    },
    {
      id: 2,
      name: "Rithika",
      role: "Fullstack Developer",
      trainees: 15,
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face"
    },
    {
      id: 3,
      name: "Reshma",
      role: "Fullstack Developer",
      trainees: 15,
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face"
    }
  ];

  return (
    <div className="manager-dashboard">    
      <div className="row g-0">
        <div className="col-lg-2 col-md-3">
          <Sidebar />
        </div>
        <div className="col-lg-10 col-md-9 manager-main">
          <div className="manager-content">
            <div className="manager-header">
              <div className="row align-items-center">
                <div className="col-md-6">
                  <h1 className="manager-title">Good Morning!!!</h1>
                  <p className="manager-date">It's Monday 10 May 2025</p>
                </div>
                <div className="col-md-6">
                  <div className="header-actions">
                    <div className="search-container">
                      <input
                        type="text"
                        className="form-control search-input"
                        placeholder="Search"
                      />
                      <button className="search-btn">
                        <i className="fas fa-search"></i>
                      </button>
                    </div>
                    <div className="notification-icon">
                      <i className="fas fa-bell"></i>
                      <span className="notification-badge">1</span>
                    </div>
                    <div className="user-avatar">
                      <img
                        src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=50&h=50&fit=crop&crop=face"
                        alt="User"
                        className="avatar-img"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="stats-section">
              <div className="row g-3"> {/* g-3 adds gutter between columns */}
                <div className="col-lg-4 col-md-6 col-sm-12"> {/* Full width on small screens */}
                  <div className="stat-card total-trainees">
                    <div className="stat-content">
                      <h6>Total Trainees</h6>
                      <h2>500</h2>
                    </div>
                    <div className="stat-icon">
                      <i className="fas fa-users"></i>
                    </div>
                  </div>
                </div>
                <div className="col-lg-4 col-md-6 col-sm-12">
                  <div className="stat-card active-courses">
                    <div className="stat-content">
                      <h6>Active Courses</h6>
                      <h2>15</h2>
                    </div>
                    <div className="stat-icon">
                      <i className="fas fa-book"></i>
                    </div>
                  </div>
                </div>
                <div className="col-lg-4 col-md-6 col-sm-12">
                  <div className="stat-card upcoming-exams">
                    <div className="stat-content">
                      <h6>Upcoming Exams</h6>
                      <h2>12</h2>
                    </div>
                    <div className="stat-icon">
                      <i className="fa-solid fa-file"></i>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="content-section">
              <div className="row g-3">
                <div className="col-lg-6 col-md-12"> {/* Full width on medium and small screens */}
                  <div className="section-card trainers-section">
                    <div className="section-header">
                      <h5>Active Trainers</h5>
                      <button className="btn btn-link view-all-btn">View All</button>
                    </div>
                    <div className="trainers-list">
                      {trainers.map(trainer => (
                        <div key={trainer.id} className="trainer-item">
                          <div className="trainer-info">
                            <img
                              src={trainer.avatar}
                              alt={trainer.name}
                              className="trainer-avatar"
                            />
                            <div className="trainer-details">
                              <h6>{trainer.name}</h6>
                              <p>{trainer.role}</p>
                            </div>
                          </div>
                          <div className="trainer-count">
                            <span>{trainer.trainees} Trainees</span>
                          </div>
                        </div>
                      ))}
                      <button className="btn add-trainer-btn">
                        <i className="fas fa-plus"></i> Add New
                      </button>
                    </div>
                  </div>
                </div>

                <div className="col-lg-6 col-md-12"> {/* Full width on medium and small screens */}
                  <div className="section-card exams-section">
                    <div className="section-header">
                      <h5>Recent Exams</h5>
                      <button className="btn btn-link view-all-btn">View All</button>
                    </div>
                    <div className="exams-list">
                      <div className="exam-item technical">
                        <div className="exam-info">
                          <h6>Technical Questions</h6>
                          <p>Duration: 30 Minutes</p>
                          <p>Total Marks: 30</p>
                        </div>
                        <button className="btn upload-btn">Upload Questions</button>
                      </div>
                      <div className="exam-item practical">
                        <div className="exam-info">
                          <h6>Practical Questions</h6>
                          <p>Duration: 1 Day</p>
                          <p>Total Marks: 70</p>
                        </div>
                        <button className="btn view-btn">View Questions</button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Manager;