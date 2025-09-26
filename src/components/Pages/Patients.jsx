// src/components/Pages/Patients.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './Patients.css';

// Mock data for patients
const mockPatients = [
  {
    id: 1,
    name: "Alice Johnson",
    email: "alice.johnson@email.com",
    phone: "+1 (555) 123-4567",
    age: 34,
    gender: "Female",
    condition: "Hypertension",
    status: "active",
    doctor: "Dr. John Smith",
    lastAppointment: "2024-01-15",
    nextAppointment: "2024-01-22",
    totalAppointments: 8,
    timelineData: [
      { date: '01/15', value: 85, sleep: 7.2, mood: 4, water: 2.1, activity: 'Moderate' },
      { date: '01/16', value: 78, sleep: 6.8, mood: 3, water: 1.9, activity: 'Light' },
      { date: '01/17', value: 92, sleep: 8.1, mood: 5, water: 2.4, activity: 'High' },
      { date: '01/18', value: 88, sleep: 7.5, mood: 4, water: 2.2, activity: 'Moderate' },
      { date: '01/19', value: 82, sleep: 7.0, mood: 3, water: 2.0, activity: 'Light' }
    ],
    riskFactors: ["Pre-diabetes", "High stress"],
    notes: "Patient shows improvement in blood pressure management. Continue current medication regimen."
  },
  {
    id: 2,
    name: "Robert Chen",
    email: "robert.chen@email.com",
    phone: "+1 (555) 234-5678",
    age: 28,
    gender: "Male",
    condition: "Diabetes Type 2",
    status: "active",
    doctor: "Dr. John Smith",
    lastAppointment: "2024-01-14",
    nextAppointment: "2024-01-21",
    totalAppointments: 12,
    timelineData: [
      { date: '01/14', value: 75, sleep: 6.5, mood: 3, water: 1.8, activity: 'Light' },
      { date: '01/15', value: 89, sleep: 7.8, mood: 4, water: 2.3, activity: 'Moderate' },
      { date: '01/16', value: 82, sleep: 7.2, mood: 4, water: 2.1, activity: 'Moderate' },
      { date: '01/17', value: 91, sleep: 8.0, mood: 5, water: 2.5, activity: 'High' },
      { date: '01/18', value: 86, sleep: 7.4, mood: 4, water: 2.2, activity: 'Moderate' }
    ],
    riskFactors: ["Insulin resistance", "Family history"],
    notes: "Blood sugar levels stabilizing. Patient responding well to lifestyle modifications."
  },
  {
    id: 3,
    name: "Maria Garcia",
    email: "maria.garcia@email.com",
    phone: "+1 (555) 345-6789",
    age: 45,
    gender: "Female",
    condition: "Cardiovascular Disease",
    status: "follow-up",
    doctor: "Dr. John Smith",
    lastAppointment: "2024-01-10",
    nextAppointment: "2024-01-25",
    totalAppointments: 15,
    timelineData: [
      { date: '01/10', value: 70, sleep: 6.2, mood: 3, water: 1.7, activity: 'Light' },
      { date: '01/11', value: 85, sleep: 7.5, mood: 4, water: 2.0, activity: 'Moderate' },
      { date: '01/12', value: 79, sleep: 6.9, mood: 3, water: 1.9, activity: 'Light' },
      { date: '01/13', value: 88, sleep: 7.8, mood: 4, water: 2.2, activity: 'Moderate' },
      { date: '01/14', value: 83, sleep: 7.1, mood: 4, water: 2.1, activity: 'Moderate' }
    ],
    riskFactors: ["High cholesterol", "Smoking history"],
    notes: "Cardiac function improving. Continue monitoring and medication adherence."
  }
];

const Patients = () => {
  const navigate = useNavigate();
  const [patients, setPatients] = useState([]);
  const [filteredPatients, setFilteredPatients] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [currentDoctor] = useState("Dr. John Smith");

  useEffect(() => {
    const doctorPatients = mockPatients.filter(patient => patient.doctor === currentDoctor);
    setPatients(doctorPatients);
    setFilteredPatients(doctorPatients);
  }, [currentDoctor]);

  useEffect(() => {
    let filtered = patients;

    if (searchTerm) {
      filtered = filtered.filter(patient =>
        patient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        patient.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        patient.condition.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (patient.phone && patient.phone.includes(searchTerm.trim()))
      );
    }

    if (filterStatus !== "all") {
      filtered = filtered.filter(patient => patient.status === filterStatus);
    }

    setFilteredPatients(filtered);
  }, [searchTerm, filterStatus, patients]);

  const handlePatientSelect = (patient) => {
    // Navigate to patient overview with patient data
    navigate('/patient-overview', { state: { patient } });
  };

  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    return new Date(dateString).toLocaleDateString();
  };

  return (
    <div className="patients-container">
      <div className="patients-header">
        <h2 className="patients-title">My Patients</h2>
        <p className="patients-subtitle">
          All patients who have appointments with {currentDoctor}
        </p>
      </div>

      <div className="patients-filters">
        <div className="search-input-container">
          <input
            type="text"
            placeholder="Search patients by name, email, condition, or phone number..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>
        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          className="status-filter"
        >
          <option value="all">All Status</option>
          <option value="active">Active</option>
          <option value="follow-up">Follow-up</option>
          <option value="completed">Completed</option>
        </select>
      </div>

      <div className="patients-stats">
        <div className="stat-card">
          <h3 className="stat-label">Total Patients</h3>
          <span className="stat-value">{patients.length}</span>
        </div>
        <div className="stat-card">
          <h3 className="stat-label">Active Cases</h3>
          <span className="stat-value">{patients.filter(p => p.status === "active").length}</span>
        </div>
        <div className="stat-card">
          <h3 className="stat-label">Follow-ups</h3>
          <span className="stat-value">{patients.filter(p => p.status === "follow-up").length}</span>
        </div>
        <div className="stat-card">
          <h3 className="stat-label">Completed</h3>
          <span className="stat-value">{patients.filter(p => p.status === "completed").length}</span>
        </div>
      </div>

      <div className="patients-table-container">
        <table className="patients-table">
          <thead className="table-header">
            <tr>
              <th className="table-header-cell">Patient Name</th>
              <th className="table-header-cell">Contact</th>
              <th className="table-header-cell">Email</th>
              <th className="table-header-cell">Age/Gender</th>
              <th className="table-header-cell">Condition</th>
              <th className="table-header-cell">Status</th>
              <th className="table-header-cell">Last Appointment</th>
              <th className="table-header-cell">Next Appointment</th>
              <th className="table-header-cell">Total Visits</th>
            </tr>
          </thead>
          <tbody>
            {filteredPatients.map((patient) => (
              <tr 
                key={patient.id} 
                onClick={() => handlePatientSelect(patient)}
                className="table-row"
                style={{ cursor: 'pointer' }}
              >
                <td className="table-cell">
                  <strong className="patient-name">{patient.name}</strong>
                </td>
                <td className="table-cell">
                  <div>
                    <div className="patient-phone">{patient.phone}</div>
                  </div>
                </td>
                  <td className="table-cell">
                  <div>
                    <div className="patient-email">{patient.email}</div>
                  </div>
                </td>
                <td className="table-cell patient-age-gender">
                  {patient.age} years, {patient.gender}
                </td>
                <td className="table-cell patient-condition">
                  {patient.condition}
                </td>
                <td className="table-cell">
                  <span className={`status-badge status-${patient.status}`}>
                    {patient.status.charAt(0).toUpperCase() + patient.status.slice(1)}
                  </span>
                </td>
                <td className="table-cell patient-date">
                  {formatDate(patient.lastAppointment)}
                </td>
                <td className="table-cell patient-date">
                  {formatDate(patient.nextAppointment)}
                </td>
                <td className="table-cell patient-total-visits">
                  {patient.totalAppointments}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filteredPatients.length === 0 && (
          <div className="no-patients">
            <p className="no-patients-text">No patients found matching your criteria.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Patients;