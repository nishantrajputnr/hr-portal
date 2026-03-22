export const HOLIDAYS = [
  { date: '2025-01-14', name: 'Makar Sankranti', day: 'Tuesday', type: 'Regional', note: 'Regional Festival' },
  { date: '2025-01-26', name: 'Republic Day', day: 'Sunday', type: 'National', note: 'National Holiday' },
  { date: '2025-02-26', name: 'Maha Shivratri', day: 'Wednesday', type: 'Restricted', note: 'Religious Holiday' },
  { date: '2025-03-14', name: 'Holi', day: 'Friday', type: 'National', note: 'National Festival' },
  { date: '2025-04-14', name: 'Dr. Ambedkar Jayanti', day: 'Monday', type: 'National', note: 'National Holiday' },
  { date: '2025-04-18', name: 'Good Friday', day: 'Friday', type: 'National', note: 'Religious Holiday' },
  { date: '2025-05-01', name: 'Labour Day', day: 'Thursday', type: 'Company Off', note: 'Company Holiday' },
  { date: '2025-06-07', name: 'Eid ul-Fitr', day: 'Saturday', type: 'National', note: 'Religious Holiday' },
  { date: '2025-08-15', name: 'Independence Day', day: 'Friday', type: 'National', note: 'National Holiday' },
  { date: '2025-08-27', name: 'Janmashtami', day: 'Wednesday', type: 'National', note: 'Religious Festival' },
  { date: '2025-09-05', name: 'Ganesh Chaturthi', day: 'Friday', type: 'Regional', note: 'Regional Festival' },
  { date: '2025-10-02', name: 'Gandhi Jayanti', day: 'Thursday', type: 'National', note: 'National Holiday' },
  { date: '2025-10-20', name: 'Dussehra', day: 'Monday', type: 'National', note: 'National Festival' },
  { date: '2025-10-23', name: 'Diwali', day: 'Thursday', type: 'Company Off', note: 'Company Off (3 days)' },
  { date: '2025-12-25', name: 'Christmas Day', day: 'Thursday', type: 'National', note: 'National Holiday' },
];

export const TYPE_COLORS = {
  National:    { bg: 'bg-rose-100',    text: 'text-rose-700',    cal: '#fecdd3' },
  Restricted:  { bg: 'bg-purple-100',  text: 'text-purple-700',  cal: '#e9d5ff' },
  Regional:    { bg: 'bg-blue-100',    text: 'text-blue-700',    cal: '#bfdbfe' },
  'Company Off': { bg: 'bg-emerald-100', text: 'text-emerald-700', cal: '#a7f3d0' },
};
