"use client";

import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { clock, openingHours, pretty } from "@/lib/hours";
import {
  type Booking,
  type Seating,
  MAX_PARTY,
  freeSlots,
  loadBookings,
  longDate,
  newRef,
  saveBookings,
  slotsFor,
  upcomingDays,
  ymd,
} from "@/lib/booking";

type Field = "name" | "phone" | "email";
interface FormError {
  field?: Field;
  message: string;
}

const emptyDetails = { name: "", phone: "", email: "", notes: "" };

export default function BookingForm() {
  // The date and saved bookings are only known in the browser, so they load after mount.
  const [now, setNow] = useState<Date | null>(null);
  const [bookings, setBookings] = useState<Booking[]>([]);

  const [dayIndex, setDayIndex] = useState<number | null>(null);
  const [time, setTime] = useState<number | null>(null);
  const [party, setParty] = useState(2);
  const [seating, setSeating] = useState<Seating>("Inside");
  const [details, setDetails] = useState(emptyDetails);
  const [error, setError] = useState<FormError | null>(null);
  const [confirmed, setConfirmed] = useState<Booking | null>(null);

  const fieldRefs = { name: useRef<HTMLInputElement>(null), phone: useRef<HTMLInputElement>(null), email: useRef<HTMLInputElement>(null) };
  const doneRef = useRef<HTMLDivElement>(null);

  const days = useMemo(() => (now ? upcomingDays(now) : []), [now]);
  const freeByDay = useMemo(
    () => days.map((d) => (now ? freeSlots(d, party, bookings, now) : [])),
    [days, party, bookings, now],
  );
  const firstFreeDay = () => {
    const i = freeByDay.findIndex((slots, j) => openingHours[days[j].getDay()] && slots.length > 0);
    return i < 0 ? null : i;
  };

  useEffect(() => {
    setNow(new Date());
    setBookings(loadBookings());
  }, []);

  // Open on the first day with free tables, so times show straight away.
  useEffect(() => {
    if (dayIndex === null && days.length) setDayIndex(firstFreeDay());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [days.length]);

  // If a change (e.g. a bigger party) fills the chosen time, drop it.
  const free = useMemo(() => (dayIndex !== null ? freeByDay[dayIndex] : []), [dayIndex, freeByDay]);
  useEffect(() => {
    if (time !== null && !free.includes(time)) setTime(null);
  }, [free, time]);

  useEffect(() => {
    if (confirmed) doneRef.current?.focus();
  }, [confirmed]);

  const update = (key: keyof typeof emptyDetails) => (e: { target: { value: string } }) => {
    setDetails((d) => ({ ...d, [key]: e.target.value }));
    if (error?.field === key) setError(null);
  };

  function fail(message: string, field?: Field) {
    setError({ field, message });
    if (field) fieldRefs[field].current?.focus();
    return false;
  }

  function validate() {
    if (dayIndex === null) return fail("Choose a day for your booking.");
    if (time === null) return fail("Choose a time for your booking.");
    if (!details.name.trim()) return fail("Enter the name the booking is under.", "name");
    if (details.phone.replace(/\D/g, "").length < 10)
      return fail("Enter a phone number we can reach you on, like 07700 900123.", "phone");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(details.email.trim()))
      return fail("Enter an email address, like name@example.com.", "email");
    return true;
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!validate() || dayIndex === null || time === null) return;
    // Demo only: a real site would POST this to an API route or a form service here.
    const booking: Booking = {
      ref: newRef(),
      date: ymd(days[dayIndex]),
      time,
      party,
      seating,
      name: details.name.trim(),
      made: new Date().toISOString(),
    };
    const next = [...bookings, booking];
    setBookings(next);
    saveBookings(next);
    setConfirmed(booking);
    setError(null);
  }

  function reset(message?: string) {
    setConfirmed(null);
    setDetails(emptyDetails);
    setParty(2);
    setSeating("Inside");
    setTime(null);
    setDayIndex(firstFreeDay());
    setError(message ? { message } : null);
  }

  function cancel() {
    if (!confirmed) return;
    const next = bookings.filter((b) => b.ref !== confirmed.ref);
    setBookings(next);
    saveBookings(next);
    reset("Booking cancelled. That time is free again.");
  }

  const setPartySize = (n: number) => setParty(Math.min(MAX_PARTY, Math.max(1, n || 1)));
  const invalid = (f: Field) => (error?.field === f ? true : undefined);
  const day = dayIndex !== null ? days[dayIndex] : null;

  return (
    <form className="card" onSubmit={onSubmit} noValidate>
      {confirmed ? (
        <div className="done" ref={doneRef} tabIndex={-1}>
          <h3>Table booked</h3>
          <p>
            {confirmed.name}, your table for {confirmed.party} is booked for {longDate(new Date(confirmed.date + "T00:00"))}{" "}
            at {pretty(confirmed.time)}
            {confirmed.seating === "Outside" ? ", outside if the weather's kind." : "."}
          </p>
          <p className="ref">
            Booking reference <strong>{confirmed.ref}</strong>
          </p>
          <p className="hint">We&apos;d normally email this to you. On this demo site, nothing is sent.</p>
          <div className="actions">
            <button type="button" className="btn" onClick={() => reset()}>
              Make another booking
            </button>
            <button type="button" className="btn ghost" onClick={cancel}>
              Cancel this booking
            </button>
          </div>
        </div>
      ) : (
        <>
          <fieldset>
            <legend>Day</legend>
            <div className="days scroll" role="radiogroup" aria-label="Choose a day">
              {days.map((d, i) => {
                const unavailable = !openingHours[d.getDay()] || freeByDay[i].length === 0;
                return (
                  <button
                    key={ymd(d)}
                    type="button"
                    className="day"
                    role="radio"
                    aria-checked={dayIndex === i}
                    aria-label={`${longDate(d)}${unavailable ? ", unavailable" : ""}`}
                    disabled={unavailable}
                    onClick={() => {
                      setDayIndex(i);
                      setTime(null);
                      setError(null);
                    }}
                  >
                    <small>{i === 0 ? "Today" : d.toLocaleDateString("en-GB", { weekday: "short" })}</small>
                    <b>{d.getDate()}</b>
                    <small>{d.toLocaleDateString("en-GB", { month: "short" })}</small>
                  </button>
                );
              })}
            </div>
          </fieldset>

          <fieldset>
            <legend>Time</legend>
            <div className="times" role="radiogroup" aria-label="Choose a time">
              {day &&
                slotsFor(day).map((m) => {
                  const open = free.includes(m);
                  return (
                    <button
                      key={m}
                      type="button"
                      className="time"
                      role="radio"
                      aria-checked={time === m}
                      aria-label={`${pretty(m)}${open ? "" : ", unavailable"}`}
                      disabled={!open}
                      onClick={() => {
                        setTime(m);
                        setError(null);
                      }}
                    >
                      {clock(m)}
                    </button>
                  );
                })}
            </div>
            <p className="hint">
              {!day
                ? "Pick a day to see free times."
                : free.length
                  ? `${free.length} times free on ${longDate(day)}. Crossed-out times are full or have passed.`
                  : "Fully booked that day. Try another day."}
            </p>
          </fieldset>

          <div className="row">
            <label className="field">
              Number of people
              <div className="stepper">
                <button type="button" aria-label="One fewer person" onClick={() => setPartySize(party - 1)}>
                  −
                </button>
                <input
                  id="party"
                  type="number"
                  min={1}
                  max={MAX_PARTY}
                  inputMode="numeric"
                  value={party}
                  onChange={(e) => setPartySize(parseInt(e.target.value, 10))}
                />
                <button type="button" aria-label="One more person" onClick={() => setPartySize(party + 1)}>
                  +
                </button>
              </div>
            </label>
            <label className="field">
              Seating
              <select id="seating" value={seating} onChange={(e) => setSeating(e.target.value as Seating)}>
                <option value="Inside">Inside</option>
                <option value="Outside">Outside, weather permitting</option>
                <option value="Any">No preference</option>
              </select>
            </label>
          </div>

          <div className="row">
            <label className="field">
              Name
              <input id="name" ref={fieldRefs.name} type="text" autoComplete="name" required aria-invalid={invalid("name")} value={details.name} onChange={update("name")} />
            </label>
            <label className="field">
              Phone
              <input id="phone" ref={fieldRefs.phone} type="tel" autoComplete="tel" required aria-invalid={invalid("phone")} value={details.phone} onChange={update("phone")} />
            </label>
          </div>
          <label className="field">
            Email
            <input id="email" ref={fieldRefs.email} type="email" autoComplete="email" required aria-invalid={invalid("email")} value={details.email} onChange={update("email")} />
          </label>
          <label className="field">
            <span>
              Anything we should know? <span className="opt">Optional</span>
            </span>
            <textarea id="notes" rows={3} placeholder="Allergies, a high chair, a birthday…" value={details.notes} onChange={update("notes")} />
          </label>

          <p className="error" role="alert">
            {error?.message}
          </p>
          <button className="btn wide" type="submit">
            Book table
          </button>
        </>
      )}
    </form>
  );
}
