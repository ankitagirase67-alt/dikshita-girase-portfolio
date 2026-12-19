import { ArrowUpRight } from 'lucide-react';
import Container from '../components/common/Container';
import SectionTitle from '../components/common/SectionTitle';
import Reveal from '../components/common/Reveal';
import { experience } from '../data/experience';

export default function Experience() {
  return (
    <section className="section experience" id="experience" aria-labelledby="experience-title">
      <Container>
        <Reveal><SectionTitle index="02" eyebrow="The path so far" title="Experience, in practice." description="A growing body of work across modern frontend and commerce experiences." id="experience-title" /></Reveal>
        <div className="timeline">{experience.map((item, index) => <Reveal key={item.role} delay={index * 100} className="timeline-item">
          <div className="timeline-marker"><span /></div>
          <div className="timeline-period mono">{item.period}</div>
          <article className="timeline-card">
            <div className="timeline-card__heading"><div><span className="eyebrow">{item.location}</span><h3>{item.role}</h3><p className="timeline-company">{item.organization}</p></div><ArrowUpRight size={20} aria-hidden="true" /></div>
            <p className="timeline-summary">{item.summary}</p>
            <ul>{item.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}</ul>
          </article>
        </Reveal>)}</div>
      </Container>
    </section>
  );
}
