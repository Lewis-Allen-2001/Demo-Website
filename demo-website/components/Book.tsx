import BookingForm from "./BookingForm";

export default function Book() {
  return (
    <section className="book" id="book">
      <div className="wrap book-grid">
        <div className="book-intro">
          <h2>Book a table</h2>
          <p>Book up to four weeks ahead, for up to 8 people. For bigger groups or private hire, call us on 0114 496 0123.</p>
          <p>Walk-ins are always welcome; we keep half the tables free for them.</p>
          <p className="demo-note on-blue">Demo booking form: nothing is sent, and your details stay in this browser.</p>
        </div>
        <BookingForm />
      </div>
    </section>
  );
}
