import { Eye, EyeOff, LoaderCircle } from 'lucide-react';
import { useState } from 'react';
import { AppLink } from '../../components/AppLink';
import { Button } from '../../components/Button';
import { Logo } from '../../components/Logo';
import { OrbitHero } from '../../components/OrbitHero';
import type { LoginProps } from '../../types';

export default function Login({ action, tagline, registerHref, recoverHref, errors, processing = false, onSubmit }: LoginProps) {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="grid gap-8 lg:grid-cols-2 lg:items-stretch">
      <section aria-label="Apresentação" className="glass relative hidden min-h-[560px] overflow-hidden rounded-[2rem] p-10 lg:flex lg:flex-col lg:gap-12">
        <Logo className="w-fit" />
        <div className="relative z-10 flex flex-col gap-6">
          <p className="font-display text-4xl leading-tight font-semibold text-text">{tagline}</p>
          <p className="max-w-md text-muted">Entre para gerir as suas compras, aceder aos produtos ativos e acompanhar cada pedido.</p>
        </div>
        <OrbitHero className="absolute -right-24 -bottom-24 w-[420px] opacity-70" />
      </section>

      <section aria-labelledby="login-title" className="glass-strong flex flex-col gap-8 rounded-[2rem] p-6 sm:p-10">
        <div className="flex flex-col gap-2">
          <p className="eyebrow">Acesso à conta</p>
          <h1 id="login-title" className="font-display text-3xl font-semibold text-text">
            Entrar no marketplace
          </h1>
        </div>

        <form method="post" action={action} onSubmit={onSubmit} noValidate className="flex flex-col gap-5">
          <div className="relative">
            <input
              id="login-email"
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder=" "
              aria-invalid={errors?.email ? true : undefined}
              aria-describedby={errors?.email ? 'login-email-error' : undefined}
              className="input-base peer h-14 pt-4"
            />
            <label
              htmlFor="login-email"
              className="pointer-events-none absolute top-4 left-4 origin-left text-muted transition-all peer-focus:-translate-y-2.5 peer-focus:scale-90 peer-[:not(:placeholder-shown)]:-translate-y-2.5 peer-[:not(:placeholder-shown)]:scale-90"
            >
              Email
            </label>
            {errors?.email && (
              <p id="login-email-error" className="mt-2 text-sm ink-danger">
                {errors.email}
              </p>
            )}
          </div>

          <div className="relative">
            <input
              id="login-password"
              name="password"
              type={showPassword ? 'text' : 'password'}
              required
              autoComplete="current-password"
              placeholder=" "
              aria-invalid={errors?.password ? true : undefined}
              aria-describedby={errors?.password ? 'login-password-error' : undefined}
              className="input-base peer h-14 pt-4 pr-14"
            />
            <label
              htmlFor="login-password"
              className="pointer-events-none absolute top-4 left-4 origin-left text-muted transition-all peer-focus:-translate-y-2.5 peer-focus:scale-90 peer-[:not(:placeholder-shown)]:-translate-y-2.5 peer-[:not(:placeholder-shown)]:scale-90"
            >
              Palavra-passe
            </label>
            <button
              type="button"
              onClick={() => setShowPassword((value) => !value)}
              aria-pressed={showPassword}
              aria-label={showPassword ? 'Ocultar palavra-passe' : 'Mostrar palavra-passe'}
              className="icon-button absolute top-1/2 right-2 -translate-y-1/2"
            >
              {showPassword ? <EyeOff aria-hidden="true" className="size-5" /> : <Eye aria-hidden="true" className="size-5" />}
            </button>
            {errors?.password && (
              <p id="login-password-error" className="mt-2 text-sm ink-danger">
                {errors.password}
              </p>
            )}
          </div>

          <div className="flex items-center justify-between gap-4 text-sm">
            <AppLink href={recoverHref} className="font-medium text-cyan-ink hover:underline">
              Esqueceu a palavra-passe?
            </AppLink>
          </div>

          <Button type="submit" size="lg" className="w-full" disabled={processing} aria-busy={processing}>
            {processing && <LoaderCircle aria-hidden="true" className="size-5 animate-spin-slow" />}
            {processing ? 'A entrar…' : 'Entrar'}
          </Button>
        </form>

        <p className="text-sm text-muted">
          Ainda não tem conta?{' '}
          <AppLink href={registerHref} className="font-semibold text-cyan-ink hover:underline">
            Criar conta
          </AppLink>
        </p>
      </section>
    </div>
  );
}
