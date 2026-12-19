import { Check } from 'lucide-react';
import Container from '../components/common/Container';
import SectionTitle from '../components/common/SectionTitle';
import Reveal from '../components/common/Reveal';
import Button from '../components/common/Button';
import { shopifyWork } from '../data/projects';

export default function ShopifyProjects() {
  return (
    <section className="section shopify" id="shopify" aria-labelledby="shopify-title">
      <Container>
        <Reveal><SectionTitle index="05" eyebrow="Commerce, considered" title="Shopify, made more personal." description="Storefronts should work hard and feel unmistakably like the brand behind them." id="shopify-title" /></Reveal>
        <Reveal className="shopify-panel">
          <div className="shopify-panel__visual"><span className="shopify-count">{shopifyWork.count}<sup>+</sup></span><span className="mono">STOREFRONTS<br />AND COUNTING</span><div className="shopify-orb" aria-hidden="true"><span>S</span></div></div>
          <div className="shopify-panel__copy"><span className="eyebrow">Shopify development</span><h3>{shopifyWork.title}</h3><p>{shopifyWork.description}</p><ul>{shopifyWork.capabilities.map((item) => <li key={item}><Check size={15} aria-hidden="true" />{item}</li>)}</ul><Button href="#contact" variant="dark">Discuss a storefront</Button></div>
        </Reveal>
      </Container>
    </section>
  );
}
