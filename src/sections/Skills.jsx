import Container from '../components/common/Container';
import SectionTitle from '../components/common/SectionTitle';
import Reveal from '../components/common/Reveal';
import SkillCard from '../components/ui/SkillCard';
import { skillGroups } from '../data/skills';

export default function Skills() {
  return (
    <section className="section skills" id="skills" aria-labelledby="skills-title">
      <Container>
        <Reveal><SectionTitle index="03" eyebrow="Tools of the trade" title="A toolkit for thoughtful interfaces." description="The right tool for the problem — and a steady focus on the person using it." id="skills-title" /></Reveal>
        <div className="skills-grid">{skillGroups.map((group, index) => <Reveal key={group.title} delay={index * 70}><SkillCard group={group} index={index} /></Reveal>)}</div>
      </Container>
    </section>
  );
}
