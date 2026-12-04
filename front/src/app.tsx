import { createInertiaApp } from '@inertiajs/react';
import type { ComponentType, ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import Layout from './Layout';
import './styles.css';

interface PageModule {
  default: ComponentType<never> & { layout?: (content: ReactNode) => ReactNode };
}

const pages = import.meta.glob<PageModule>('./Pages/**/*.tsx', { eager: true });

function resolvePage(name: string): PageModule {
  const page = pages[`./Pages/${name}.tsx`];
  if (!page) {
    throw new Error(`Página Inertia não encontrada: ${name}`);
  }
  page.default.layout ??= (content) => <Layout>{content}</Layout>;
  return page;
}

async function provideDevelopmentPage(element: HTMLElement): Promise<void> {
  if (!import.meta.env.DEV || element.dataset.page) {
    return;
  }
  const { fixturePageFor } = await import('./dev/fixtures');
  element.dataset.page = JSON.stringify(fixturePageFor(window.location.pathname));
}

async function bootApplication(): Promise<void> {
  const element = document.getElementById('app');
  if (!element) {
    throw new Error('Elemento #app não encontrado.');
  }
  await provideDevelopmentPage(element);

  await createInertiaApp({
    title: (title) => (title ? `${title} · Marketplace GGPEN` : 'Marketplace GGPEN'),
    resolve: resolvePage,
    setup({ el, App, props }) {
      createRoot(el).render(<App {...props} />);
    },
  });
}

void bootApplication();
