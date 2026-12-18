"use client";

import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { clock, openingHours, pretty } from "@/lib/hours";
import {
  type AccessNeed,
  type Booking,
  type Seating,
  MAX_PARTY,
  accessNeedOptions,
  freeSlots,
  longDate,
  newRef,
  slotsFor,
  upcomingDays,
  ymd,
} from "@/lib/booking";
import { setBookings, useBookings, useNow } from "@/lib/client-stores";

/** Every place an error can point at. Each has a message element with id `${field}-error`. */
type Field = "day" | "time" | "name" | "phone" | "email";
interface FormError {
  field: Field;
  message: string;
}

const emptyDetails = { name: "", phone: "", email: "", notes: "" };

/** An error message shown above its field; screen readers hear "Error:" first. */
function ErrorText({ field, error }: { field: Field; error: FormError | null }) {
  if (error?.field !== field) return null;
  return (
    <p className="field-error" id={`${field}-error`}>
      <span className="sr-only">Error: </span>
      {error.message}
    </p>
  );
}

export default function BookingForm() {
  // The date and saved bookings only exist in the browser; both are null/empty in the static HTML.
  const now = useNow();
  const bookings = useBookings();

  // What the visitor picked. null = nothing picked yet (the day then defaults to the first free one).
  const [pickedDay, setPickedDay] = useState<number | null>(null);
  const [pickedTime, setPickedTime] = useState<number | null>(null);
  const [party, setParty] = useState(2);
  const [seating, setSeating] = useState<Seating>("Inside");
  const [needs, setNeeds] = useState<AccessNeed[]>([]);
  const [details, setDetails] = useState(emptyDetails);
  const [error, setError] = useState<FormError | null>(null);
  const [status, setStatus] = useState(""); // polite announcements for screen readers
  const [confirmed, setConfirmed] = useState<Booking | null>(null);

  const formRef = useRef<HTMLFormElement>(null);
  const doneRef = useRef<HTMLHeadingElement>(null);

  const days = useMemo(() => (now ? upcomingDays(now) : []), [now]);
  const freeByDay = useMemo(
    () => days.map((d) => (now ? freeSlots(d, party, bookings, now) : [])),
    [days, party, bookings, now],
  );
  const firstFreeDay = useMemo(() => {
    const i = freeByDay.findIndex((slots, j) => openingHours[days[j].getDay()] && slots.length > 0);
    return i < 0 ? null : i;
  }, [freeByDay, days]);

  // Open on the first day with free tables, so times show straight away.
  const dayIndex = pickedDay ?? firstFreeDay;
  const free = useMemo(() => (dayIndex !== null ? freeByDay[dayIndex] : []), [dayIndex, freeByDay]);
  // A picked time only counts while it's still free (a bigger party can fill it).
  const time = pickedTime !== null && free.includes(pickedTime) ? pickedTime : null;

  // Move focus to the confirmation so screen readers read it straight away.
  useEffect(() => {
    if (confirmed) doneRef.current?.focus();
  }, [confirmed]);

  // After an error appears, move focus to the field it belongs to (once the message is in the page).
  useEffect(() => {
    const form = formRef.current;
    if (!error || !form) return;
    const target =
      error.field === "day" || error.field === "time"
        ? form.querySelector<HTMLInputElement>(`input[name="${error.field}"]:not(:disabled)`)
        : form.querySelector<HTMLInputElement>(`#${error.field}`);
    target?.focus();
  }, [error]);

  const update = (key: keyof typeof emptyDetails) => (e: { target: { value: string } }) => {
    setDetails((d) => ({ ...d, [key]: e.target.value }));
    if (error?.field === key) setError(null);
  };

  const fail = (field: Field, message: string) => {
    setError({ field, message });
    return false;
  };

  function validate() {
    if (dayIndex === null) return fail("day", "Choose a day for your booking.");
    if (time === null) return fail("time", "Choose a time for your booking.");
    if (!details.name.trim()) return fail("name", "Enter the name the booking is under.");
    if (details.phone.replace(/\D/g, "").length < 10)
      return fail("phone", "Enter a phone number we can reach you on, like 07700 900123.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(details.email.trim()))
      return fail("email", "Enter an email address, like name@example.com.");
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
      accessNeeds: needs,
      made: new Date().toISOString(),
    };
    setBookings([...bookings, booking]);
    setConfirmed(booking);
    setError(null);
  }

  function reset(message = "") {
    setConfirmed(null);
    setDetails(emptyDetails);
    setParty(2);
    setSeating("Inside");
    setNeeds([]);
    setPickedTime(null);
    setPickedDay(null);
    setError(null);
    setStatus(message);
  }

  function cancel() {
    if (!confirmed) return;
    setBookings(bookings.filter((b) => b.ref !== confirmed.ref));
    reset("Booking cancelled. That time is free again.");
  }

  function setPartySize(n: number) {
    const size = Math.min(MAX_PARTY, Math.max(1, n || 1));
    setParty(size);
    let message = n > MAX_PARTY ? `${MAX_PARTY} is the most we can book online.` : `${size} ${size === 1 ? "person" : "people"}`;
    // Tell screen-reader users if the bigger party means their chosen time is no longer free.
    if (now && time !== null && dayIndex !== null && !freeSlots(days[dayIndex], size, bookings, now).includes(time)) {
      message += `. ${pretty(time)} is not free for ${size} people. Choose another time.`;
      setPickedTime(null);
    }
    setStatus(message);
  }

  const toggleNeed = (id: AccessNeed) => setNeeds((n) => (n.includes(id) ? n.filter((x) => x !== id) : [...n, id]));

  /** Props that tie an input to its error message, so screen readers read both. */
  const errorProps = (f: Field) =>
    error?.field === f ? { "aria-invalid": true, "aria-describedby": `${f}-error` } : {};

  const day = dayIndex !== null ? days[dayIndex] : null;
  const needLabels = (list: AccessNeed[]) =>
    accessNeedOptions.filter((o) => list.includes(o.id)).map((o) => o.label.toLowerCase());

  return (
    <form className="card" ref={formRef} onSubmit={onSubmit} noValidate aria-label="Book a table">
      {/* Polite announcements: party size changes, a time becoming unavailable, cancellations. */}
      <p className="sr-only" role="status">
        {status}
      </p>

      {confirmed ? (
        <div className="done">
          <h3 ref={doneRef} tabIndex={-1}>
            Table booked
          </h3>
          <p>
            {confirmed.name}, your table for {confirmed.party} is booked for{" "}
            {longDate(new Date(confirmed.date + "T00:00"))} at {pretty(confirmed.time)}
            {confirmed.seating === "Outside" ? ", outside if the weather's kind." : "."}
          </p>
          {confirmed.accessNeeds.length > 0 && (
            <p>We&apos;ll have this ready for you: {needLabels(confirmed.accessNeeds).join(", ")}.</p>
          )}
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
          <p className="hint form-intro">All fields are required unless marked optional.</p>

          <fieldset aria-describedby={error?.field === "day" ? "day-error" : undefined}>
            <legend>Day</legend>
            <ErrorText field="day" error={error} />
            <div className="days scroll">
              {days.map((d, i) => {
                const closed = !openingHours[d.getDay()];
                const unavailable = closed || freeByDay[i].length === 0;
                return (
                  <label key={ymd(d)} className="day">
                    <input
                      type="radio"
                      name="day"
                      className="sr-only"
                      checked={dayIndex === i}
                      disabled={unavailable}
                      onChange={() => {
                        setPickedDay(i);
                        setPickedTime(null);
                        setError(null);
                      }}
                    />
                    <span className="face" aria-hidden="true">
                      <small>{i === 0 ? "Today" : d.toLocaleDateString("en-GB", { weekday: "short" })}</small>
                      <b>{d.getDate()}</b>
                      <small>{d.toLocaleDateString("en-GB", { month: "short" })}</small>
                    </span>
                    <span className="sr-only">
                      {i === 0 ? "Today, " : ""}
                      {longDate(d)}
                      {unavailable ? (closed ? ", closed" : ", fully booked") : ""}
                    </span>
                  </label>
                );
              })}
            </div>
          </fieldset>

          <fieldset aria-describedby={error?.field === "time" ? "time-error time-hint" : "time-hint"}>
            <legend>Time</legend>
            <ErrorText field="time" error={error} />
            <div className="times">
              {day &&
                slotsFor(day).map((m) => {
                  const open = free.includes(m);
                  return (
                    <label key={m} className="time">
                      <input
                        type="radio"
                        name="time"
                        className="sr-only"
                        checked={time === m}
                        disabled={!open}
                        onChange={() => {
                          setPickedTime(m);
                          setError(null);
                        }}
                      />
                      <span className="face" aria-hidden="true">
                        {clock(m)}
                      </span>
                      <span className="sr-only">
                        {pretty(m)}
                        {open ? "" : ", unavailable"}
                      </span>
                    </label>
                  );
                })}
            </div>
            <p className="hint" id="time-hint" aria-live="polite">
              {!day
                ? "Pick a day to see free times."
                : free.length
                  ? `${free.length} ${free.length === 1 ? "time" : "times"} free on ${longDate(day)}. Crossed-out times are full or have passed.`
                  : "Fully booked that day. Try another day."}
            </p>
          </fieldset>

          <div className="row">
            <div className="field">
              <label htmlFor="party">Number of people</label>
              <div className="stepper">
                <button type="button" aria-label="One fewer person" aria-controls="party" disabled={party <= 1} onClick={() => setPartySize(party - 1)}>
                  −
                </button>
                <input
                  id="party"
                  type="number"
                  min={1}
                  max={MAX_PARTY}
                  inputMode="numeric"
                  aria-describedby="party-hint"
                  value={party}
                  onChange={(e) => setPartySize(parseInt(e.target.value, 10))}
                />
                <button type="button" aria-label="One more person" aria-controls="party" disabled={party >= MAX_PARTY} onClick={() => setPartySize(party + 1)}>
                  +
                </button>
              </div>
              <p className="hint" id="party-hint">
                Up to {MAX_PARTY} online. More? Call 0114 496 0123.
              </p>
            </div>
            <div className="field">
              <label htmlFor="seating">Seating</label>
              <select id="seating" value={seating} onChange={(e) => setSeating(e.target.value as Seating)}>
                <option value="Inside">Inside</option>
                <option value="Outside">Outside, weather permitting</option>
                <option value="Any">No preference</option>
              </select>
            </div>
          </div>

          <fieldset className="needs" aria-describedby="needs-hint">
            <legend>
              Access needs <span className="opt">Optional</span>
            </legend>
            <p className="hint" id="needs-hint">
              Tell us what would help and we&apos;ll have the right table ready.
            </p>
            <div className="checks">
              {accessNeedOptions.map((o) => (
                <label key={o.id} className="check">
                  <input type="checkbox" checked={needs.includes(o.id)} onChange={() => toggleNeed(o.id)} />
                  <span>{o.label}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <div className="row">
            <div className="field">
              <label htmlFor="name">Name</label>
              <ErrorText field="name" error={error} />
              <input id="name" type="text" autoComplete="name" required {...errorProps("name")} value={details.name} onChange={update("name")} />
            </div>
            <div className="field">
              <label htmlFor="phone">Phone</label>
              <ErrorText field="phone" error={error} />
              <input id="phone" type="tel" autoComplete="tel" required {...errorProps("phone")} value={details.phone} onChange={update("phone")} />
            </div>
          </div>
          <div className="field">
            <label htmlFor="email">Email</label>
            <ErrorText field="email" error={error} />
            <input id="email" type="email" autoComplete="email" required {...errorProps("email")} value={details.email} onChange={update("email")} />
          </div>
          <div className="field">
            <label htmlFor="notes">
              Anything else we should know? <span className="opt">Optional</span>
            </label>
            <textarea id="notes" rows={3} placeholder="Allergies, a high chair, a birthday…" value={details.notes} onChange={update("notes")} />
          </div>

          <button className="btn wide" type="submit">
            Book table
          </button>
        </>
      )}
    </form>
  );
}
