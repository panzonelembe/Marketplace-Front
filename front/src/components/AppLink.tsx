import type { AnchorHTMLAttributes, ReactNode } from 'react';

interface AppLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  children: ReactNode;
}

export function AppLink({ href, children, ...anchorProps }: AppLinkProps) {
  return (
    <a href={href} {...anchorProps}>
      {children}
    </a>
  );
}
