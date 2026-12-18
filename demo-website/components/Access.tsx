/** Physical access information, so disabled visitors can plan before they come. */
const groups = [
  {
    title: "Getting here and getting in",
    items: [
      "Two Blue Badge spaces on Foundry Lane, 20 metres from the door",
      "Step-free entrance with a wide automatic door (95cm)",
      "Level floor throughout the café, no steps or thresholds",
      "Shalesmoor tram stop is 400m away on a flat, step-free route",
    ],
  },
  {
    title: "Inside",
    items: [
      "Accessible toilet with grab rails, an emergency cord and baby changing",
      "Movable tables with space for wheelchairs, and chairs with arms",
      "Counter has a lowered section, and staff bring orders to your table",
      "Hearing loop at the counter",
    ],
  },
  {
    title: "Senses and support",
    items: [
      "Quiet hour, Tuesday to Thursday 2pm to 3pm: music off, lights lowered, no coffee grinding",
      "Large-print menus at the counter, and the full menu on this page works with screen readers",
      "Assistance dogs are always welcome, with a water bowl by the door",
      "Ask us anything ahead of your visit on 0114 496 0123",
    ],
  },
];

export default function Access() {
  return (
    <section className="access" id="access" aria-labelledby="access-title">
      <div className="wrap">
        <h2 id="access-title">Access</h2>
        <p className="access-lead">
          Everyone should be able to come in, sit down and enjoy their food. Here&apos;s what to expect, so you can plan
          your visit. If you need something that isn&apos;t listed, tell us when you book or give us a call.
        </p>
        <div className="access-grid">
          {groups.map((g) => (
            <div key={g.title}>
              <h3>{g.title}</h3>
              <ul>
                {g.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
