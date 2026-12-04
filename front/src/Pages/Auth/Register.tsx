import { Head, Link, useForm } from '@inertiajs/react';
import type { FormEvent } from 'react';
import { Field } from '../../components/Field';
import type { AccountType, RegisterForm, RegisterPageProps } from '../../types';

const ACCOUNT_TYPE_OPTIONS: { value: AccountType; label: string }[] = [
  { value: 'person', label: 'Pessoa' },
  { value: 'company', label: 'Empresa' },
  { value: 'organization', label: 'Organização' },
];

export default function Register({ provinces }: RegisterPageProps) {
  const form = useForm<RegisterForm>({
    account_type: 'person',
    account_name: '',
    name: '',
    email: '',
    province_id: '',
    password: '',
    password_confirmation: '',
  });

  function submitRegistration(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    form.post('/registar', {
      onFinish: () => form.reset('password', 'password_confirmation'),
    });
  }

  return (
    <>
      <Head title="Registar" />

      <section className="container">
        <div className="auth-card">
          <h1 className="page-title">Criar conta</h1>
          <form className="form-stack" onSubmit={submitRegistration} noValidate>
            <Field id="registo-tipo" label="Tipo de conta" error={form.errors.account_type}>
              {(describedBy) => (
                <select
                  id="registo-tipo"
                  className="input"
                  value={form.data.account_type}
                  onChange={(event) => form.setData('account_type', event.target.value as AccountType)}
                  aria-describedby={describedBy}
                  aria-invalid={Boolean(form.errors.account_type)}
                >
                  {ACCOUNT_TYPE_OPTIONS.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              )}
            </Field>

            <Field id="registo-nome-conta" label="Nome da conta" error={form.errors.account_name}>
              {(describedBy) => (
                <input
                  id="registo-nome-conta"
                  type="text"
                  className="input"
                  value={form.data.account_name}
                  onChange={(event) => form.setData('account_name', event.target.value)}
                  aria-describedby={describedBy}
                  aria-invalid={Boolean(form.errors.account_name)}
                  required
                />
              )}
            </Field>

            <Field id="registo-nome" label="O seu nome" error={form.errors.name}>
              {(describedBy) => (
                <input
                  id="registo-nome"
                  type="text"
                  autoComplete="name"
                  className="input"
                  value={form.data.name}
                  onChange={(event) => form.setData('name', event.target.value)}
                  aria-describedby={describedBy}
                  aria-invalid={Boolean(form.errors.name)}
                  required
                />
              )}
            </Field>

            <Field id="registo-email" label="Email" error={form.errors.email}>
              {(describedBy) => (
                <input
                  id="registo-email"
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

            <Field id="registo-provincia" label="Província" error={form.errors.province_id}>
              {(describedBy) => (
                <select
                  id="registo-provincia"
                  className="input"
                  value={form.data.province_id}
                  onChange={(event) => form.setData('province_id', event.target.value)}
                  aria-describedby={describedBy}
                  aria-invalid={Boolean(form.errors.province_id)}
                  required
                >
                  <option value="">Selecione a província</option>
                  {provinces.map((province) => (
                    <option key={province.id} value={String(province.id)}>
                      {province.name}
                    </option>
                  ))}
                </select>
              )}
            </Field>

            <Field id="registo-palavra-passe" label="Palavra-passe" error={form.errors.password}>
              {(describedBy) => (
                <input
                  id="registo-palavra-passe"
                  type="password"
                  autoComplete="new-password"
                  className="input"
                  value={form.data.password}
                  onChange={(event) => form.setData('password', event.target.value)}
                  aria-describedby={describedBy}
                  aria-invalid={Boolean(form.errors.password)}
                  required
                />
              )}
            </Field>

            <Field
              id="registo-confirmar-palavra-passe"
              label="Confirmar palavra-passe"
              error={form.errors.password_confirmation}
            >
              {(describedBy) => (
                <input
                  id="registo-confirmar-palavra-passe"
                  type="password"
                  autoComplete="new-password"
                  className="input"
                  value={form.data.password_confirmation}
                  onChange={(event) => form.setData('password_confirmation', event.target.value)}
                  aria-describedby={describedBy}
                  aria-invalid={Boolean(form.errors.password_confirmation)}
                  required
                />
              )}
            </Field>

            <div>
              <button type="submit" className="button button--primary" disabled={form.processing}>
                Criar conta
              </button>
            </div>
          </form>

          <div className="auth-card__footer">
            <Link href="/entrar">Já tenho conta</Link>
          </div>
        </div>
      </section>
    </>
  );
}
