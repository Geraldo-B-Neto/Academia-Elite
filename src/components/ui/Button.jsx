import styles from './Button.module.css';

export default function Button({ href, variant = 'solid', className, children, ...rest }) {
  const isExternal = /^https?:\/\//.test(href);
  const classes = [styles.button, styles[variant], className].filter(Boolean).join(' ');

  return (
    <a
      href={href}
      className={classes}
      {...(isExternal && { target: '_blank', rel: 'noopener noreferrer' })}
      {...rest}
    >
      {children}
    </a>
  );
}
