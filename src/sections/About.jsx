import Container from '../components/common/Container';
import SectionTitle from '../components/common/SectionTitle';
import Reveal from '../components/common/Reveal';
import { personalInfo } from '../data/personalInfo';
import profileImage from '../assets/images/DIKSHITA GIRASE.png';

const highlights = [
  { value: '2+', label: 'years building for the web' },
  { value: '30+', label: 'Shopify stores supported' },
  { value: '05', label: 'featured projects' },
];

export default function About() {
  const handlePortraitMove = (event) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const frame = event.currentTarget;
    const bounds = frame.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;

    frame.style.setProperty('--portrait-rotate-y', `${x * 10}deg`);
    frame.style.setProperty('--portrait-rotate-x', `${y * -10}deg`);
  };

  const resetPortrait = (event) => {
    event.currentTarget.style.setProperty('--portrait-rotate-y', '0deg');
    event.currentTarget.style.setProperty('--portrait-rotate-x', '0deg');
  };

  return (
    <section className="section about" id="about" aria-labelledby="about-title">
      <Container>
        <Reveal><SectionTitle index="01" eyebrow="A little about me" title="Good work starts with good questions." description="Thoughtful details. Clear intent. Experiences made for real people." id="about-title" /></Reveal>
        <div className="about__grid">
          <Reveal className="about__portrait-wrap" delay={50}>
            <div
              className="about__portrait"
              onMouseMove={handlePortraitMove}
              onMouseLeave={resetPortrait}
            >
              <div className="about__portrait-ring" aria-hidden="true" />
              <img src={profileImage} alt="Dikshita Girase" />
              <span className="about__portrait-glow" aria-hidden="true" />
            </div>
          </Reveal>
          <Reveal className="about__content" delay={100}>
            <div className="about__statement"><span className="about__quote-mark">“</span><p>{personalInfo.bio}</p></div>
            <div className="about__side">
              <p className="about__note">I enjoy moving between visual polish and the practical engineering that makes an interface feel effortless — from reusable components to the small interaction that makes someone smile.</p>
              <div className="about-stats">{highlights.map((item) => <div className="about-stat" key={item.label}><strong>{item.value}</strong><span>{item.label}</span></div>)}</div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
