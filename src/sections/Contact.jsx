import { ArrowDownRight, ArrowUpRight, Mail } from 'lucide-react';
import Container from '../components/common/Container';
import Reveal from '../components/common/Reveal';
import SocialLinks from '../components/ui/SocialLinks';
import { personalInfo } from '../data/personalInfo';

export default function Contact() {
  return (
    <section className="section contact" id="contact" aria-labelledby="contact-title">
      <Container>
        <Reveal className="contact-panel">
          <div className="contact-panel__top"><span className="eyebrow">Have something in mind?</span><ArrowDownRight size={22} aria-hidden="true" /></div>
          <h2 id="contact-title">Let’s make<br /><span>something matter.</span></h2>
          <p>Have a project, a role, or just a good idea to talk through? My inbox is open.</p>
          <a className="contact-email" href={`mailto:${personalInfo.email}`}><Mail size={18} aria-hidden="true" />{personalInfo.email}<ArrowUpRight size={18} aria-hidden="true" /></a>
          <div className="contact-panel__bottom">{personalInfo.location && <span className="mono">BASED IN {personalInfo.location.toUpperCase()}</span>}<SocialLinks /></div>
        </Reveal>
      </Container>
    </section>
  );
}
