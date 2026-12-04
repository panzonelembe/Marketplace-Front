import type { ReactNode } from 'react';
import type { AccountSummary } from '../types';
import { AppLink } from './AppLink';
import { Footer } from './Footer';
import { Navbar } from './Navbar';

interface LayoutProps {
  currentPath: string;
  account: AccountSummary | null;
  children: ReactNode;
}

export function Layout({ currentPath, account, children }: LayoutProps) {
  return (
    <div className="relative isolate min-h-svh text-text">
      <AppLink href="#conteudo" className="skip-link">
        Saltar para o conteúdo
      </AppLink>
      <Navbar currentPath={currentPath} account={account} />
      <main id="conteudo" className="mx-auto w-full max-w-6xl px-5 pt-32 pb-28 sm:px-6">
        {children}
      </main>
      <Footer />
    </div>
  );
}
