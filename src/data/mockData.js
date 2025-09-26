// Mock data for the doctors website application

export const mockPatients = [
  {
    id: 1,
    name: "Alice Johnson",
    email: "alice.johnson@email.com",
    phone: "+1 (555) 123-4567",
    age: 34,
    gender: "Female",
    lastAppointment: "2024-01-15",
    nextAppointment: "2024-01-22",
    status: "active",
    condition: "Hypertension",
    doctor: "Dr. John Smith",
    totalAppointments: 5
  },
  {
    id: 2,
    name: "Robert Chen",
    email: "robert.chen@email.com",
    phone: "+1 (555) 234-5678",
    age: 28,
    gender: "Male",
    lastAppointment: "2024-01-14",
    nextAppointment: "2024-01-21",
    status: "active",
    condition: "Diabetes Type 2",
    doctor: "Dr. John Smith",
    totalAppointments: 3
  },
  {
    id: 3,
    name: "Maria Garcia",
    email: "maria.garcia@email.com",
    phone: "+1 (555) 345-6789",
    age: 45,
    gender: "Female",
    lastAppointment: "2024-01-10",
    nextAppointment: "2024-01-25",
    status: "follow-up",
    condition: "Cardiovascular Disease",
    doctor: "Dr. John Smith",
    totalAppointments: 8
  },
  {
    id: 4,
    name: "David Wilson",
    email: "david.wilson@email.com",
    phone: "+1 (555) 456-7890",
    age: 52,
    gender: "Male",
    lastAppointment: "2024-01-12",
    nextAppointment: null,
    status: "completed",
    condition: "Post-surgery Recovery",
    doctor: "Dr. John Smith",
    totalAppointments: 12
  },
  {
    id: 5,
    name: "Sarah Davis",
    email: "sarah.davis@email.com",
    phone: "+1 (555) 567-8901",
    age: 31,
    gender: "Female",
    lastAppointment: "2024-01-08",
    nextAppointment: "2024-01-20",
    status: "active",
    condition: "Asthma",
    doctor: "Dr. John Smith",
    totalAppointments: 4
  },
  {
    id: 6,
    name: "Michael Brown",
    email: "michael.brown@email.com",
    phone: "+1 (555) 678-9012",
    age: 39,
    gender: "Male",
    lastAppointment: "2024-01-05",
    nextAppointment: "2024-01-18",
    status: "active",
    condition: "High Cholesterol",
    doctor: "Dr. John Smith",
    totalAppointments: 6
  },
  {
    id: 7,
    name: "Emily Taylor",
    email: "emily.taylor@email.com",
    phone: "+1 (555) 789-0123",
    age: 26,
    gender: "Female",
    lastAppointment: "2024-01-03",
    nextAppointment: null,
    status: "discharged",
    condition: "Minor Injury",
    doctor: "Dr. John Smith",
    totalAppointments: 2
  },
  {
    id: 8,
    name: "James Anderson",
    email: "james.anderson@email.com",
    phone: "+1 (555) 890-1234",
    age: 58,
    gender: "Male",
    lastAppointment: "2024-01-11",
    nextAppointment: "2024-01-24",
    status: "follow-up",
    condition: "Chronic Kidney Disease",
    doctor: "Dr. John Smith",
    totalAppointments: 15
  }
];

export const mockAppointments = [
  // New appointments (created in the last 7 days)
  {
    id: 1,
    patientId: 1,
    patientName: "Alice Johnson",
    date: "2024-01-22",
    time: "09:00",
    type: "Follow-up",
    status: "scheduled",
    doctor: "Dr. John Smith",
    createdAt: "2024-01-15", // New appointment
    isNew: true
  },
  {
    id: 2,
    patientId: 2,
    patientName: "Robert Chen",
    date: "2024-01-21",
    time: "10:30",
    type: "Consultation",
    status: "scheduled",
    doctor: "Dr. John Smith",
    createdAt: "2024-01-14", // New appointment
    isNew: true
  },
  {
    id: 3,
    patientId: 3,
    patientName: "Maria Garcia",
    date: "2024-01-25",
    time: "14:00",
    type: "Follow-up",
    status: "scheduled",
    doctor: "Dr. John Smith",
    createdAt: "2024-01-13", // New appointment
    isNew: true
  },
  // Existing appointments (created more than 7 days ago)
  {
    id: 4,
    patientId: 5,
    patientName: "Sarah Davis",
    date: "2024-01-20",
    time: "11:15",
    type: "Check-up",
    status: "scheduled",
    doctor: "Dr. John Smith",
    createdAt: "2024-01-05", // Existing appointment
    isNew: false
  },
  {
    id: 5,
    patientId: 6,
    patientName: "Michael Brown",
    date: "2024-01-18",
    time: "15:30",
    type: "Follow-up",
    status: "scheduled",
    doctor: "Dr. John Smith",
    createdAt: "2024-01-03", // Existing appointment
    isNew: false
  },
  {
    id: 6,
    patientId: 8,
    patientName: "James Anderson",
    date: "2024-01-24",
    time: "16:00",
    type: "Follow-up",
    status: "scheduled",
    doctor: "Dr. John Smith",
    createdAt: "2024-01-02", // Existing appointment
    isNew: false
  },
  // Additional existing appointments for better comparison
  {
    id: 7,
    patientId: 4,
    patientName: "David Wilson",
    date: "2024-01-19",
    time: "13:00",
    type: "Follow-up",
    status: "scheduled",
    doctor: "Dr. John Smith",
    createdAt: "2023-12-28", // Existing appointment
    isNew: false
  },
  {
    id: 8,
    patientId: 7,
    patientName: "Emily Taylor",
    date: "2024-01-17",
    time: "16:30",
    type: "Check-up",
    status: "scheduled",
    doctor: "Dr. John Smith",
    createdAt: "2023-12-20", // Existing appointment
    isNew: false
  }
];

// Helper functions to get dashboard data
export const getDashboardData = (doctorName = "Dr. John Smith") => {
  const doctorPatients = mockPatients.filter(patient => patient.doctor === doctorName);
  const doctorAppointments = mockAppointments.filter(appointment => appointment.doctor === doctorName);
  
  const totalPatients = doctorPatients.length;
  const activePatients = doctorPatients.filter(p => p.status === "active").length;
  
  // Calculate total treatments given by the doctor (sum of all appointments for all patients)
  const totalTreatmentsGiven = doctorPatients.reduce((total, patient) => {
    return total + patient.totalAppointments;
  }, 0);
  
  // Calculate new vs existing appointments
  const newAppointments = doctorAppointments.filter(a => a.isNew === true).length;
  const existingAppointments = doctorAppointments.filter(a => a.isNew === false).length;
  const totalAppointments = doctorAppointments.length;
  
  // Calculate new appointments percentage compared to existing
  const newAppointmentsPercentage = existingAppointments > 0 
    ? Math.round((newAppointments / existingAppointments) * 100) 
    : 100;
  
  // Calculate trends
  const patientGrowth = 12; // 12% growth
  const appointmentChange = newAppointmentsPercentage > 50 ? 15 : -8; // Positive if more than 50% new appointments
  
  // Calculate treatment overview data
  const ongoingCases = doctorPatients.filter(p => p.status === "active" || p.status === "follow-up").length;
  const closedCases = doctorPatients.filter(p => p.status === "completed").length;
  const referredToOther = doctorPatients.filter(p => p.status === "discharged").length;
  const jointTreatment = Math.floor(doctorPatients.length * 0.15); // 15% of total cases
  const referredByOther = Math.floor(doctorPatients.length * 0.10); // 10% of total cases

  // Calculate disease outbreak data for current month
  const diseaseOutbreak = [
    { name: "Diabetes", percentage: 25 }, // 25% of patients
    { name: "Fever, Cold", percentage: 20 }, // 20% of patients
    { name: "COPD", percentage: 15 }, // 15% of patients
    { name: "Cardiac Risk", percentage: 18 }, // 18% of patients
    { name: "Hypertension", percentage: 12 }, // 12% of patients
    { name: "Obese", percentage: 10 } // 10% of patients
  ];

  // Calculate doctor's total revenue
  // Revenue calculation: $150 per appointment + $50 per completed treatment
  const revenuePerAppointment = 150;
  const revenuePerCompletedTreatment = 50;
  
  const totalRevenue = (totalAppointments * revenuePerAppointment) + (closedCases * revenuePerCompletedTreatment);

  // Calculate Doctor Performance Score
  // Define case groupings to approximate: completed, failed, in-progress
  const completedCases = closedCases;
  const failedCases = referredToOther; // treated as unsuccessful outcomes
  const inProgressCases = ongoingCases; // active + follow-up

  // Appointment acquisition rate: how many are new out of total
  const appointmentAcquisitionRate = totalAppointments > 0
    ? Math.round((newAppointments / totalAppointments) * 100)
    : 0;

  // Treatment success rate (exclude in-progress from denominator)
  const successDenominator = completedCases + failedCases;
  const treatmentSuccessRate = successDenominator > 0
    ? Math.round((completedCases / successDenominator) * 100)
    : 0;

  // Progress efficiency: how much of non-failed work is completed
  const progressDenominator = completedCases + inProgressCases;
  const treatmentProgressEfficiency = progressDenominator > 0
    ? Math.round((completedCases / progressDenominator) * 100)
    : 0;

  // Weighted composite score
  const rawPerformanceScore = (
    0.5 * treatmentSuccessRate +
    0.3 * appointmentAcquisitionRate +
    0.2 * treatmentProgressEfficiency
  );
  const doctorPerformanceScore = Math.max(0, Math.min(100, Math.round(rawPerformanceScore)));

  // AI Recommendations based on KPIs
  const aiRecommendations = [];
  if (treatmentSuccessRate < 70) {
    aiRecommendations.push(
      "Review protocols for referred/unsuccessful cases; create checklists and second‑opinion reviews."
    );
  }
  if (treatmentProgressEfficiency < 60) {
    aiRecommendations.push(
      "High in‑progress load: tighten follow‑up cadence and set automatic reminders to convert to completion."
    );
  }
  if (appointmentAcquisitionRate < 35) {
    aiRecommendations.push(
      "Low new‑appointment rate: enable recall campaigns, online booking, and SMS reminders."
    );
  }
  if (aiRecommendations.length === 0) {
    aiRecommendations.push(
      "Great performance. Maintain protocols; consider mentoring and publishing best practices."
    );
  }

  return {
    totalPatients,
    activePatients,
    newAppointments,
    existingAppointments,
    totalAppointments,
    newAppointmentsPercentage,
    totalTreatmentsGiven,
    ongoingCases,
    closedCases,
    referredToOther,
    jointTreatment,
    referredByOther,
    diseaseOutbreak,
    totalRevenue,
    doctorPerformanceScore,
    metrics: {
      appointmentAcquisitionRate,
      treatmentSuccessRate,
      treatmentProgressEfficiency
    },
    aiRecommendations,
    patientGrowth,
    appointmentChange,
    patients: doctorPatients,
    appointments: doctorAppointments
  };
};

// Monthly patient visits data for charts - shows how many patients visited the doctor each month
export const getMonthlyPatientData = (doctorName = "Dr. John Smith") => {
  const currentDate = new Date();
  const currentMonth = currentDate.getMonth(); // 0-based index (0 = January, 11 = December)
  const currentYear = currentDate.getFullYear();
  
  // All months data for the current year
  const allMonthsData = [
    { name: "Jan", patients: 45, monthIndex: 0 },
    { name: "Feb", patients: 52, monthIndex: 1 },
    { name: "Mar", patients: 38, monthIndex: 2 },
    { name: "Apr", patients: 61, monthIndex: 3 },
    { name: "May", patients: 48, monthIndex: 4 },
    { name: "Jun", patients: 55, monthIndex: 5 },
    { name: "Jul", patients: 42, monthIndex: 6 },
    { name: "Aug", patients: 58, monthIndex: 7 },
    { name: "Sep", patients: 49, monthIndex: 8 },
    { name: "Oct", patients: 63, monthIndex: 9 },
    { name: "Nov", patients: 51, monthIndex: 10 },
    { name: "Dec", patients: 47, monthIndex: 11 }
  ];
  
  // Filter to show only completed months (months before current month)
  const completedMonths = allMonthsData.filter(month => month.monthIndex < currentMonth);
  
  // If we're in January (currentMonth = 0), show previous year's completed months
  if (currentMonth === 0) {
    return [
      { name: "Jan", patients: 38 },
      { name: "Feb", patients: 45 },
      { name: "Mar", patients: 52 },
      { name: "Apr", patients: 41 },
      { name: "May", patients: 56 },
      { name: "Jun", patients: 48 },
      { name: "Jul", patients: 44 },
      { name: "Aug", patients: 59 },
      { name: "Sep", patients: 47 },
      { name: "Oct", patients: 53 },
      { name: "Nov", patients: 46 },
      { name: "Dec", patients: 51 }
    ];
  }
  
  // Return only completed months of current year
  return completedMonths.map(month => ({
    name: month.name,
    patients: month.patients
  }));
};

// Appointment trends data - shows growth rate percentage for each month
export const getAppointmentTrends = (doctorName = "Dr. John Smith") => {
  const currentDate = new Date();
  const currentMonth = currentDate.getMonth(); // 0-based index (0 = January, 11 = December)
  
  // All months data for the current year with appointment counts
  const allMonthsData = [
    { name: "Jan", appointments: 20, monthIndex: 0 },
    { name: "Feb", appointments: 25, monthIndex: 1 },
    { name: "Mar", appointments: 18, monthIndex: 2 },
    { name: "Apr", appointments: 32, monthIndex: 3 },
    { name: "May", appointments: 28, monthIndex: 4 },
    { name: "Jun", appointments: 35, monthIndex: 5 },
    { name: "Jul", appointments: 22, monthIndex: 6 },
    { name: "Aug", appointments: 38, monthIndex: 7 },
    { name: "Sep", appointments: 31, monthIndex: 8 },
    { name: "Oct", appointments: 42, monthIndex: 9 },
    { name: "Nov", appointments: 29, monthIndex: 10 },
    { name: "Dec", appointments: 33, monthIndex: 11 }
  ];
  
  // Filter to show only completed months (months before current month)
  const completedMonths = allMonthsData.filter(month => month.monthIndex < currentMonth);
  
  // If we're in January (currentMonth = 0), show previous year's completed months
  if (currentMonth === 0) {
    const previousYearData = [
      { name: "Jan", appointments: 15 },
      { name: "Feb", appointments: 22 },
      { name: "Mar", appointments: 18 },
      { name: "Apr", appointments: 25 },
      { name: "May", appointments: 30 },
      { name: "Jun", appointments: 28 },
      { name: "Jul", appointments: 24 },
      { name: "Aug", appointments: 32 },
      { name: "Sep", appointments: 27 },
      { name: "Oct", appointments: 35 },
      { name: "Nov", appointments: 31 },
      { name: "Dec", appointments: 29 }
    ];
    
    // Calculate growth rates for previous year (non-negative, month-over-month)
    return previousYearData.map((month, index) => {
      if (index === 0) {
        return { name: month.name, value: 0 }; // First month has no growth rate
      }
      const previousMonth = previousYearData[index - 1];
      const rawGrowth = ((month.appointments - previousMonth.appointments) / previousMonth.appointments) * 100;
      const growthRate = Math.max(0, Math.round(rawGrowth));
      return { name: month.name, value: growthRate };
    });
  }
  
  // Calculate growth rates for completed months of current year (non-negative, month-over-month)
  return completedMonths.map((month, index) => {
    if (index === 0) {
      return { name: month.name, value: 0 }; // First month has no growth rate
    }
    const previousMonth = completedMonths[index - 1];
    const rawGrowth = ((month.appointments - previousMonth.appointments) / previousMonth.appointments) * 100;
    const growthRate = Math.max(0, Math.round(rawGrowth));
    return { name: month.name, value: growthRate };
  });
};

// Health Index Score (CIBIL-style 300–900) with category breakdown
export const getHealthIndexData = (doctorName = "Dr. John Smith") => {
  const dashboard = getDashboardData(doctorName);
  const { appointmentAcquisitionRate, treatmentSuccessRate, treatmentProgressEfficiency } = dashboard.metrics;

  // Category maximums total 1000
  const categoriesMax = {
    Physical: 300,
    Nutrition: 200,
    Mental: 200,
    Preventive: 200,
    Lifestyle: 100
  };

  const toScore = (pct, max) => Math.max(0, Math.min(max, Math.round((pct / 100) * max)));

  // Derive category percentages from operational metrics
  const physicalPct = (0.7 * treatmentSuccessRate) + (0.3 * treatmentProgressEfficiency);
  const nutritionPct = (0.6 * appointmentAcquisitionRate) + (0.4 * treatmentSuccessRate);
  const mentalPct = (0.5 * treatmentSuccessRate) + (0.5 * treatmentProgressEfficiency);
  const preventivePct = (0.7 * appointmentAcquisitionRate) + (0.3 * treatmentProgressEfficiency);
  const lifestylePct = (appointmentAcquisitionRate + treatmentSuccessRate + treatmentProgressEfficiency) / 3;

  const achievedByCategory = {
    Physical: toScore(physicalPct, categoriesMax.Physical),
    Nutrition: toScore(nutritionPct, categoriesMax.Nutrition),
    Mental: toScore(mentalPct, categoriesMax.Mental),
    Preventive: toScore(preventivePct, categoriesMax.Preventive),
    Lifestyle: toScore(lifestylePct, categoriesMax.Lifestyle)
  };

  const totalMax = Object.values(categoriesMax).reduce((a, b) => a + b, 0); // 1000
  const totalAchieved = Object.values(achievedByCategory).reduce((a, b) => a + b, 0);

  // Map to 300–900 scale: 300 base + 0–600 from achievement ratio
  const overallScore = 300 + Math.round((totalAchieved / totalMax) * 600);

  let band = "critical";
  if (overallScore >= 750) band = "excellent";
  else if (overallScore >= 600) band = "good";
  else if (overallScore >= 450) band = "risky";

  const breakdown = Object.keys(categoriesMax).map((name) => {
    const max = categoriesMax[name];
    const achieved = achievedByCategory[name];
    return { name, achieved, remaining: max - achieved, max };
  });

  return {
    overallScore, // 300–900
    band, // excellent | good | risky | critical
    breakdown,
    totals: { achieved: totalAchieved, max: totalMax }
  };
};

// Calculate dynamic packages recommendation based on doctor performance
export const getPackagesRecommendation = (doctorName = "Dr. John Smith") => {
  const dashboard = getDashboardData(doctorName);
  const { appointmentAcquisitionRate, treatmentSuccessRate, treatmentProgressEfficiency } = dashboard.metrics;
  
  // Base recommendation on performance metrics
  // Higher performance = more packages recommended
  const performanceScore = (appointmentAcquisitionRate + treatmentSuccessRate + treatmentProgressEfficiency) / 3;
  
  // Calculate packages based on performance and patient load
  const basePackages = Math.round((performanceScore / 100) * 20); // 0-20 base
  const patientFactor = Math.min(dashboard.totalPatients / 10, 5); // 0-5 based on patient count
  const successFactor = dashboard.closedCases > 0 ? Math.min(dashboard.closedCases / 5, 3) : 1; // 0-3 based on success
  
  const totalPackages = Math.max(5, Math.min(25, basePackages + patientFactor + successFactor));
  
  return Math.round(totalPackages);
};

// Generate medicine suggestions based on patient conditions
export const getMedicineSuggestions = (doctorName = "Dr. John Smith") => {
  const dashboard = getDashboardData(doctorName);
  const patients = dashboard.patients;
  
  // Count conditions to determine most common medicines needed
  const conditionCounts = {};
  patients.forEach(patient => {
    const condition = patient.condition.toLowerCase();
    conditionCounts[condition] = (conditionCounts[condition] || 0) + 1;
  });
  
  // Map conditions to common medicines
  const medicineMapping = {
    'diabetes type 2': 'Metformin',
    'hypertension': 'Antihypertensives',
    'fever, cold': 'Paracetamol',
    'asthma': 'Cetirizine',
    'high cholesterol': 'Antihypertensives',
    'cardiovascular disease': 'Antihypertensives',
    'chronic kidney disease': 'Antihypertensives',
    'post-surgery recovery': 'Antibiotics',
    'minor injury': 'Paracetamol'
  };
  
  // Count medicine frequency
  const medicineCounts = {};
  Object.entries(conditionCounts).forEach(([condition, count]) => {
    const medicine = medicineMapping[condition];
    if (medicine) {
      medicineCounts[medicine] = (medicineCounts[medicine] || 0) + count;
    }
  });
  
  // Calculate total patients for percentage calculation
  const totalPatients = patients.length;
  
  // Sort by frequency and return top 5 with percentages
  const sortedMedicines = Object.entries(medicineCounts)
    .sort(([,a], [,b]) => b - a)
    .slice(0, 5)
    .map(([medicine, count]) => ({ 
      medicine, 
      count, 
      percentage: totalPatients > 0 ? Math.round((count / totalPatients) * 100) : 0 
    }));
  
  // If no specific conditions, suggest common medicines with default percentages
  if (sortedMedicines.length === 0) {
    return [
      { medicine: 'Paracetamol', count: 0, percentage: 0 },
      { medicine: 'Antibiotics', count: 0, percentage: 0 },
      { medicine: 'Metformin', count: 0, percentage: 0 },
      { medicine: 'Antihypertensives', count: 0, percentage: 0 },
      { medicine: 'Cetirizine', count: 0, percentage: 0 }
    ];
  }
  
  return sortedMedicines;
};

// Generate AI insights for case referrals and overall performance
export const getCaseInsights = (doctorName = "Dr. John Smith") => {
  const dashboard = getDashboardData(doctorName);
  const { appointmentAcquisitionRate, treatmentSuccessRate, treatmentProgressEfficiency } = dashboard.metrics;
  
  // Calculate referral rate
  const referralRate = dashboard.totalPatients > 0 ? (dashboard.referredToOther / dashboard.totalPatients) * 100 : 0;
  const overallScore = (appointmentAcquisitionRate + treatmentSuccessRate + treatmentProgressEfficiency) / 3;
  
  // Generate concise AI analysis (4-5 lines max)
  let analysis = "";
  
  // Referral analysis
  if (referralRate > 30) {
    analysis = `High referral rate (${referralRate.toFixed(1)}%) - consider specialized training to reduce external referrals. `;
  } else if (referralRate > 10) {
    analysis = `Moderate referral rate (${referralRate.toFixed(1)}%) - balanced case management with appropriate specialist utilization. `;
  } else {
    analysis = `Low referral rate (${referralRate.toFixed(1)}%) - strong diagnostic capabilities, consider mentoring colleagues. `;
  }
  
  // Performance summary
  if (overallScore > 80) {
    analysis += `Outstanding performance (${overallScore.toFixed(1)}/100) - continue current practices and consider leadership roles.`;
  } else if (overallScore > 60) {
    analysis += `Good performance (${overallScore.toFixed(1)}/100) - focus on identified weak areas for optimization.`;
  } else {
    analysis += `Performance needs improvement (${overallScore.toFixed(1)}/100) - prioritize core competencies and seek training.`;
  }
  
  // Key recommendation
  if (treatmentSuccessRate < 60) {
    analysis += ` Review treatment protocols for better outcomes.`;
  } else if (appointmentAcquisitionRate < 40) {
    analysis += ` Implement patient recall campaigns to boost appointments.`;
  } else if (treatmentProgressEfficiency < 50) {
    analysis += ` Streamline follow-up processes for better case progression.`;
  }
  
  return analysis || "Continue monitoring performance metrics for optimal care delivery.";
};
