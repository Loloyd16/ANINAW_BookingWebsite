import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import type { Booking } from '../types';

const STORAGE_KEY = 'aninaw.bookings.v1';

const load = (): Booking[] => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Booking[]) : [];
  } catch {
    return [];
  }
};

const save = (bookings: Booking[]) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings));
  } catch {
    /* storage unavailable — keep in memory only */
  }
};

const makeRef = () => {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let s = '';
  for (let i = 0; i < 6; i++) s += chars[Math.floor(Math.random() * chars.length)];
  return `ANW-${s}`;
};

interface BookingsValue {
  bookings: Booking[];
  addBooking: (b: Omit<Booking, 'ref' | 'createdAt' | 'status'>) => Booking;
  cancelBooking: (ref: string) => void;
  getBooking: (ref: string | undefined) => Booking | undefined;
  /** Dates a photographer is already booked through this app (non-cancelled). */
  bookedDatesFor: (photographerId: string) => string[];
}

const BookingsContext = createContext<BookingsValue | null>(null);

export function BookingsProvider({ children }: { children: ReactNode }) {
  const [bookings, setBookings] = useState<Booking[]>(load);

  useEffect(() => save(bookings), [bookings]);

  const addBooking = useCallback<BookingsValue['addBooking']>((b) => {
    const booking: Booking = { ...b, ref: makeRef(), createdAt: new Date().toISOString(), status: 'Pending' };
    setBookings((prev) => [booking, ...prev]);
    return booking;
  }, []);

  const cancelBooking = useCallback((ref: string) => {
    setBookings((prev) => prev.map((b) => (b.ref === ref ? { ...b, status: 'Cancelled' } : b)));
  }, []);

  const value = useMemo<BookingsValue>(
    () => ({
      bookings,
      addBooking,
      cancelBooking,
      getBooking: (ref) => bookings.find((b) => b.ref === ref),
      bookedDatesFor: (id) => bookings.filter((b) => b.photographerId === id && b.status !== 'Cancelled').map((b) => b.date),
    }),
    [bookings, addBooking, cancelBooking],
  );

  return <BookingsContext.Provider value={value}>{children}</BookingsContext.Provider>;
}

// eslint-disable-next-line react/only-export-components
export function useBookings() {
  const ctx = useContext(BookingsContext);
  if (!ctx) throw new Error('useBookings must be used inside BookingsProvider');
  return ctx;
}
