export const STORAGE_KEYS = {
  users: 'airport_v1_users',
  flights: 'airport_v1_flights',
  bookings: 'airport_v1_bookings',
  session: 'airport_v1_session',
  messages: 'airport_v1_contact_messages',
}

export const defaultUsers = [
  {
    id: 'u1',
    name: 'Alex Passenger',
    email: 'passenger@demo.com',
    password: 'password123',
    role: 'passenger',
    phone: '+1 555 0101',
  },
  {
    id: 'u2',
    name: 'Jamie Employee',
    email: 'employee@demo.com',
    password: 'password123',
    role: 'employee',
    phone: '+1 555 0102',
  },
  {
    id: 'u3',
    name: 'Riley Admin',
    email: 'admin@demo.com',
    password: 'password123',
    role: 'admin',
    phone: '+1 555 0103',
  },
]

export const defaultFlights = [
  {
    id: 'f1',
    flightNo: 'SKY 101',
    origin: 'New York (JFK)',
    destination: 'London (LHR)',
    depart: '2026-04-15T08:30:00',
    arrive: '2026-04-15T20:45:00',
    price: 649,
    aircraft: 'Boeing 787',
  },
  {
    id: 'f2',
    flightNo: 'SKY 204',
    origin: 'Dubai (DXB)',
    destination: 'Singapore (SIN)',
    depart: '2026-04-16T01:15:00',
    arrive: '2026-04-16T13:20:00',
    price: 420,
    aircraft: 'Airbus A350',
  },
  {
    id: 'f3',
    flightNo: 'SKY 088',
    origin: 'Los Angeles (LAX)',
    destination: 'Tokyo (HND)',
    depart: '2026-04-17T11:00:00',
    arrive: '2026-04-18T15:30:00',
    price: 890,
    aircraft: 'Boeing 777',
  },
  {
    id: 'f4',
    flightNo: 'SKY 312',
    origin: 'London (LHR)',
    destination: 'Paris (CDG)',
    depart: '2026-04-14T07:00:00',
    arrive: '2026-04-14T08:25:00',
    price: 129,
    aircraft: 'Airbus A320',
  },
  {
    id: 'f5',
    flightNo: 'SKY 445',
    origin: 'Chicago (ORD)',
    destination: 'Toronto (YYZ)',
    depart: '2026-04-18T14:40:00',
    arrive: '2026-04-18T16:55:00',
    price: 189,
    aircraft: 'Boeing 737',
  },
  {
    id: 'f6',
    flightNo: 'SKY 601',
    origin: 'Singapore (SIN)',
    destination: 'Sydney (SYD)',
    depart: '2026-04-20T22:10:00',
    arrive: '2026-04-21T08:05:00',
    price: 510,
    aircraft: 'Airbus A380',
  },
]

/** 6 rows × ABC + DEF = 36 seats */
export function allSeatIds() {
  const rows = [1, 2, 3, 4, 5, 6]
  const cols = ['A', 'B', 'C', 'D', 'E', 'F']
  const ids = []
  rows.forEach((r) => cols.forEach((c) => ids.push(`${r}${c}`)))
  return ids
}

export const BOOKING_STATUS = {
  PENDING: 'pending',
  CONFIRMED: 'confirmed',
  CHECKED_IN: 'checked_in',
  CANCELLED: 'cancelled',
}
