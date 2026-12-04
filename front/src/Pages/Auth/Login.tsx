import { Head, Link, useForm } from '@inertiajs/react';
import type { FormEvent } from 'react';
import { Field } from '../../components/Field';

interface LoginForm {
  email: string;
  password: string;
  remember: boolean;
}

export default function Login() {
  const form = useForm<LoginForm>({ email: '', password: '', remember: false });

  function submitLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    form.post('/entrar', { onFinish: () => form.reset('password') });
  }

  return (
    <>
      <Head title="Entrar" />

      <section className="container">
        <div className="auth-card">
          <h1 className="page-title">Entrar</h1>
          <form className="form-stack" onSubmit={submitLogin} noValidate>
            <Field id="entrar-email" label="Email" error={form.errors.email}>
              {(describedBy) => (
                <input
                  id="entrar-email"
                  type="email"
                  name="email"
                  autoComplete="email"
                  className="input"
                  value={form.data.email}
                  onChange={(event) => form.setData('email', event.target.value)}
                  aria-describedby={describedBy}
                  aria-invalid={Boolean(form.errors.email)}
                  required
                />
              )}
            </Field>

            <Field id="entrar-palavra-passe" label="Palavra-passe" error={form.errors.password}>
              {(describedBy) => (
                <input
                  id="entrar-palavra-passe"
                  type="password"
                  name="password"
                  autoComplete="current-password"
                  className="input"
                  value={form.data.password}
                  onChange={(event) => form.setData('password', event.target.value)}
                  aria-describedby={describedBy}
                  aria-invalid={Boolean(form.errors.password)}
                  required
                />
              )}
            </Field>

            <label className="checkbox">
              <input
                type="checkbox"
                name="remember"
                checked={form.data.remember}
                onChange={(event) => form.setData('remember', event.target.checked)}
              />
              Manter sessão iniciada
            </label>

            <div>
              <button type="submit" className="button button--primary" disabled={form.processing}>
                Entrar
              </button>
            </div>
          </form>

          <div className="auth-card__footer">
            <Link href="/recuperar">Esqueci a palavra-passe</Link>
            <Link href="/registar">Criar conta</Link>
          </div>
        </div>
      </section>
    </>
  );
}
