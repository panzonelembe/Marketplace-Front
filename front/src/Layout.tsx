import { Link, router, usePage } from '@inertiajs/react';
import type { ReactNode } from 'react';
import { Brand, BrandMark } from './components/Brand';
import type { SharedProps } from './types';

interface LayoutProps {
  children: ReactNode;
}

function NavLink({ href, children }: { href: string; children: ReactNode }) {
  const { url } = usePage();
  const isCurrent = href === '/' ? url === '/' : url.startsWith(href);

  return (
    <Link href={href} aria-current={isCurrent ? 'page' : undefined}>
      {children}
    </Link>
  );
}

export default function Layout({ children }: LayoutProps) {
  const { auth, flash } = usePage<SharedProps>().props;
  const isStaff = auth?.role === 'staff';

  return (
    <div className="app-shell">
      <a className="skip-link" href="#conteudo">
        Saltar para o conteúdo
      </a>

      <header className="site-header">
        <div className="container site-header__inner">
          <Link href="/" className="brand-link" aria-label="GGPEN Marketplace, página inicial">
            <Brand />
          </Link>

          <nav aria-label="Principal" className="site-nav">
            <ul className="site-nav__list">
              <li>
                <NavLink href="/">Catálogo</NavLink>
              </li>
              {auth && (
                <li>
                  <NavLink href="/compras">Compras</NavLink>
                </li>
              )}
              {auth && (
                <li>
                  <NavLink href="/conta">Conta</NavLink>
                </li>
              )}
              {isStaff && (
                <li>
                  <NavLink href="/gestao">Gestão GGPEN</NavLink>
                </li>
              )}
            </ul>
          </nav>

          <div className="site-header__actions">
            {auth ? (
              <button type="button" className="button button--ghost" onClick={() => router.post('/sair')}>
                Sair
              </button>
            ) : (
              <>
                <Link href="/entrar" className="button button--ghost">
                  Entrar
                </Link>
                <Link href="/registar" className="button button--primary">
                  Registar
                </Link>
              </>
            )}
          </div>
        </div>
      </header>

      <main id="conteudo" className="site-main">
        <div className="container">
          <div className="flash-region" aria-live="polite">
            {flash.message && <p className="flash flash--success">{flash.message}</p>}
            {flash.error && (
              <p className="flash flash--error" role="alert">
                {flash.error}
              </p>
            )}
          </div>
        </div>
        {children}
      </main>

      <footer className="site-footer">
        <div className="container site-footer__inner">
          <BrandMark className="site-footer__mark" />
          <div className="site-footer__text">
            <p className="site-footer__title">Gabinete de Gestão do Programa Espacial Nacional</p>
            <p className="site-footer__gov">Governo de Angola · MINTTICS</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
