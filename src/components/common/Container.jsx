export default function Container({ children, className = '', as: Element = 'div', ...props }) {
  return <Element className={`container ${className}`.trim()} {...props}>{children}</Element>;
}
