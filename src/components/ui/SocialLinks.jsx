import { ArrowUpRight, Github, Linkedin, Mail } from 'lucide-react';
import { personalInfo } from '../../data/personalInfo';

const links = [
  { label: 'Email', href: `mailto:${personalInfo.email}`, Icon: Mail },
  { label: 'LinkedIn', href: personalInfo.linkedin, Icon: Linkedin, external: true },
  { label: 'GitHub', href: personalInfo.github, Icon: Github, external: true },
].filter((link) => link.href && link.href !== 'mailto:');

export default function SocialLinks({ compact = false }) {
  return (
    <div className={`social-links ${compact ? 'social-links--compact' : ''}`} aria-label="Social links">
      {links.map(({ label, href, Icon, external }) => (
        <a key={label} href={href} aria-label={label} {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}>
          {compact ? <Icon size={17} aria-hidden="true" /> : <>{label}<ArrowUpRight size={14} aria-hidden="true" /></>}
        </a>
      ))}
    </div>
  );
}
