export default function SectionTitle({ index, eyebrow, title, description, id }) {
  return (
    <div className="section-heading">
      <div>
        <span className="eyebrow">{index ? `${index} / ` : ''}{eyebrow}</span>
        <h2 id={id}>{title}</h2>
      </div>
      {description && <p>{description}</p>}
    </div>
  );
}
