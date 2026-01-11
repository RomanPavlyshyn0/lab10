import React from "react";

export const HighlightCard = ({ title, description, tag }) => {
  return (
    <article className="highlight-card">
      <p className="highlight-card__tag">{tag}</p>
      <h3 className="highlight-card__title">{title}</h3>
      <p className="highlight-card__description">{description}</p>
    </article>
  );
};
