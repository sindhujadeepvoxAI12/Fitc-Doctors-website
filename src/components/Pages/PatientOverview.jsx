// src/components/Pages/PatientOverview/PatientOverview.jsx
import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

const PatientOverview = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { patient } = location.state || {};

  const [selectedTimeRange, setSelectedTimeRange] = useState('30d');
  const [selectedDay, setSelectedDay] = useState(null);
  const [cohortFilter, setCohortFilter] = useState('All');
  const [isMobile, setIsMobile] = useState(false);
  const [noteStatus, setNoteStatus] = useState('inprogress');

  // Check if mobile screen
  useEffect(() => {
    const checkScreenSize = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    
    checkScreenSize();
    window.addEventListener('resize', checkScreenSize);
    
    return () => window.removeEventListener('resize', checkScreenSize);
  }, []);

  // Mock data for demonstration if no patient is passed
  const mockPatient = {
    id: 987,
    name: "Ananya Roy",
    age: 38,
    gender: "Female",
    condition: "Fatigue & Poor Sleep",
    riskFactors: ["Pre-diabetes", "High stress"],
    timelineData: [
      { date: "09/12", value: 75, sleep: 6.2, mood: 3, water: 1.8, activity: "Low" },
      { date: "09/13", value: 95, sleep: 7.5, mood: 4, water: 2.2, activity: "Medium" },
      { date: "09/14", value: 65, sleep: 5.8, mood: 2, water: 1.5, activity: "Low" },
      { date: "09/15", value: 85, sleep: 7.0, mood: 4, water: 2.0, activity: "High" },
      { date: "09/16", value: 90, sleep: 7.8, mood: 5, water: 2.4, activity: "Medium" }
    ],
    notes: "Patient showing improvement in sleep patterns. Continue monitoring stress levels.",
    labSummary: {
      lastUpdate: "2 days ago",
      hba1c: "6.2%",
      cholesterol: "185 mg/dL",
      vitaminD: "28 ng/mL",
      status: "Normal range"
    },
    diagnosticSummary: {
      lastScan: "1 week ago",
      type: "Sleep Study",
      result: "Mild sleep apnea detected",
      recommendation: "CPAP therapy recommended"
    },
    medicalHistory: {
      conditions: ["Hypertension", "Pre-diabetes", "Anxiety"],
      medications: ["Metformin 500mg", "Lisinopril 10mg"],
      allergies: ["Penicillin", "Shellfish"],
      lastVisit: "5 days ago"
    }
  };

  const currentPatient = patient || mockPatient;

  const TimelineBar = ({ date, value, onClick, data }) => (
    <div 
      className="timeline-bar-container"
      onClick={() => onClick(date, data)}
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '8px',
        cursor: 'pointer',
        minWidth: '32px',
        transition: 'all 0.2s'
      }}
    >
      <div
        className={`timeline-bar ${selectedDay === date ? 'timeline-bar-selected' : ''}`}
        style={{
          width: '24px',
          height: `${Math.max(value, 10)}px`,
          background: selectedDay === date 
            ? 'linear-gradient(to bottom, #3B82F6, #1D4ED8)' 
            : 'linear-gradient(to bottom, #60A5FA, #3B82F6, #2563EB)',
          borderRadius: '6px 6px 2px 2px',
          transition: 'all 0.3s ease',
          boxShadow: selectedDay === date 
            ? '0 0 16px rgba(59, 130, 246, 0.6)' 
            : '0 2px 8px rgba(96, 165, 250, 0.2)',
          border: selectedDay === date ? '2px solid #3B82F6' : 'none',
          transform: selectedDay === date ? 'scale(1.1)' : 'scale(1)'
        }}
      />
      <span style={{
        color: '#888888',
        fontSize: '11px',
        fontWeight: '500',
        whiteSpace: 'nowrap'
      }}>
        {isMobile ? date.split('/')[1] : date}
      </span>
    </div>
  );

  const selectedDayData = currentPatient.timelineData?.find(d => d.date === selectedDay);

  const handleBack = () => {
    navigate('/patients');
  };

  const handleStatusSubmit = () => {
    console.log('Status submitted:', noteStatus);
  };

  const styles = {
    patientOverview: {
      fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
      background: '#0F0F0F',
      color: '#E2E8F0',
      minHeight: '100vh',
      fontSize: '14px',
      width: '100%',
      position: 'relative'
    },
    overviewHeader: {
      background: '#1A1A1A',
      padding: '16px 20px',
      borderBottom: '1px solid #2A2A2A',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      flexWrap: 'wrap',
      gap: '16px'
    },
    headerLeft: {
      display: 'flex',
      alignItems: 'center',
      gap: '16px',
      flex: 1,
      minWidth: 0
    },
    backButton: {
      background: '#2A2A2A',
      color: '#E2E8F0',
      border: '1px solid #3A3A3A',
      padding: '10px 16px',
      borderRadius: '8px',
      cursor: 'pointer',
      fontSize: '14px',
      fontWeight: '500',
      transition: 'all 0.2s',
      whiteSpace: 'nowrap'
    },
    fcLogo: {
      width: '42px',
      height: '42px',
      borderRadius: '50%',
      background: 'linear-gradient(135deg, #3B82F6, #1D4ED8)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontWeight: 'bold',
      color: 'white',
      flexShrink: 0,
      fontSize: '16px',
      boxShadow: '0 4px 12px rgba(59, 130, 246, 0.3)'
    },
    headerInfo: {
      display: 'flex',
      flexDirection: 'column',
      minWidth: 0
    },
    headerTitle: {
      margin: 0,
      fontSize: '20px',
      fontWeight: '600',
      whiteSpace: 'nowrap',
      overflow: 'hidden',
      textOverflow: 'ellipsis',
      color: '#FFFFFF'
    },
    headerSubtitle: {
      margin: 0,
      color: '#888888',
      fontSize: '13px',
      whiteSpace: 'nowrap',
      overflow: 'hidden',
      textOverflow: 'ellipsis'
    },
    headerActions: {
      display: 'flex',
      gap: '12px',
      flexShrink: 0
    },
    exportBtn: {
      background: '#2A2A2A',
      color: '#E2E8F0',
      border: '1px solid #3A3A3A',
      padding: '10px 16px',
      borderRadius: '8px',
      cursor: 'pointer',
      fontSize: '14px',
      fontWeight: '500',
      transition: 'all 0.2s',
      whiteSpace: 'nowrap'
    },
    summaryBtn: {
      background: 'linear-gradient(135deg, #3B82F6, #1D4ED8)',
      color: '#FFFFFF',
      border: 'none',
      padding: '10px 16px',
      borderRadius: '8px',
      cursor: 'pointer',
      fontSize: '14px',
      fontWeight: '600',
      transition: 'all 0.2s',
      whiteSpace: 'nowrap',
      boxShadow: '0 2px 8px rgba(59, 130, 246, 0.3)'
    },
    overviewContent: {
      display: 'grid',
      gridTemplateColumns: isMobile ? '1fr' : 'minmax(280px, 320px) 1fr minmax(320px, 360px)',
      gap: '24px',
      padding: '20px',
      maxWidth: '100%',
      background: '#0F0F0F'
    },
    card: {
      background: '#1A1A1A',
      padding: '20px',
      borderRadius: '12px',
      border: '1px solid #2A2A2A',
      width: '100%',
      boxSizing: 'border-box'
    },
    patientInfoHeader: {
      display: 'flex',
      alignItems: 'center',
      gap: '16px',
      marginBottom: '16px'
    },
    patientAvatar: {
      width: '56px',
      height: '56px',
      borderRadius: '12px',
      background: 'linear-gradient(135deg, #4F46E5, #7C3AED)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '24px',
      flexShrink: 0
    },
    patientName: {
      margin: 0,
      fontSize: '20px',
      fontWeight: '600',
      whiteSpace: 'nowrap',
      overflow: 'hidden',
      textOverflow: 'ellipsis',
      color: '#FFFFFF'
    },
    patientAgeGender: {
      margin: '4px 0 0 0',
      color: '#888888',
      fontSize: '14px'
    },
    patientCondition: {
      margin: 0,
      color: '#888888',
      fontSize: '14px'
    }
  };

  return (
    <div style={styles.patientOverview}>
      {/* Header */}
      <header style={styles.overviewHeader}>
        <div style={styles.headerLeft}>
          <button onClick={handleBack} style={styles.backButton}>
            {isMobile ? '←' : '← Back'}
          </button>
          <div style={styles.fcLogo}>FC</div>
          <div style={styles.headerInfo}>
            <h1 style={styles.headerTitle}>
              {isMobile ? 'FitC — Analytics' : 'FitC — Patient Timeline & Analytics'}
            </h1>
            <p style={styles.headerSubtitle}>
              Doctor view • {currentPatient.name} • PAT-{String(currentPatient.id).padStart(5, '0')}
            </p>
          </div>
        </div>
        <div style={styles.headerActions}>
          <button style={styles.exportBtn}>
            {isMobile ? 'Export' : 'Export PDF'}
          </button>
          <button style={styles.summaryBtn}>
            {isMobile ? 'Send' : 'Send Summary'}
          </button>
        </div>
      </header>

      <div style={styles.overviewContent}>
        {/* Left Sidebar */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {/* Patient Info */}
          <div style={styles.card}>
            <div style={styles.patientInfoHeader}>
              <div style={styles.patientAvatar}>👤</div>
              <div style={{ display: 'flex', flexDirection: 'column', minWidth: 0 }}>
                <h3 style={styles.patientName}>{currentPatient.name}</h3>
                <p style={styles.patientAgeGender}>
                  {currentPatient.age} • {currentPatient.gender.charAt(0)}
                </p>
              </div>
            </div>
            <p style={styles.patientCondition}>{currentPatient.condition}</p>
          </div>

          {/* Risk Badges */}
          <div style={styles.card}>
            <p style={{ color: '#888888', margin: '0 0 12px 0', fontSize: '13px', fontWeight: '500' }}>
              Risk badges
            </p>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              {currentPatient.riskFactors?.map((risk, index) => (
                <span key={index} style={{
                  background: '#2A2A2A',
                  color: '#E2E8F0',
                  padding: '6px 12px',
                  borderRadius: '8px',
                  fontSize: '12px',
                  fontWeight: '500',
                  border: '1px solid #3A3A3A',
                  whiteSpace: 'nowrap'
                }}>
                  {risk}
                </span>
              ))}
            </div>
          </div>

          {/* Timeline Range */}
          <div style={styles.card}>
            <p style={{ color: '#888888', margin: '0 0 12px 0', fontSize: '13px', fontWeight: '500' }}>
              Timeline range
            </p>
            <div style={{ display: 'flex', gap: '6px' }}>
              {['30d', '90d', '365d'].map(range => (
                <button 
                  key={range}
                  onClick={() => setSelectedTimeRange(range)}
                  style={{
                    background: selectedTimeRange === range 
                      ? 'linear-gradient(135deg, #3B82F6, #1D4ED8)' 
                      : '#2A2A2A',
                    color: selectedTimeRange === range ? '#FFFFFF' : '#E2E8F0',
                    border: selectedTimeRange === range ? 'none' : '1px solid #3A3A3A',
                    padding: '8px 16px',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    fontSize: '13px',
                    fontWeight: '500',
                    transition: 'all 0.2s',
                    flex: 1,
                    boxShadow: selectedTimeRange === range ? '0 2px 8px rgba(59, 130, 246, 0.3)' : 'none'
                  }}
                >
                  {range}
                </button>
              ))}
            </div>
          </div>

          {/* Cohort Filter */}
          <div style={styles.card}>
            <p style={{ color: '#888888', margin: '0 0 12px 0', fontSize: '13px', fontWeight: '500' }}>
              Cohort filter
            </p>
            <select 
              value={cohortFilter}
              onChange={(e) => setCohortFilter(e.target.value)}
              style={{
                background: '#2A2A2A',
                color: '#E2E8F0',
                border: '1px solid #3A3A3A',
                padding: '12px 16px',
                borderRadius: '8px',
                width: '100%',
                fontSize: '14px',
                cursor: 'pointer',
                boxSizing: 'border-box'
              }}
            >
              <option value="All">All</option>
              <option value="High Risk">High Risk</option>
              <option value="Medium Risk">Medium Risk</option>
              <option value="Low Risk">Low Risk</option>
            </select>
          </div>

          {/* Quick Actions */}
          <div style={styles.card}>
            <p style={{ color: '#888888', margin: '0 0 12px 0', fontSize: '13px', fontWeight: '500' }}>
              Quick actions
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {['Start Teleconsult', 'Order Tests', 'Prescribe', 'Medical History'].map((action, index) => (
                <button key={index} style={{
                  background: '#2A2A2A',
                  color: '#E2E8F0',
                  border: '1px solid #3A3A3A',
                  padding: '14px 18px',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  fontSize: '14px',
                  fontWeight: '500',
                  textAlign: 'left',
                  transition: 'all 0.2s'
                }}>
                  {isMobile && action.includes(' ') ? action.split(' ')[0] : action}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {/* Patient Timeline */}
          <div style={styles.card}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '24px', gap: '16px' }}>
              <div>
                <h2 style={{ margin: 0, fontSize: '20px', fontWeight: '600', color: '#FFFFFF' }}>
                  Patient Timeline
                </h2>
                <p style={{ margin: '4px 0 0 0', color: '#888888', fontSize: '13px' }}>
                  {isMobile ? 'Tap a day for details' : 'Interactive stacked timeline — hover a day to drill into details'}
                </p>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', flexShrink: 0 }}>
                <span style={{ color: '#888888', fontSize: '13px', fontWeight: '500' }}>
                  Range: 30 days
                </span>
              </div>
            </div>

            <div style={{ marginBottom: '24px' }}>
              <div style={{
                display: 'flex',
                alignItems: 'end',
                gap: '8px',
                height: '140px',
                marginBottom: '24px',
                overflowX: 'auto',
                paddingBottom: '16px'
              }}>
                <div style={{
                  color: '#888888',
                  fontSize: '13px',
                  marginRight: '16px',
                  alignSelf: 'start',
                  flexShrink: 0,
                  fontWeight: '500'
                }}>
                  Value
                </div>
                {currentPatient.timelineData?.map((item, index) => (
                  <TimelineBar 
                    key={index}
                    date={item.date} 
                    value={item.value} 
                    data={item}
                    onClick={(date, data) => setSelectedDay(date)}
                  />
                ))}
              </div>
              <p style={{ color: '#888888', fontSize: '13px', margin: 0, fontStyle: 'italic' }}>
                Legend: Gradient bars = Sleep hours (hover for mood/water/activity)
              </p>
            </div>

            {/* Correlation Cards */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: isMobile ? '1fr' : 'repeat(3, 1fr)',
              gap: '16px',
              marginBottom: 0
            }}>
              <div style={{
                background: '#0F0F0F',
                padding: '16px',
                borderRadius: '8px',
                border: '1px solid #2A2A2A'
              }}>
                <h4 style={{ margin: '0 0 8px 0', fontSize: '14px', fontWeight: '600', color: '#FFFFFF' }}>
                  Sleep vs Mood
                </h4>
                <p style={{ margin: '0 0 12px 0', fontSize: '16px', fontWeight: '700', color: '#60A5FA' }}>
                  r = 0.62
                </p>
                <div style={{
                  height: '60px',
                  background: '#1A1A1A',
                  margin: 0,
                  borderRadius: '6px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#666666',
                  fontSize: '12px',
                  border: '1px solid #2A2A2A'
                }}>
                  Scatterplot
                </div>
              </div>

              <div style={{
                background: '#0F0F0F',
                padding: '16px',
                borderRadius: '8px',
                border: '1px solid #2A2A2A'
              }}>
                <h4 style={{ margin: '0 0 8px 0', fontSize: '14px', fontWeight: '600', color: '#FFFFFF' }}>
                  Activity vs Health
                </h4>
                <p style={{ margin: '0 0 4px 0', fontSize: '12px', color: '#34D399' }}>
                  ▲ improvement: +15%
                </p>
                <div style={{
                  height: '60px',
                  background: '#1A1A1A',
                  margin: 0,
                  borderRadius: '6px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#666666',
                  fontSize: '12px',
                  border: '1px solid #2A2A2A'
                }}>
                  Trend chart
                </div>
              </div>

              <div style={{
                background: '#0F0F0F',
                padding: '16px',
                borderRadius: '8px',
                border: '1px solid #2A2A2A'
              }}>
                <h4 style={{ margin: '0 0 8px 0', fontSize: '14px', fontWeight: '600', color: '#FFFFFF' }}>
                  Water vs Energy
                </h4>
                <p style={{ margin: '0 0 4px 0', fontSize: '12px', color: '#FBBF24' }}>
                  Insight: positive
                </p>
                <div style={{
                  height: '60px',
                  background: '#1A1A1A',
                  margin: 0,
                  borderRadius: '6px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#666666',
                  fontSize: '12px',
                  border: '1px solid #2A2A2A'
                }}>
                  Bubble chart
                </div>
              </div>
            </div>
          </div>

          {/* Day Details */}
          <div style={styles.card}>
            <h3 style={{ margin: '0 0 16px 0', fontSize: '18px', fontWeight: '600', color: '#FFFFFF' }}>
              Day details
            </h3>
            <p style={{ margin: '0 0 20px 0', color: '#888888', fontSize: '14px' }}>
              {selectedDay ? `Details for ${selectedDay}` : 'Select a day from timeline'}
            </p>
            
            <div style={{
              display: 'grid',
              gridTemplateColumns: isMobile ? 'repeat(2, 1fr)' : 'repeat(4, 1fr)',
              gap: '20px',
              marginBottom: '24px'
            }}>
              {[
                { label: 'Sleep', value: selectedDayData ? `${selectedDayData.sleep}h` : '--', desc: 'Avg HR: --' },
                { label: 'Mood', value: selectedDayData ? `${selectedDayData.mood}/5` : '--', desc: 'Scale 1-5' },
                { label: 'Water', value: selectedDayData ? `${selectedDayData.water}L` : '--', desc: 'Goal: 2.5 L' },
                { label: 'Activity', value: selectedDayData ? selectedDayData.activity : '--', desc: 'Intensity' }
              ].map((item, index) => (
                <div key={index} style={{ display: 'flex', flexDirection: 'column' }}>
                  <h4 style={{ margin: '0 0 8px 0', color: '#888888', fontSize: '14px', fontWeight: '500' }}>
                    {item.label}
                  </h4>
                  <p style={{ margin: '0 0 4px 0', fontSize: '20px', fontWeight: '700', color: '#FFFFFF' }}>
                    {item.value}
                  </p>
                  <p style={{ margin: 0, color: '#888888', fontSize: '12px' }}>
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>

            <div>
              <h4 style={{ margin: '0 0 12px 0', fontSize: '16px', fontWeight: '600', color: '#FFFFFF' }}>
                Notes & doctor insights:
              </h4>
              <p style={{ margin: '0 0 16px 0', color: '#888888', fontSize: '14px', lineHeight: '1.5' }}>
                {selectedDay ? currentPatient.notes : 'No day selected.'}
              </p>
              <div style={{ display: 'flex', gap: '12px', alignItems: 'center', flexDirection: isMobile ? 'column' : 'row' }}>
                <select 
                  value={noteStatus}
                  onChange={(e) => setNoteStatus(e.target.value)}
                  style={{
                    background: '#2A2A2A',
                    color: '#E2E8F0',
                    border: '1px solid #3A3A3A',
                    padding: '8px 12px',
                    borderRadius: '6px',
                    fontSize: '14px',
                    cursor: 'pointer',
                    flex: isMobile ? 'none' : '1',
                    width: isMobile ? '100%' : 'auto'
                  }}
                >
                  <option value="inprogress">In Progress</option>
                  <option value="completed">Completed</option>
                  <option value="followup">Follow-up</option>
                  <option value="refer">Refer to Others</option>
                </select>
                <button 
                  onClick={handleStatusSubmit}
                  style={{
                    background: 'linear-gradient(135deg, #3B82F6, #1D4ED8)',
                    color: '#FFFFFF',
                    border: 'none',
                    padding: '8px 16px',
                    borderRadius: '6px',
                    cursor: 'pointer',
                    fontSize: '14px',
                    fontWeight: '600',
                    transition: 'all 0.2s',
                    boxShadow: '0 2px 8px rgba(59, 130, 246, 0.3)',
                    width: isMobile ? '100%' : 'auto'
                  }}
                >
                  Submit
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Right Sidebar - Only show on desktop */}
        {!isMobile && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {/* Doctor Analytics */}
            <div style={styles.card}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                <h2 style={{ margin: 0, fontSize: '18px', fontWeight: '600', color: '#FFFFFF' }}>
                  Doctor Analytics
                </h2>
                <span style={{ color: '#888888', fontSize: '12px' }}>Last 7 days</span>
              </div>
              
              <div style={{ marginBottom: '24px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                  <span style={{ color: '#888888', fontSize: '13px', fontWeight: '500' }}>Consults / day</span>
                  <span style={{ color: '#34D399', fontSize: '12px', fontWeight: '500' }}>Trend: +6%</span>
                </div>
                <p style={{ margin: 0, fontWeight: '700', color: '#FFFFFF', fontSize: '36px' }}>42</p>
              </div>

              <div style={{ marginBottom: '24px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                  <span style={{ color: '#888888', fontSize: '13px', fontWeight: '500' }}>Revenue (7d)</span>
                  <span style={{ color: '#888888', fontSize: '12px' }}>Conv: 38%</span>
                </div>
                <p style={{ margin: 0, fontWeight: '700', color: '#FFFFFF', fontSize: '24px' }}>₹118000</p>
              </div>

              <button style={{
                background: 'linear-gradient(135deg, #3B82F6, #1D4ED8)',
                color: '#FFFFFF',
                border: 'none',
                padding: '10px 16px',
                borderRadius: '8px',
                cursor: 'pointer',
                fontSize: '14px',
                fontWeight: '600',
                width: '100%',
                transition: 'all 0.2s',
                boxShadow: '0 2px 8px rgba(59, 130, 246, 0.3)'
              }}>
                Update Status
              </button>
            </div>

            {/* Quick Insights */}
            <div style={styles.card}>
              <h3 style={{ margin: '0 0 16px 0', fontSize: '16px', fontWeight: '600', color: '#FFFFFF' }}>
                Quick insights
              </h3>
              <div style={{ color: '#888888', fontSize: '14px', lineHeight: '1.6' }}>
                <p style={{ margin: '0 0 12px 0' }}>• Sleep quality improving over last week</p>
                <p style={{ margin: '0 0 12px 0' }}>• Water intake consistently below target</p>
                <p style={{ margin: 0 }}>• Mood correlates positively with activity levels</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PatientOverview;