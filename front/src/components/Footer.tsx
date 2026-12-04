import { AppLink } from './AppLink';
import { Logo } from './Logo';

const FOOTER_GROUPS = [
  {
    title: 'Marketplace',
    links: [
      { href: '/', label: 'Catálogo' },
      { href: '/compras', label: 'As minhas compras' },
    ],
  },
  {
    title: 'Conta',
    links: [
      { href: '/entrar', label: 'Entrar' },
      { href: '/registar', label: 'Criar conta' },
    ],
  },
  {
    title: 'Programa',
    links: [{ href: '/gestao', label: 'Gestão GGPEN' }],
  },
];

export function Footer() {
  return (
    <footer className="mt-24 border-t border-border">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div className="flex flex-col gap-4">
          <Logo />
          <p className="max-w-sm text-sm leading-relaxed text-muted">
            Parte do Programa Espacial Nacional de Angola. Observação da Terra, sensores e conectividade por satélite ao serviço das províncias.
          </p>
        </div>
        {FOOTER_GROUPS.map((group) => (
          <nav key={group.title} aria-label={group.title} className="flex flex-col gap-3">
            <p className="text-sm font-semibold text-text">{group.title}</p>
            {group.links.map((link) => (
              <AppLink key={link.href} href={link.href} className="text-sm text-muted hover:text-text">
                {link.label}
              </AppLink>
            ))}
          </nav>
        ))}
      </div>
      <div className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-6 py-6 text-sm text-muted sm:flex-row sm:justify-between">
          <p>© 2026 GGPEN. Todos os direitos reservados.</p>
          <p>Gabinete de Gestão do Programa Espacial Nacional</p>
        </div>
      </div>
    </footer>
  );
}
