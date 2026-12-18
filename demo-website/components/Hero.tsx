import OpenNow from "./OpenNow";
import Poster from "./Poster";

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <h1>Bread from 7:30. Coffee all day. A table when you want one.</h1>
          <p className="lead">
            Proof is a bakery and café in the old print works on Foundry Lane. Everything is baked downstairs before we
            open, and you can book a table online for breakfast or lunch.
          </p>
          <div className="actions">
            <a className="btn" href="#book">
              Book a table
            </a>
            <a className="btn ghost" href="#menu">
              See the menu
            </a>
          </div>
          <OpenNow />
          <p className="demo-note">Demo site for a fictional café. Bookings made here are not real.</p>
        </div>
        <Poster />
      </div>
    </section>
  );
}
