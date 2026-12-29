export const siteConfig = {
  brandName: 'PERISTAL',
  parentBrand: 'CuraSense Medical',
  logoUrl: '/assets/logo/peristal-logo.jpg',
  topBannerText:
    "A silent gut is the symptom, and Peristal hears it first — CuraSense Medical's flagship product giving surgical zero-capital visibility into bowel recovery.",
  competitionLabel: 'Conrad Challenge 2026–2027',
  simulationUrl: 'https://peristal-simulation.vercel.app/index.html',
  // Set to a real URL when the innovation video is deployed; keep null to keep the CTA hidden/disabled.
  videoUrl: 'https://www.youtube.com/watch?v=8NVjSN7HsEk',
  showDisabledVideoButton: true,

  navLinks: [
    { id: 'home', label: 'Home' },
    { id: 'problem', label: 'The Problem' },
    { id: 'innovation', label: 'Our Innovation' },
    { id: 'how-it-works', label: 'How It Works' },
    { id: 'simulation', label: 'Simulation' },
    { id: 'team', label: 'Our Team' },
    { id: 'validation', label: 'Validation' },
    { id: 'impact', label: 'Impact' },
  ],

  simulationParameters: [
    { label: 'Sampling Rate', value: '8 kHz', note: 'Simulation configuration' },
    { label: 'ADC Resolution', value: '12-bit', note: 'Simulated quantization' },
    { label: 'Filter Range', value: '200–1000 Hz', note: 'Bandpass target' },
    { label: 'Communication', value: 'BLE Concept', note: 'Simulated telemetry' },
    { label: 'Activity Index', value: '0–100', note: 'Composite output scale' },
  ],

  contact: {
    emailPlaceholder: '[team-contact@peristal-project.placeholder]',
    competitionTrack: 'Conrad Challenge 2026–2027 — Health & Nutrition',
    locationPlaceholder: '[School / Organization Location Placeholder]',
  },
};
