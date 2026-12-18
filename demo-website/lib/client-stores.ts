"use client";

import { useSyncExternalStore } from "react";
import { type Booking, loadBookings, saveBookings } from "./booking";

/*
 * Browser-only values (the visitor's clock, bookings saved in localStorage) read through
 * useSyncExternalStore. The server snapshot is null, so the static HTML renders without them and React
 * fills them in after hydration, with no mismatch and no setState-in-effect.
 */

// ---- Current time, refreshed every minute ----
let now: Date | null = null;
function subscribeNow(onChange: () => void) {
  const timer = setInterval(() => {
    now = new Date();
    onChange();
  }, 60_000);
  return () => clearInterval(timer);
}
const getNow = () => (now ??= new Date());

export const useNow = () => useSyncExternalStore(subscribeNow, getNow, () => null);

// ---- Bookings saved in this browser ----
let bookings: Booking[] | null = null;
const listeners = new Set<() => void>();
function subscribeBookings(onChange: () => void) {
  listeners.add(onChange);
  // Keep other tabs in step.
  const onStorage = () => {
    bookings = loadBookings();
    onChange();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(onChange);
    window.removeEventListener("storage", onStorage);
  };
}
const getBookings = () => (bookings ??= loadBookings());
const noBookings: Booking[] = [];

export const useBookings = () => useSyncExternalStore(subscribeBookings, getBookings, () => noBookings);

export function setBookings(next: Booking[]) {
  bookings = next;
  saveBookings(next);
  listeners.forEach((l) => l());
}
