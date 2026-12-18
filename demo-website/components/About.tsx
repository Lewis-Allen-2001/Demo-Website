const facts = [
  { figure: "5am", text: "Baking starts every morning, on site" },
  { figure: "48 hrs", text: "Our sourdough proves slowly for two days" },
  { figure: "40 seats", text: "Plus six outside when the sun's out. Dogs welcome" },
];

export default function About() {
  return (
    <section className="about" id="about">
      <div className="wrap about-grid">
        <div>
          <h2>A bakery in an old print works</h2>
          <p>
            The building on Foundry Lane printed posters and parish newsletters for ninety years. When we moved in, we
            kept the long press tables and put the ovens where the presses stood. The name stuck too: dough proves,
            printers pull proofs.
          </p>
          <p>
            Our bakers start at five. By the time the doors open there are loaves cooling on the racks, laminated
            pastries out of the oven and a pot of soup on. What doesn&apos;t sell goes to the food bank on Kiln Street at
            closing.
          </p>
        </div>
        <ul className="facts">
          {facts.map((f) => (
            <li key={f.figure}>
              <strong>{f.figure}</strong>
              <span>{f.text}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
