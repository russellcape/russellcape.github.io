import type { ComponentPropsWithoutRef } from 'react';
import styles from './TextLink.module.css';

interface TextLinkProps extends Omit<ComponentPropsWithoutRef<'a'>, 'className'> {
  href: string;
}

export function TextLink(props: TextLinkProps) {
  return <a className={styles.link} {...props} />;
}
