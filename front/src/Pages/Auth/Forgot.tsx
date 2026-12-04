import { Head, Link, useForm } from '@inertiajs/react';
import type { FormEvent } from 'react';
import { Field } from '../../components/Field';

interface ForgotForm {
  email: string;
}

export default function Forgot() {
  const form = useForm<ForgotForm>({ email: '' });

  function submitRecovery(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    form.post('/recuperar');
  }

  return (
    <>
      <Head title="Recuperar palavra-passe" />

      <section className="container">
        <div className="auth-card">
          <h1 className="page-title">Recuperar palavra-passe</h1>
          <p className="muted">Indique o email da sua conta para continuar o processo de recuperação.</p>
          <form className="form-stack" onSubmit={submitRecovery} noValidate>
            <Field id="recuperar-email" label="Email" error={form.errors.email}>
              {(describedBy) => (
                <input
                  id="recuperar-email"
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

            <div>
              <button type="submit" className="button button--primary" disabled={form.processing}>
                Enviar instruções
              </button>
            </div>
          </form>

          <div className="auth-card__footer">
            <Link href="/entrar">Voltar a entrar</Link>
          </div>
        </div>
      </section>
    </>
  );
}
