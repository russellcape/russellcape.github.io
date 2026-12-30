import type { ComponentPropsWithoutRef } from 'react';
import styles from './ButtonLink.module.css';

interface ButtonLinkProps extends Omit<ComponentPropsWithoutRef<'a'>, 'className'> {
  href: string;
  variant?: 'primary' | 'secondary' | 'outline';
}

/** A link that looks like a button. */
export function ButtonLink({ variant = 'primary', ...props }: ButtonLinkProps) {
  return <a className={`${styles.button} ${styles[variant]}`} {...props} />;
}
