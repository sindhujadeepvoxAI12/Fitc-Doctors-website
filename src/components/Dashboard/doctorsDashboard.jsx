import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  Legend,
  AreaChart,
  Area,
  RadialBarChart,
  RadialBar
} from "recharts";
import { getDashboardData, getMonthlyPatientData, getAppointmentTrends, getHealthIndexData, getPackagesRecommendation, getMedicineSuggestions, getCaseInsights } from "../../data/mockData";
import "./doctorsDashboard.css";

export default function DoctorsDashboard() {
  // Get dynamic data for the current doctor
  const currentDoctor = "Dr. John Smith"; // In a real app, this would come from auth context
  const dashboardData = getDashboardData(currentDoctor);
  const monthlyPatients = getMonthlyPatientData(currentDoctor);
  const appointmentTrends = getAppointmentTrends(currentDoctor);
  const healthIndex = getHealthIndexData(currentDoctor);
  const packagesRecommendation = getPackagesRecommendation(currentDoctor);
  const medicineSuggestions = getMedicineSuggestions(currentDoctor);
  const caseInsights = getCaseInsights(currentDoctor);

  // Treatment overview data for the pie chart
  const treatmentOverview = [
    { name: "Ongoing Cases", value: dashboardData.ongoingCases },
    { name: "Closed Cases", value: dashboardData.closedCases },
    { name: "Referred to Other", value: dashboardData.referredToOther },
    { name: "Joint Treatment", value: dashboardData.jointTreatment },
    { name: "Referred by Other", value: dashboardData.referredByOther }
  ];

  const PRIMARY = "#3b82f6";
  const PRIMARY_ALT = "#60a5fa";
  const ACCENT = "#8b5cf6";

  // Calculate monthly revenue based on doctor's data
  const revenueMonthly = [
    { name: "Jan", value: Math.round(dashboardData.totalRevenue * 0.15) },
    { name: "Feb", value: Math.round(dashboardData.totalRevenue * 0.18) },
    { name: "Mar", value: Math.round(dashboardData.totalRevenue * 0.12) },
    { name: "Apr", value: Math.round(dashboardData.totalRevenue * 0.22) },
    { name: "May", value: Math.round(dashboardData.totalRevenue * 0.20) },
    { name: "Jun", value: Math.round(dashboardData.totalRevenue * 0.13) }
  ];

  const packagesTrend = [
    { name: "Jan", value: 8 },
    { name: "Feb", value: 11 },
    { name: "Mar", value: 12 },
    { name: "Apr", value: 10 },
    { name: "May", value: 14 },
    { name: "Jun", value: 15 }
  ];

  const closedCasesTrend = [
    { name: "Jan", value: 150 },
    { name: "Feb", value: 165 },
    { name: "Mar", value: 170 },
    { name: "Apr", value: 185 },
    { name: "May", value: 205 },
    { name: "Jun", value: 210 }
  ];

  return (
    <div className="dashboard-container">
       <div className="dashboard-header">
        <h2>Home Snapshot</h2>
      </div> 
      <div className="dashboard-main">
        {/* Home / Dashboard Section */}
        <div className="dashboard-row">
          <div className="dashboard-card">
            <h3>Patients</h3>
            <div className="dashboard-value">{dashboardData.totalPatients}</div>
            <span className={`dashboard-trend ${dashboardData.patientGrowth > 0 ? 'up' : 'down'}`}>
              {dashboardData.patientGrowth > 0 ? '↑' : '↓'} {Math.abs(dashboardData.patientGrowth)}%
            </span>
          </div>
          <div className="dashboard-card">
            <h3>New Appointments</h3>
            <div className="dashboard-value">{dashboardData.newAppointments}</div>
            <span className={`dashboard-trend ${dashboardData.appointmentChange > 0 ? 'up' : 'down'}`}>
              {dashboardData.appointmentChange > 0 ? '↑' : '↓'} {Math.abs(dashboardData.appointmentChange)}%
            </span>
          </div>
          <div className="dashboard-card">
            <h3>No of Treatment Given</h3>
            <div className="dashboard-value">{dashboardData.totalTreatmentsGiven}</div>
          </div>
        </div>
        <div className="dashboard-row">
          <div className="dashboard-card wide">
            <h3>Monthly Patient Visits</h3>
            <div className="chart-area">
              <ResponsiveContainer width={Math.max(400, monthlyPatients.length * 80)} height="100%">
                <BarChart data={monthlyPatients} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid vertical={false} stroke="#232a3a" />
                  <XAxis dataKey="name" tick={{ fill: "#9ca3af" }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: "#9ca3af" }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ background: "#141824", border: "1px solid #232a3a", color: "#e5e7eb" }} />
                  <Bar dataKey="patients" radius={[6, 6, 0, 0]} fill={PRIMARY} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div className="dashboard-card wide">
            <h3>Appointment Growth Rate</h3>
            <div className="chart-area">
              <ResponsiveContainer width={Math.max(400, appointmentTrends.length * 80)} height="100%">
                <LineChart data={appointmentTrends} margin={{ top: 10, right: 10, left: 0, bottom: 8 }}>
                  <CartesianGrid vertical={false} stroke="#232a3a" />
                  <XAxis
                    dataKey="name"
                    tick={{ fill: "#9ca3af" }}
                    axisLine={false}
                    tickLine={false}
                    padding={{ left: 10, right: 10 }}
                  />
                  <YAxis
                    domain={[0, 100]}
                    allowDecimals={false}
                    tick={{ fill: "#9ca3af" }}
                    axisLine={false}
                    tickLine={false}
                    ticks={[0, 20, 40, 60, 80, 100]}
                  />
                  <Tooltip 
                    contentStyle={{ background: "#141824", border: "1px solid #232a3a", color: "#e5e7eb" }}
                    formatter={(value) => [`${value}%`, 'Growth Rate']}
                    labelFormatter={(label) => `Month: ${label}`}
                  />
                  <Line type="monotone" dataKey="value" stroke={PRIMARY_ALT} strokeWidth={3} dot={{ r: 3, strokeWidth: 2, stroke: "#cbd5e1" }} activeDot={{ r: 5 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
        <div className="dashboard-row">
           <div className="dashboard-card">
             <h3>Treatment Overview</h3>
             <div className="chart-area">
               <ResponsiveContainer width="100%" height="100%">
                 <PieChart>
                   <Pie data={treatmentOverview} dataKey="value" nameKey="name" innerRadius={50} outerRadius={80} paddingAngle={2}>
                     <Cell fill="#3b82f6" /> {/* Blue for Ongoing Cases */}
                     <Cell fill="#10b981" /> {/* Green for Closed Cases */}
                     <Cell fill="#f59e0b" /> {/* Orange for Referred to Other */}
                     <Cell fill="#8b5cf6" /> {/* Purple for Joint Treatment */}
                     <Cell fill="#ef4444" /> {/* Red for Referred by Other */}
                   </Pie>
                   <Legend 
                     verticalAlign="bottom" 
                     height={60} 
                     wrapperStyle={{ color: "#9ca3af", fontSize: "12px" }}
                     layout="horizontal"
                     align="center"
                   />
                 </PieChart>
               </ResponsiveContainer>
             </div>
           </div>
          <div className="dashboard-card">
            <h3>Disease Outbreak</h3>
            <div className="disease-outbreak-list">
              {dashboardData.diseaseOutbreak.map((disease, index) => (
                <div key={index} className="disease-item">
                  <div className="disease-name">{disease.name}</div>
                  <div className="disease-percentage">{disease.percentage}%</div>
                  <div className="disease-bar">
                    <div 
                      className="disease-bar-fill" 
                      style={{ width: `${disease.percentage}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        {/* Analytics Section */}
        <div className="dashboard-section-title">Analytics</div>
        <div className="dashboard-row">
           <div className="dashboard-card">
             <h3>Revenue Generation</h3>
             <div className="dashboard-value">${dashboardData.totalRevenue.toLocaleString()}</div>
            <div className="mini-chart">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={revenueMonthly} margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="revGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor={PRIMARY} stopOpacity={0.4}/>
                      <stop offset="95%" stopColor={PRIMARY} stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid vertical={false} stroke="#232a3a" />
                  <XAxis dataKey="name" hide />
                  <YAxis hide />
                  <Area type="monotone" dataKey="value" stroke={PRIMARY} fillOpacity={1} fill="url(#revGradient)" strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div className="dashboard-card">
            <h3>Doctor Performance Score</h3>
            <div className="radial-chart">
              <ResponsiveContainer width="100%" height="100%">
                <RadialBarChart innerRadius="65%" outerRadius="100%" barSize={14} data={[{ name: "Score", value: dashboardData.doctorPerformanceScore }] } startAngle={90} endAngle={-270}>
                  <RadialBar minAngle={15} background dataKey="value" cornerRadius={14} fill={PRIMARY_ALT} />
                </RadialBarChart>
              </ResponsiveContainer>
              <div className="radial-center">{dashboardData.doctorPerformanceScore}</div>
            </div>
          </div>
          <div className="dashboard-card">
            <h3>Health Index Score</h3>
            <div className="dashboard-value">{healthIndex.overallScore}</div>
            <div className="progress" title={healthIndex.band}>
              <div className="progress-bar" style={{ width: `${((healthIndex.overallScore - 300) / 600) * 100}%` }} />
            </div>
          </div>
        </div>
        <div className="dashboard-row">
          <div className="dashboard-card">
            <h3>AI Note for Improving Treatment</h3>
            <div className="dashboard-note-placeholder">
              {dashboardData.aiRecommendations && dashboardData.aiRecommendations.length > 0 ? (
                <ul style={{ margin: 0, paddingLeft: 18 }}>
                  {dashboardData.aiRecommendations.map((note, idx) => (
                    <li key={idx} style={{ marginBottom: 6 }}>{note}</li>
                  ))}
                </ul>
              ) : (
                "[AI Note]"
              )}
            </div>
          </div>
          <div className="dashboard-card wide">
            <h3>Health Index Breakdown</h3>
            <div className="chart-area" style={{ height: 240 }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={healthIndex.breakdown} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid vertical={false} stroke="#232a3a" />
                  <XAxis dataKey="name" tick={{ fill: "#9ca3af" }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: "#9ca3af" }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ background: "#141824", border: "1px solid #232a3a", color: "#e5e7eb" }}
                           formatter={(value, name) => [value, name === 'achieved' ? 'Achieved' : 'Remaining']} />
                  <Bar dataKey="max" stackId="a" fill="#334155" radius={[6,6,0,0]} />
                  <Bar dataKey="achieved" stackId="a" fill="#60a5fa" radius={[6,6,0,0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
          
        </div>
        <div className="dashboard-row">
          <div className="dashboard-card">
            <h3>No of Closed Cases</h3>
            <div className="dashboard-value">{dashboardData.closedCases}</div>
            <div className="mini-chart">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={closedCasesTrend}>
                  <defs>
                    <linearGradient id="casesGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor={PRIMARY_ALT} stopOpacity={0.4}/>
                      <stop offset="95%" stopColor={PRIMARY_ALT} stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="name" hide />
                  <YAxis hide />
                  <Area type="monotone" dataKey="value" stroke={PRIMARY_ALT} fillOpacity={1} fill="url(#casesGradient)" strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div className="dashboard-card">
            <h3>No of Packages Recommendation</h3>
            <div className="dashboard-value">{packagesRecommendation}</div>
            <div className="mini-chart">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={packagesTrend}>
                  <XAxis dataKey="name" hide />
                  <YAxis hide />
                  <Line type="monotone" dataKey="value" stroke={ACCENT} strokeWidth={2} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
        <div className="dashboard-row">
          <div className="dashboard-card">
            <h3>Case Insights</h3>
            <div className="dashboard-note-placeholder">
              {caseInsights ? (
                <div style={{ color: 'rgba(229, 231, 235, 0.88)', lineHeight: '1.5' }}>
                  {caseInsights}
                </div>
              ) : (
                "[Case Insights]"
              )}
            </div>
          </div>
          <div className="dashboard-card wide">
            <h3>Medicine Suggested</h3>
            <div className="chart-area" style={{ height: 280 }}>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie 
                    data={medicineSuggestions} 
                    dataKey="percentage" 
                    nameKey="medicine" 
                    innerRadius={60} 
                    outerRadius={100} 
                    paddingAngle={2}
                  >
                    <Cell fill="#3b82f6" />
                    <Cell fill="#60a5fa" />
                    <Cell fill="#1d4ed8" />
                    <Cell fill="#2563eb" />
                    <Cell fill="#1e40af" />
                  </Pie>
                  <Tooltip 
                    contentStyle={{ background: "#141824", border: "1px solid #232a3a", color: "#e5e7eb" }}
                    formatter={(value, name) => [`${value}%`, name]}
                    labelFormatter={(label) => `Medicine: ${label}`}
                  />
                  <Legend 
                    verticalAlign="bottom" 
                    height={60} 
                    wrapperStyle={{ color: "#9ca3af", fontSize: "12px" }}
                    layout="horizontal"
                    align="center"
                    formatter={(value, entry) => `${value} (${entry.payload.percentage}%)`}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}