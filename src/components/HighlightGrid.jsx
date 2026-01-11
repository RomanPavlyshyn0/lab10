import React, { useState } from "react";
import { HighlightCard } from "./HighlightCard";

const HIGHLIGHTS = [
  {
    id: 1,
    tag: "Chargers",
    title: "Never run out of battery again.",
    description:
      "High-capacity power banks and compact wall chargers with fast-charge support for your phone and laptop."
  },
  {
    id: 2,
    tag: "Audio",
    title: "Crisp sound in a tiny form factor.",
    description:
      "Wireless earbuds, on-ear headphones and desk speakers for study, work or late-night gaming."
  },
  {
    id: 3,
    tag: "Desk setup",
    title: "Make your workstation feel premium.",
    description:
      "USB hubs, monitor stands and laptop docks that keep your desk clean and productivity high."
  }
];

export const HighlightGrid = () => {
  const [showAll, setShowAll] = useState(false);
  const visibleItems = showAll ? HIGHLIGHTS : HIGHLIGHTS.slice(0, 2);

  return (
    <section className="section" id="about">
      <div className="section__inner container">
        <header className="section__header">
          <h2 className="section__title">Why shop with GadgetHub?</h2>
          <p className="section__subtitle">
            We test every accessory with real-world setups before adding it to our catalog.
          </p>
        </header>
        <div className="highlight-grid">
          {visibleItems.map((item) => (
            <HighlightCard
              key={item.id}
              tag={item.tag}
              title={item.title}
              description={item.description}
            />
          ))}
        </div>
        <button
          type="button"
          className="btn btn--ghost section__more-btn"
          onClick={() => setShowAll((prev) => !prev)}
        >
          {showAll ? "Show less" : "View more"}
        </button>
      </div>
    </section>
  );
};
