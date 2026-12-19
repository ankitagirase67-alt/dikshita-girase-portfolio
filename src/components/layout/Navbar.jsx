import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import Container from '../common/Container';
import ThemeToggle from './ThemeToggle';
import { NAV_ITEMS } from '../../utils/constants';

export default function Navbar({ theme, onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <Container className="nav-wrap">
        <a className="brand" href="#home" onClick={closeMenu} aria-label="Dikshita Girase, home">DG<span>.</span></a>
        <button className="menu-toggle" type="button" aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={menuOpen} aria-controls="primary-navigation" onClick={() => setMenuOpen((open) => !open)}>
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
        <nav id="primary-navigation" className={`nav-menu ${menuOpen ? 'nav-menu--open' : ''}`} aria-label="Main navigation">
          {NAV_ITEMS.map((item, index) => <a key={item.href} className="nav-link" href={item.href} onClick={closeMenu}><span className="mono">0{index + 1}</span>{item.label}</a>)}
          <a className="nav-availability" href="#contact"><span />Available for select work</a>
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
        </nav>
      </Container>
    </header>
  );
}
