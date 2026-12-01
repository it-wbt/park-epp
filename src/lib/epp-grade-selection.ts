export const eppGradeSelectionContent = {
  heading: 'Expanded Polypropylene (EPP) Foam Grade Selection Guide (20–150 kg/m³)',
  title: 'EPP Foam Grade Selection Guide 20–150 kg/m³ | Park Nonwoven',
  description: 'Select Expanded Polypropylene (EPP) foam grades (20–150 kg/m³) for EV batteries, automotive, HVAC and reusable packaging. PAN India OEM supply.',
  question: 'How do you select the right EPP foam grade?',
  answer: 'Select Expanded Polypropylene (EPP) foam by moulded density (20–150 kg/m³), impact energy, load and operating temperature. Lower densities support insulation and lightweight dunnage; higher densities support structural applications. Confirm grade-specific compression, flame, electrical and temperature data, including suitability for the intended −40°C to +110°C exposure.',
};

export const eppDensityTiers = [
  {
    density: '20–30 kg/m³',
    application: 'Cold chain boxes and lightweight insulating inserts',
    standards: 'UL94 HF-1 evidence if required; confirm grade and tested thickness.',
  },
  {
    density: '35–45 kg/m³',
    application: 'EV battery trays and returnable handling inserts',
    standards: 'UL94 HF-1 or FMVSS 302 evidence as specified by the OEM; confirm grade and tested thickness.',
  },
  {
    density: '60–90 kg/m³',
    application: 'Automotive bumper / seat cores',
    standards: 'FMVSS 302 evidence where required by the vehicle programme; confirm grade and tested thickness.',
  },
  {
    density: '100–150 kg/m³',
    application: 'Structural load dunnage and higher-load supports',
    standards: 'UL94 HF-1 or FMVSS 302 evidence only where the application requires it; confirm grade and tested thickness.',
  },
];

export const eppGradeSelectionFaqs = [
  {
    question: 'How should I choose an EPP foam density for a loaded component?',
    answer: 'Use the 20–150 kg/m³ range to shortlist candidate moulded densities, then compare compression at the specified strain, creep under sustained load, impact response and part geometry. Validate the finished component at the actual payload, stacking load and operating temperature; density alone does not establish a safe load rating.',
  },
  {
    question: 'Do all EPP foam grades meet UL94 HF-1 or FMVSS 302?',
    answer: 'No. Flame performance is specific to the material grade and test conditions, including specimen thickness. If the application requires UL94 HF-1 or FMVSS 302 evidence, request the relevant grade report and confirm that its scope matches the intended part. Validate any additional OEM or assembly requirements separately.',
  },
  {
    question: 'Can ESD or antistatic EPP be specified for battery trays and electronics?',
    answer: 'Discuss a dedicated ESD or antistatic grade when the handling process needs controlled electrical properties. Specify the required surface or volume resistance, conditioning humidity, cleaning exposure and service life, then verify representative moulded parts against those limits. Standard EPP should not be assumed to provide ESD protection.',
  },
];
