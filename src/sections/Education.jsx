import { ArrowUpRight } from 'lucide-react';
import Container from '../components/common/Container';
import SectionTitle from '../components/common/SectionTitle';
import Reveal from '../components/common/Reveal';
import { certifications, education } from '../data/education';

export default function Education() {
  return (
    <section className="section education" id="education" aria-labelledby="education-title">
      <Container>
        <Reveal><SectionTitle index="06" eyebrow="Learning, always" title="Grounded in learning. Open to more." description="A foundation that keeps growing through practice, curiosity, and continued learning." id="education-title" /></Reveal>
        <div className="education-grid">{education.map((item) => <Reveal className="education-card" key={item.qualification}><span className="education-card__year mono">{item.year}</span><div><h3>{item.qualification}</h3><p>{item.institution}</p><span>{item.detail}</span></div><ArrowUpRight size={18} aria-hidden="true" /></Reveal>)}</div>
        {certifications.length > 0 && <div className="certifications"><h3>Certifications</h3>{certifications.map((item) => <p key={item.name}>{item.name} · {item.year}</p>)}</div>}
      </Container>
    </section>
  );
}
