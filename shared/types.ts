// Screen types
export type Screen =
  | 'signup'
  | 'selectKindergarten'
  | 'myChild'
  | 'registration'
  | 'registerAbsence'
  | 'previousRegistrations'
  | 'calendar';

// Kindergarten
export interface Kindergarten {
  id: string;
  name: string;
  address: string;
}

// Child
export interface Child {
  id: string;
  name: string;
  status: string;
  image: string;
  lastMeal: {
    time: string;
    note: string;
  };
  lastNap: {
    time: string;
    location: string;
  };
  pickupTime: {
    time: string;
    remaining: string;
  };
}

// Child Status (for registration)
export interface ChildStatus {
  checkedIn: boolean;
  checkInTime: string;
  checkedOut: boolean;
  checkOutTime: string | null;
  expectedPickup: string;
  checkedInBy: string;
}

// Calendar Event
export interface CalendarEvent {
  date: number;
  type: 'birthday' | 'trip' | 'event' | 'lunch';
  title: string;
  color: string;
}

// Registration History
export interface RegistrationHistory {
  id: string;
  date: string;
  type: 'completed' | 'absence';
  checkIn?: string;
  checkOut?: string;
  reason?: string;
}

// Absence Reason
export type AbsenceReason = 'sick' | 'vacation' | 'other';

// Time Duration
export type TimeDuration = 'full' | 'morning' | 'afternoon';
