import HoursTable from "./HoursTable";

export default function Visit() {
  return (
    <section className="visit" id="visit">
      <div className="wrap visit-grid">
        <div>
          <h2>Visit</h2>
          <p className="address">
            24 Foundry Lane
            <br />
            Kelham Yard
            <br />
            Sheffield S3 8BD
          </p>
          <p>
            Five minutes&apos; walk from the Shalesmoor tram stop, with step-free routes all the way. Bike racks out
            front. See <a href="#access">access</a> for parking and getting in.
          </p>
          <p>
            0114 496 0123
            <br />
            hello@proof-bakery.example
          </p>
        </div>
        <div>
          <h3>Opening hours</h3>
          <HoursTable />
          <p className="hint">Kitchen closes 30 minutes before we do. Bank holidays: 9am to 3pm.</p>
        </div>
      </div>
    </section>
  );
}
