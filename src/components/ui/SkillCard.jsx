import { ArrowUpRight } from 'lucide-react';

export default function SkillCard({ group, index }) {
  return (
    <article className="skill-card">
      <div className="skill-card__top"><span className="mono">0{index + 1}</span><ArrowUpRight size={17} aria-hidden="true" /></div>
      <h3>{group.title}</h3>
      <p>{group.note}</p>
      <ul>{group.skills.map((skill) => <li key={skill}>{skill}</li>)}</ul>
    </article>
  );
}
