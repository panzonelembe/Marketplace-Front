import { AnimatePresence, motion } from 'motion/react';
import { ChevronDown, Menu } from 'lucide-react';
import { useEffect, useId, useRef, useState } from 'react';
import { cx } from '../lib/classNames';
import type { AccountSummary } from '../types';
import { AppLink } from './AppLink';
import { Logo } from './Logo';
import { Modal } from './Modal';
import { ThemeToggle } from './ThemeToggle';

const NAV_ITEMS = [
  { href: '/', label: 'Catálogo' },
  { href: '/compras', label: 'As minhas compras' },
  { href: '/gestao', label: 'Gestão GGPEN' },
];

function isActive(href: string, currentPath: string): boolean {
  return href === '/' ? currentPath === '/' : currentPath.startsWith(href);
}

interface NavbarProps {
  currentPath: string;
  account: AccountSummary | null;
}

export function Navbar({ currentPath, account }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 24);
    }
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header className="fixed inset-x-0 top-3 z-40 px-3 sm:px-6">
        <nav
          aria-label="Principal"
          className={cx(
            'mx-auto flex max-w-6xl items-center justify-between gap-4 rounded-full px-3 transition-all duration-300 sm:px-4',
            scrolled ? 'glass-strong py-1.5' : 'glass py-2.5',
          )}
        >
          <AppLink href="/" aria-label="GGPEN Marketplace, página inicial" className="shrink-0 rounded-xl">
            <Logo />
          </AppLink>

          <ul className="hidden items-center gap-1 md:flex">
            <NavLinks currentPath={currentPath} animatedPill />
          </ul>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            {account ? (
              <AccountMenu account={account} />
            ) : (
              <AppLink href="/entrar" className="hidden h-11 items-center rounded-full px-4 text-sm font-semibold text-text hover:bg-border sm:inline-flex">
                Entrar
              </AppLink>
            )}
            <button type="button" onClick={() => setMenuOpen(true)} aria-label="Abrir menu" className="icon-button md:hidden">
              <Menu aria-hidden="true" className="size-5" />
            </button>
          </div>
        </nav>
      </header>

      <Modal open={menuOpen} title="Menu" variant="drawer" onClose={() => setMenuOpen(false)}>
        <ul className="grid gap-2">
          <NavLinks currentPath={currentPath} />
        </ul>
        <div className="mt-6 grid gap-3">
          <AppLink href="/entrar" className="glass flex h-12 items-center justify-center rounded-full font-semibold text-text">
            Entrar
          </AppLink>
          <AppLink href="/registar" className="flex h-12 items-center justify-center rounded-full bg-cyan-500 font-semibold text-navy-950">
            Criar conta
          </AppLink>
        </div>
      </Modal>
    </>
  );
}

function NavLinks({ currentPath, animatedPill = false }: { currentPath: string; animatedPill?: boolean }) {
  return (
    <>
      {NAV_ITEMS.map((item) => {
        const active = isActive(item.href, currentPath);
        return (
          <li key={item.href}>
            <AppLink
              href={item.href}
              aria-current={active ? 'page' : undefined}
              className={cx(
                'relative flex h-11 items-center rounded-full px-4 text-sm font-medium transition-colors',
                active ? 'text-text' : 'text-muted hover:text-text',
              )}
            >
              {active &&
                (animatedPill ? (
                  <motion.span
                    layoutId="nav-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-full bg-cyan-500/15"
                  />
                ) : (
                  <span className="absolute inset-0 -z-10 rounded-full bg-cyan-500/15" />
                ))}
              {item.label}
            </AppLink>
          </li>
        );
      })}
    </>
  );
}

function AccountMenu({ account }: { account: AccountSummary }) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const menuId = useId();

  useEffect(() => {
    if (!open) return;

    function handlePointerDown(event: PointerEvent) {
      if (!containerRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    }
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') setOpen(false);
    }

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  const initials = account.holderName
    .split(' ')
    .map((part) => part[0])
    .slice(0, 2)
    .join('');

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => setOpen((value) => !value)}
        className="glass flex h-11 items-center gap-2 rounded-full pr-3 pl-1.5"
      >
        <span className="grid size-8 place-items-center rounded-full bg-cyan-500 text-xs font-bold text-navy-950">{initials}</span>
        <span className="hidden text-sm font-medium text-text md:inline">{account.holderName.split(' ')[0]}</span>
        <ChevronDown aria-hidden="true" className="size-4 text-muted" />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            id={menuId}
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            className="glass-strong absolute top-full right-0 z-50 mt-3 w-64 rounded-2xl p-3"
          >
            <div className="px-3 py-2">
              <p className="font-medium text-text">{account.holderName}</p>
              <p className="text-sm text-muted">
                {account.municipality}, {account.provinceName}
              </p>
            </div>
            <ul className="mt-1 grid gap-1 border-t border-border pt-2">
              <li>
                <AppLink href="/compras" className="block rounded-xl px-3 py-2 text-sm text-text hover:bg-border">
                  As minhas compras
                </AppLink>
              </li>
              <li>
                <AppLink href="/entrar" className="block rounded-xl px-3 py-2 text-sm text-text hover:bg-border">
                  Terminar sessão
                </AppLink>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
