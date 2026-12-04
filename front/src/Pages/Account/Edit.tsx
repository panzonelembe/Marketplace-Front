import { Head, usePage, useForm } from '@inertiajs/react';
import type { FormEvent } from 'react';
import { Field } from '../../components/Field';
import type { AccountEditProps, AccountType, Role, SharedProps } from '../../types';

const ROLE_LABEL: Record<Role, string> = {
  owner: 'Titular',
  member: 'Técnico',
  staff: 'Equipa GGPEN',
};

const ACCOUNT_TYPE_LABEL: Record<AccountType, string> = {
  company: 'Empresa',
  organization: 'Organização',
  person: 'Pessoa',
};

export default function AccountEdit({ account, provinces }: AccountEditProps) {
  const { auth } = usePage<SharedProps>().props;
  const canManage = auth?.role === 'owner' || auth?.role === 'staff';

  const details = useForm({
    name: account.name,
    province_id: account.province_id === null ? '' : String(account.province_id),
  });
  const invitation = useForm({ name: '', email: '', password: '' });

  function saveDetails(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    details.patch('/conta', { preserveScroll: true });
  }

  function inviteMember(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    invitation.post('/conta/membros', {
      preserveScroll: true,
      onSuccess: () => invitation.reset(),
    });
  }

  return (
    <>
      <Head title="Conta" />

      <section className="container page-section">
        <h1 className="page-title">Conta · {account.name}</h1>

        <dl className="definition-list">
          <div>
            <dt>Tipo</dt>
            <dd>{ACCOUNT_TYPE_LABEL[account.type]}</dd>
          </div>
          <div>
            <dt>Província</dt>
            <dd>{account.province?.name ?? 'Não definida'}</dd>
          </div>
        </dl>

        {canManage ? (
          <section className="section" aria-labelledby="dados-titulo">
            <h2 id="dados-titulo" className="section-title">
              Dados da conta
            </h2>
            <form className="form-stack" onSubmit={saveDetails} noValidate>
              <Field id="conta-nome" label="Nome da conta" error={details.errors.name}>
                {(describedBy) => (
                  <input
                    id="conta-nome"
                    type="text"
                    className="input"
                    value={details.data.name}
                    onChange={(event) => details.setData('name', event.target.value)}
                    aria-describedby={describedBy}
                    aria-invalid={Boolean(details.errors.name)}
                    required
                  />
                )}
              </Field>

              <Field id="conta-provincia" label="Província" error={details.errors.province_id}>
                {(describedBy) => (
                  <select
                    id="conta-provincia"
                    className="input"
                    value={details.data.province_id}
                    onChange={(event) => details.setData('province_id', event.target.value)}
                    aria-describedby={describedBy}
                    aria-invalid={Boolean(details.errors.province_id)}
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

              <div>
                <button type="submit" className="button button--primary" disabled={details.processing}>
                  Guardar alterações
                </button>
              </div>
            </form>
          </section>
        ) : (
          <p className="muted">Apenas o titular da conta pode editar estes dados.</p>
        )}

        <section className="section" aria-labelledby="membros-titulo">
          <h2 id="membros-titulo" className="section-title">
            Utilizadores da conta
          </h2>
          <div className="table-wrap">
            <table className="data-table">
              <caption className="visually-hidden">Utilizadores associados à conta</caption>
              <thead>
                <tr>
                  <th scope="col">Nome</th>
                  <th scope="col">Email</th>
                  <th scope="col">Papel</th>
                </tr>
              </thead>
              <tbody>
                {account.users.map((user) => (
                  <tr key={user.id}>
                    <td>{user.name}</td>
                    <td>{user.email}</td>
                    <td>{ROLE_LABEL[user.role]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {canManage && (
          <section className="section" aria-labelledby="convite-titulo">
            <h2 id="convite-titulo" className="section-title">
              Convidar técnico
            </h2>
            <form className="form-stack" onSubmit={inviteMember} noValidate>
              <Field id="convite-nome" label="Nome" error={invitation.errors.name}>
                {(describedBy) => (
                  <input
                    id="convite-nome"
                    type="text"
                    className="input"
                    value={invitation.data.name}
                    onChange={(event) => invitation.setData('name', event.target.value)}
                    aria-describedby={describedBy}
                    aria-invalid={Boolean(invitation.errors.name)}
                    required
                  />
                )}
              </Field>

              <Field id="convite-email" label="Email" error={invitation.errors.email}>
                {(describedBy) => (
                  <input
                    id="convite-email"
                    type="email"
                    className="input"
                    autoComplete="off"
                    value={invitation.data.email}
                    onChange={(event) => invitation.setData('email', event.target.value)}
                    aria-describedby={describedBy}
                    aria-invalid={Boolean(invitation.errors.email)}
                    required
                  />
                )}
              </Field>

              <Field id="convite-palavra-passe" label="Palavra-passe (opcional)" error={invitation.errors.password}>
                {(describedBy) => (
                  <input
                    id="convite-palavra-passe"
                    type="password"
                    className="input"
                    autoComplete="new-password"
                    value={invitation.data.password}
                    onChange={(event) => invitation.setData('password', event.target.value)}
                    aria-describedby={describedBy}
                    aria-invalid={Boolean(invitation.errors.password)}
                  />
                )}
              </Field>

              <div>
                <button type="submit" className="button button--primary" disabled={invitation.processing}>
                  Enviar convite
                </button>
              </div>
            </form>
          </section>
        )}
      </section>
    </>
  );
}
