// src/App.jsx
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/Sidebar/Sidebar.jsx';
import Header from './components/Header/Header.jsx';
import Dashboard from './components/Dashboard/doctorsDashboard.jsx';
import Patients from './components/Pages/Patients.jsx';
import PatientOverview from './components/Pages/PatientOverview.jsx';
import './App.css';

// Layout wrapper for pages with sidebar + header
function Layout({ children }) {
  return (
    <div className="app">
      <Sidebar />
      <main className="main-content">
        <Header />
        <div className="page-content">
          {children}
        </div>
      </main>
    </div>
  );
}

function App() {
  return (
    <Router>
      <Routes>
        {/* Fullscreen PatientOverview page - NO LAYOUT */}
        <Route path="/patient-overview" element={<PatientOverview />} />

        {/* All other pages use Layout wrapper */}
        <Route path="/" element={<Layout><Navigate to="/dashboard" replace /></Layout>} />
        <Route path="/dashboard" element={<Layout><Dashboard /></Layout>} />
        <Route path="/patients" element={<Layout><Patients /></Layout>} />
        
        {/* Catch all route */}
        <Route path="*" element={<Layout><Navigate to="/dashboard" replace /></Layout>} />
      </Routes>
    </Router>
  );
}

export default App;