import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowDownRight, ArrowUpRight, Sparkles } from 'lucide-react';
import Container from '../components/common/Container';
import Button from '../components/common/Button';
import { personalInfo } from '../data/personalInfo';

export default function Hero() {
  const reduceMotion = useReducedMotion();
  return (
    <section className="hero" id="home" aria-labelledby="hero-title">
      <Container className="hero__grid">
        <div className="hero__copy">
          <span className="eyebrow"><span className="hero__status" />{personalInfo.availability}</span>
          <p className="hero__overline">Independent mind. Collaborative spirit.</p>
          <h1 id="hero-title">Building the web,<br /><span>with intention.</span></h1>
          <p className="hero__intro">I’m {personalInfo.firstName}, a frontend developer creating accessible, considered experiences with <strong>React, Angular, and Shopify.</strong></p>
          <div className="hero__actions">
            <Button href="#work">Explore my work</Button>
            <a className="text-link" href="#contact">Let’s talk <ArrowUpRight size={16} aria-hidden="true" /></a>
          </div>
          <a className="hero__scroll" href="#about"><span>Scroll to discover</span><ArrowDown size={15} aria-hidden="true" /></a>
        </div>
        <div className="hero-visual" aria-label="Abstract illustration representing thoughtful frontend craft" role="img">
          <motion.div className="hero-orbit hero-orbit--one" animate={reduceMotion ? {} : { rotate: 360 }} transition={{ duration: 44, repeat: Infinity, ease: 'linear' }} />
          <motion.div className="hero-orbit hero-orbit--two" animate={reduceMotion ? {} : { rotate: -360 }} transition={{ duration: 58, repeat: Infinity, ease: 'linear' }} />
          <motion.div className="hero-disc float" animate={reduceMotion ? {} : { y: [0, -8, 0] }} transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}>
            <div className="hero-disc__core"><span>DG</span><Sparkles size={24} aria-hidden="true" /></div>
          </motion.div>
          <span className="hero-sticker hero-sticker--top">Curiosity<br />in motion <ArrowDownRight size={16} /></span>
          <span className="hero-sticker hero-sticker--bottom mono">REACT · ANGULAR · SHOPIFY</span>
          <span className="hero-coordinate mono">19°04′N / 72°52′E</span>
        </div>
      </Container>
      <div className="hero-ribbon" aria-hidden="true"><div>{Array.from({ length: 2 }, (_, index) => <span key={index}>FRONTEND DEVELOPER <i>✳</i> DESIGN-MINDED ENGINEER <i>✳</i> OPEN TO WHAT’S NEXT <i>✳</i></span>)}</div></div>
    </section>
  );
}
