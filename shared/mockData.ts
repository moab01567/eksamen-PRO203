import { Kindergarten, Child, ChildStatus, CalendarEvent, RegistrationHistory } from './types';

// Kindergartens
export const kindergartens: Kindergarten[] = [
  { id: '1', name: 'Solsikken Barnehage', address: 'Solveien 12, Oslo' },
  { id: '2', name: 'Eventyr Barnehage', address: 'Eventyrveien 5, Oslo' },
  { id: '3', name: 'Regnbuen Barnehage', address: 'Regnbueveien 8, Oslo' },
  { id: '4', name: 'Skogen Barnehage', address: 'Skogsveien 22, Oslo' },
];

// Children
export const children: Child[] = [
  {
    id: '1',
    name: 'Tomas',
    status: 'Er trygg og leker ute!',
    image: 'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=400',
    lastMeal: {
      time: '11:30',
      note: 'Spiste godt - grønnsakssuppe',
    },
    lastNap: {
      time: '13:00 - 14:30',
      location: 'Blårommet',
    },
    pickupTime: {
      time: '16:00',
      remaining: '1t 15min',
    },
  },
  {
    id: '2',
    name: 'Emma',
    status: 'Koser seg med tegning!',
    image: 'https://images.unsplash.com/photo-1518977822534-7049a61ee0c2?w=400',
    lastMeal: {
      time: '11:45',
      note: 'Spiste godt - fiskekaker',
    },
    lastNap: {
      time: '13:15 - 14:45',
      location: 'Grønnrommet',
    },
    pickupTime: {
      time: '15:30',
      remaining: '45min',
    },
  },
];

// Child Status (for registration screen)
export const childStatus: ChildStatus = {
  checkedIn: true,
  checkInTime: '08:30',
  checkedOut: false,
  checkOutTime: null,
  expectedPickup: '16:00',
  checkedInBy: 'Anne (pedagogisk leder)',
};

// Calendar Events (November 2025)
export const calendarEvents: CalendarEvent[] = [
  { date: 5, type: 'birthday', title: 'Emmas bursdag', color: '#db2777' },
  { date: 12, type: 'trip', title: 'Tur til skogen', color: '#2563eb' },
  { date: 18, type: 'event', title: 'Foreldremøte', color: '#d97706' },
  { date: 21, type: 'lunch', title: 'Pizza lunsj', color: '#16a34a' },
  { date: 28, type: 'event', title: 'Juleforberedelser', color: '#db2777' },
];

// Registration History
export const registrationHistory: RegistrationHistory[] = [
  {
    id: '1',
    date: '29. nov 2025',
    type: 'completed',
    checkIn: '08:15',
    checkOut: '16:30',
  },
  {
    id: '2',
    date: '28. nov 2025',
    type: 'completed',
    checkIn: '08:30',
    checkOut: '16:00',
  },
  {
    id: '3',
    date: '27. nov 2025',
    type: 'absence',
    reason: 'Syk',
  },
  {
    id: '4',
    date: '26. nov 2025',
    type: 'completed',
    checkIn: '08:45',
    checkOut: '15:45',
  },
  {
    id: '5',
    date: '25. nov 2025',
    type: 'completed',
    checkIn: '08:20',
    checkOut: '16:15',
  },
  {
    id: '6',
    date: '22. nov 2025',
    type: 'completed',
    checkIn: '08:30',
    checkOut: '16:00',
  },
  {
    id: '7',
    date: '21. nov 2025',
    type: 'absence',
    reason: 'Ferie',
  },
  {
    id: '8',
    date: '20. nov 2025',
    type: 'completed',
    checkIn: '08:25',
    checkOut: '16:10',
  },
];
