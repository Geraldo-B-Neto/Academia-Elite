import { Link } from 'react-router-dom';

/**
 * Link que escolhe o elemento certo pelo destino:
 * - "http(s)://"  → <a> externo em nova aba
 * - "/rota"       → <Link> do React Router (navegação sem recarregar)
 * - "#ancora"     → <a> comum
 */
export default function SmartLink({ href, children, ...rest }) {
  if (/^https?:\/\//.test(href)) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" {...rest}>
        {children}
      </a>
    );
  }
  if (href?.startsWith('/')) {
    return (
      <Link to={href} {...rest}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} {...rest}>
      {children}
    </a>
  );
}
