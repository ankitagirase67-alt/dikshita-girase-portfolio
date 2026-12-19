import { ArrowUpRight } from 'lucide-react';
import Container from '../common/Container';
import SocialLinks from '../ui/SocialLinks';
import { personalInfo } from '../../data/personalInfo';

export default function Footer() {
  return (
    <footer className="footer">
      <Container className="footer__inner">
        <a className="brand footer__brand" href="#home" aria-label="Back to top">DG<span>.</span></a>
        <p>Designed with intention. Built with care.</p>
        <SocialLinks compact />
        <a className="footer__top" href="#home">Back to top <ArrowUpRight size={15} aria-hidden="true" /></a>
        <small>© {new Date().getFullYear()} {personalInfo.name}</small>
      </Container>
    </footer>
  );
}
