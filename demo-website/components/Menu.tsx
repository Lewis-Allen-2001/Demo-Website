"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { type DietTag, formatPrice, menu } from "@/lib/menu";

const tagNames: Record<DietTag, string> = { V: "vegetarian", VG: "vegan", GF: "gluten-free" };

export default function Menu() {
  const [active, setActive] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const section = menu[active];

  // Left/right arrow keys move between tabs, as screen-reader users expect.
  function onKeyDown(e: KeyboardEvent) {
    const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    const next = (active + step + menu.length) % menu.length;
    setActive(next);
    tabRefs.current[next]?.focus();
  }

  return (
    <section className="menu" id="menu">
      <div className="wrap">
        <div className="menu-head">
          <h2>Menu</h2>
          <p>V vegetarian · VG vegan · GF gluten-free. Oat and soya milk at no extra charge. Ask us about allergens.</p>
        </div>

        <div className="tabs" role="tablist" aria-label="Menu sections" onKeyDown={onKeyDown}>
          {menu.map((m, i) => (
            <button
              key={m.name}
              ref={(el) => {
                tabRefs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`tab-${i}`}
              aria-controls="menu-panel"
              aria-selected={i === active}
              tabIndex={i === active ? 0 : -1}
              onClick={() => setActive(i)}
            >
              {m.name}
            </button>
          ))}
        </div>

        <div className="menu-panel" id="menu-panel" role="tabpanel" tabIndex={0} aria-labelledby={`tab-${active}`}>
          <ul className="menu-list">
            {section.items.map((dish) => (
              <li key={dish.name}>
                <div className="dish">
                  <span>
                    {dish.name}
                    {dish.tags.map((t) => (
                      <span key={t}>
                        <span className="tag" aria-hidden="true" title={tagNames[t]}>
                          {t}
                        </span>
                        <span className="sr-only">, {tagNames[t]}</span>
                      </span>
                    ))}
                  </span>
                  <span className="price">{formatPrice(dish.price)}</span>
                </div>
                {dish.description && <p className="desc">{dish.description}</p>}
              </li>
            ))}
          </ul>
          <p className="menu-note">
            {section.name} served {section.servedWhen}.
          </p>
        </div>
      </div>
    </section>
  );
}
