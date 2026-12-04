import { Building2, Landmark, User } from 'lucide-react';
import { useRef, useState, type ChangeEvent, type ReactNode, type Ref } from 'react';
import { AppLink } from '../../components/AppLink';
import { Button } from '../../components/Button';
import { ProgressSteps } from '../../components/ProgressSteps';
import { cx } from '../../lib/classNames';
import type { RegisterProps } from '../../types';

const STEPS = ['Entidade', 'Localização', 'Acesso'];

const ACCOUNT_KINDS = [
  { value: 'company', label: 'Empresa', icon: Building2 },
  { value: 'organization', label: 'Organização', icon: Landmark },
  { value: 'person', label: 'Pessoa', icon: User },
] as const;

export default function Register({ action, provinces, municipalities, onSubmit }: RegisterProps) {
  const formRef = useRef<HTMLFormElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);
  const [step, setStep] = useState(0);
  const [provinceId, setProvinceId] = useState('');
  const [municipality, setMunicipality] = useState('');
  const [accountKind, setAccountKind] = useState<string>('company');

  const availableMunicipalities = provinceId ? (municipalities[Number(provinceId)] ?? []) : [];

  function validateCurrentStep(): boolean {
    const fieldset = formRef.current?.querySelector<HTMLFieldSetElement>(`[data-step="${step}"]`);
    const fields = Array.from(fieldset?.querySelectorAll<HTMLInputElement | HTMLSelectElement>('input, select') ?? []);
    const invalid = fields.find((field) => !field.checkValidity());
    if (invalid) {
      invalid.reportValidity();
      return false;
    }
    return true;
  }

  function goNext() {
    if (validateCurrentStep()) setStep((current) => Math.min(current + 1, STEPS.length - 1));
  }

  function handlePasswordConfirm(event: ChangeEvent<HTMLInputElement>) {
    const matches = event.target.value === passwordRef.current?.value;
    event.target.setCustomValidity(matches ? '' : 'As palavras-passe não coincidem.');
  }

  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col gap-8">
      <header className="flex flex-col gap-3">
        <p className="eyebrow">Nova conta</p>
        <h1 className="font-display text-4xl font-semibold text-text sm:text-5xl">Registar a sua entidade</h1>
        <p className="text-muted">Três passos para aceder ao catálogo e acompanhar as compras.</p>
      </header>

      <ProgressSteps label="Progresso do registo" steps={STEPS} current={step} />

      <form ref={formRef} method="post" action={action} onSubmit={onSubmit} noValidate className="glass-strong flex flex-col gap-8 rounded-[2rem] p-6 sm:p-10">
        <StepPanel index={0} current={step} legend="Tipo de conta">
          <fieldset className="grid gap-3 sm:grid-cols-3">
            <legend className="sr-only">Tipo de conta</legend>
            {ACCOUNT_KINDS.map(({ value, label, icon: Icon }) => {
              const selected = accountKind === value;
              return (
                <label
                  key={value}
                  className={cx(
                    'flex cursor-pointer flex-col gap-3 rounded-2xl border p-5 transition-colors',
                    selected ? 'border-cyan-500 bg-cyan-500/10' : 'border-border hover:bg-border',
                  )}
                >
                  <input
                    type="radio"
                    name="account_kind"
                    value={value}
                    checked={selected}
                    onChange={() => setAccountKind(value)}
                    className="sr-only"
                  />
                  <Icon aria-hidden="true" className={cx('size-6', selected ? 'text-cyan-ink' : 'text-muted')} />
                  <span className="font-medium text-text">{label}</span>
                </label>
              );
            })}
          </fieldset>
          <Field id="entity-name" label="Nome da entidade" name="entity_name" required autoComplete="organization" />
        </StepPanel>

        <StepPanel index={1} current={step} legend="Localização">
          <div className="grid gap-5 sm:grid-cols-2">
            <SelectField
              id="province"
              name="province_id"
              label="Província"
              value={provinceId}
              onChange={(value) => {
                setProvinceId(value);
                setMunicipality('');
              }}
            >
              <option value="">Escolha a província</option>
              {provinces.map((province) => (
                <option key={province.id} value={province.id}>
                  {province.name}
                </option>
              ))}
            </SelectField>
            <SelectField
              id="municipality"
              name="municipality"
              label="Município"
              value={municipality}
              disabled={!provinceId}
              onChange={setMunicipality}
            >
              <option value="">{provinceId ? 'Escolha o município' : 'Escolha primeiro a província'}</option>
              {availableMunicipalities.map((municipality) => (
                <option key={municipality} value={municipality}>
                  {municipality}
                </option>
              ))}
            </SelectField>
          </div>
        </StepPanel>

        <StepPanel index={2} current={step} legend="Dados de acesso">
          <div className="grid gap-5">
            <Field id="full-name" label="Nome do responsável" name="full_name" required autoComplete="name" />
            <Field id="register-email" label="Email" name="email" type="email" required autoComplete="email" />
            <Field id="register-password" label="Palavra-passe" name="password" type="password" required minLength={8} autoComplete="new-password" inputRef={passwordRef} />
            <Field
              id="register-password-confirm"
              label="Confirmar palavra-passe"
              name="password_confirmation"
              type="password"
              required
              autoComplete="new-password"
              onChange={handlePasswordConfirm}
            />
          </div>
        </StepPanel>

        <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
          <Button variant="ghost" onClick={() => setStep((current) => Math.max(0, current - 1))} disabled={step === 0} type="button">
            Anterior
          </Button>
          {step < STEPS.length - 1 ? (
            <Button type="button" onClick={goNext}>
              Seguinte
            </Button>
          ) : (
            <Button type="submit">Criar conta</Button>
          )}
        </div>
      </form>

      <p className="text-sm text-muted">
        Já tem conta?{' '}
        <AppLink href="/entrar" className="font-semibold text-cyan-ink hover:underline">
          Entrar
        </AppLink>
      </p>
    </div>
  );
}

function StepPanel({ index, current, legend, children }: { index: number; current: number; legend: string; children: ReactNode }) {
  return (
    <div data-step={index} hidden={index !== current} className="flex flex-col gap-5">
      <h2 className="font-display text-xl font-semibold text-text">{legend}</h2>
      {children}
    </div>
  );
}

interface FieldProps {
  id: string;
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  minLength?: number;
  autoComplete?: string;
  inputRef?: Ref<HTMLInputElement>;
  onChange?: (event: ChangeEvent<HTMLInputElement>) => void;
}

function Field({ id, label, name, type = 'text', required, minLength, autoComplete, inputRef, onChange }: FieldProps) {
  return (
    <label htmlFor={id} className="flex flex-col gap-2 text-sm font-medium text-muted">
      {label}
      <input
        id={id}
        ref={inputRef}
        name={name}
        type={type}
        required={required}
        minLength={minLength}
        autoComplete={autoComplete}
        onChange={onChange}
        className="input-base h-12 font-normal"
      />
    </label>
  );
}

interface SelectFieldProps {
  id: string;
  name: string;
  label: string;
  value: string;
  disabled?: boolean;
  onChange: (value: string) => void;
  children: ReactNode;
}

function SelectField({ id, name, label, value, disabled, onChange, children }: SelectFieldProps) {
  return (
    <label htmlFor={id} className="flex flex-col gap-2 text-sm font-medium text-muted">
      {label}
      <select
        id={id}
        name={name}
        value={value}
        disabled={disabled}
        required
        onChange={(event) => onChange(event.target.value)}
        className="input-base h-12 font-normal disabled:opacity-50"
      >
        {children}
      </select>
    </label>
  );
}
