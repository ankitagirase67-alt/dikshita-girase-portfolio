import { useScrollAnimation } from '../../hooks/useScrollAnimation';

export default function Reveal({ children, className = '', as: Element = 'div', delay = 0, ...props }) {
  const { ref, isVisible } = useScrollAnimation();
  return <Element ref={ref} className={`reveal ${isVisible ? 'is-visible' : ''} ${className}`.trim()} style={{ transitionDelay: `${delay}ms` }} {...props}>{children}</Element>;
}
