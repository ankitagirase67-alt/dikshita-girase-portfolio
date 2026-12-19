import { ArrowDownRight, ArrowUpRight } from 'lucide-react';

export default function Button({ children, href, variant = 'primary', icon = 'up', className = '', ...props }) {
  const Icon = icon === 'down' ? ArrowDownRight : ArrowUpRight;
  const classes = `button button--${variant} ${className}`.trim();
  const content = <>{children}<Icon size={16} aria-hidden="true" /></>;
  if (href) return <a className={classes} href={href} {...props}>{content}</a>;
  return <button className={classes} {...props}>{content}</button>;
}
