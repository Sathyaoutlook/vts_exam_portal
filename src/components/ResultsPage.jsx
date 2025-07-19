import React from "react";
import Sidebar from "./Sidebar";
import "bootstrap/dist/css/bootstrap.min.css";
import "../assets/ResultPage.css";

function ResultPage() {
  const trainees = [
    { name: "Kavya", trainer: "Priya", tech: 20, practical: 40 },
    { name: "Diya", trainer: "Priya", tech: 10, practical: 50 },
    { name: "Geetha", trainer: "Priya", tech: 15, practical: 45 },
    { name: "Keerthi", trainer: "Priya", tech: 10, practical: 60 },
    { name: "Sujitha", trainer: "Priya", tech: 20, practical: 30 },
    { name: "Ramu", trainer: "Priya", tech: 25, practical: 60 },
    { name: "Ram", trainer: "Priya", tech: 15, practical: 30 },
  ];

  return (
    <div className="d-flex">
      <Sidebar />
      <div className="container-fluid p-4">
        <div className="row mb-4">
          <div className="col-md-3 col-6 mb-3">
            <div className="p-3 text-center rounded-3">
              <h6>Total Trainees</h6>
              <h4>15</h4>
            </div>
          </div>
          <div className="col-md-3 col-6 mb-3">
            <div className="p-3 text-center rounded-3">
              <h6>Total Marks</h6>
              <h4>100</h4>
            </div>
          </div>
          <div className="col-md-3 col-6 mb-3">
            <div className="p-3 text-center rounded-3">
              <h6>No of Student Present</h6>
              <h4>10</h4>
            </div>
          </div>
          <div className="col-md-3 col-6 mb-3">
            <div className="p-3 text-center rounded-3">
              <h6>No of Student Absent</h6>
              <h4>5</h4>
            </div>
          </div>
        </div>

        <div className="table-responsive">
          <table className="table text-center">
            <thead>
              <tr>
                <th>S.no</th>
                <th>Trainee's Name</th>
                <th>Trainer Name</th>
                <th>Technical Marks (Out of 30)</th>
                <th>Practical Marks (Out of 70)</th>
                <th>Total Marks</th>
              </tr>
            </thead>
            <tbody>
              {trainees.map((t, index) => (
                <tr key={index}>
                  <td>{index + 1}.</td>
                  <td>{t.name}</td>
                  <td>{t.trainer}</td>
                  <td>{t.tech}</td>
                  <td>{t.practical}</td>
                  <td>{t.tech + t.practical}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="d-flex justify-content-center gap-3 mt-4">
          <button className="btn btn-dark px-4">Download</button>
          <button className="btn edit-btn">
            Edit
          </button>
        </div>
      </div>
    </div>
  );
}

export default ResultPage;