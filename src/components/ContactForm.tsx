import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertCircle, CheckCircle2, Loader2, Send } from 'lucide-react';
import { contactSchema } from '../lib/contactSchema';
import { useLocale } from '../lib/i18n';
import { site } from '../lib/site';

type Field = 'name' | 'email' | 'phone' | 'interest' | 'message' | 'consent';
type FieldErrors = Partial<Record<Field, string>>;
type Status = 'idle' | 'submitting' | 'success' | 'error' | 'not_configured' | 'rate_limited';

interface Values {
  name: string;
  email: string;
  phone: string;
  interest: 'english' | 'french' | 'general';
  message: string;
  consent: boolean;
}

const initialValues: Values = {
  name: '',
  email: '',
  phone: '',
  interest: 'general',
  message: '',
  consent: false,
};

export function ContactForm() {
  const { copy, href } = useLocale();
  const form = copy.contact.form;
  const [values, setValues] = useState<Values>(initialValues);
  const [company, setCompany] = useState('');
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<Status>('idle');
  const [configured, setConfigured] = useState<boolean | null>(null);
  const statusRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetch('/api/contact', { headers: { Accept: 'application/json' } })
      .then((response) => (response.ok ? response.json() : { configured: false }))
      .then((data: { configured?: boolean }) => {
        if (!cancelled) setConfigured(Boolean(data.configured));
      })
      .catch(() => {
        if (!cancelled) setConfigured(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const messageFor = (field: Field): string => {
    switch (field) {
      case 'name':
        return values.name.trim().length === 0 ? form.validation.nameRequired : form.validation.nameShort;
      case 'email':
        return values.email.trim().length === 0 ? form.validation.emailRequired : form.validation.emailInvalid;
      case 'phone':
        return form.validation.phoneInvalid;
      case 'interest':
        return form.validation.interestRequired;
      case 'message':
        return values.message.trim().length === 0
          ? form.validation.messageRequired
          : form.validation.messageShort;
      case 'consent':
        return form.validation.consentRequired;
      default:
        return form.validation.messageRequired;
    }
  };

  const validate = (): FieldErrors => {
    const result = contactSchema.safeParse({ ...values, phone: values.phone.trim() });
    const next: FieldErrors = {};
    if (!result.success) {
      for (const issue of result.error.issues) {
        const field = issue.path[0] as Field;
        if (!next[field]) next[field] = messageFor(field);
      }
    }
    return next;
  };

  const update = <K extends keyof Values>(key: K, value: Values[K]) => {
    setValues((previous) => ({ ...previous, [key]: value }));
    setErrors((previous) => (previous[key as Field] ? { ...previous, [key]: undefined } : previous));
    if (status !== 'idle' && status !== 'submitting') setStatus('idle');
  };

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setStatus('error');
      requestAnimationFrame(() => statusRef.current?.focus());
      return;
    }

    if (configured === false) {
      setStatus('not_configured');
      requestAnimationFrame(() => statusRef.current?.focus());
      return;
    }

    setStatus('submitting');
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...values, company }),
      });

      if (response.ok) {
        setValues(initialValues);
        setCompany('');
        setStatus('success');
      } else if (response.status === 503) {
        setConfigured(false);
        setStatus('not_configured');
      } else if (response.status === 429) {
        setStatus('rate_limited');
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
    requestAnimationFrame(() => statusRef.current?.focus());
  };

  const fieldProps = (field: Field) => ({
    id: `contact-${field}`,
    name: field,
    'aria-invalid': errors[field] ? true : undefined,
    'aria-describedby': errors[field] ? `contact-${field}-error` : undefined,
  });

  const errorText = (field: Field) =>
    errors[field] ? (
      <span className="field__error" id={`contact-${field}-error`}>
        <AlertCircle size={13} aria-hidden="true" />
        {errors[field]}
      </span>
    ) : null;

  const submitDisabled = status === 'submitting' || configured === false;

  return (
    <div className="contact-form-card">
      <h2>{form.title}</h2>
      <p className="contact-form-card__intro">{form.intro}</p>

      {configured === false && (
        <div className="form-status form-status--error" style={{ marginTop: '1.25rem' }}>
          <strong className="form-status__title">{form.notConfiguredTitle}</strong>
          <p>{form.notConfiguredBody}</p>
        </div>
      )}

      <form className="contact-form" onSubmit={onSubmit} noValidate>
        <div className="field">
          <label className="field__label" htmlFor="contact-name">
            {form.name} <span className="field__req">*</span>
          </label>
          <input
            className="input"
            type="text"
            autoComplete="name"
            placeholder={form.namePlaceholder}
            value={values.name}
            onChange={(event) => update('name', event.target.value)}
            required
            {...fieldProps('name')}
          />
          {errorText('name')}
        </div>

        <div className="form-row">
          <div className="field">
            <label className="field__label" htmlFor="contact-email">
              {form.email} <span className="field__req">*</span>
            </label>
            <input
              className="input"
              type="email"
              inputMode="email"
              autoComplete="email"
              placeholder={form.emailPlaceholder}
              value={values.email}
              onChange={(event) => update('email', event.target.value)}
              required
              {...fieldProps('email')}
            />
            {errorText('email')}
          </div>

          <div className="field">
            <label className="field__label" htmlFor="contact-phone">
              {form.phone}
            </label>
            <input
              className="input"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              placeholder={form.phonePlaceholder}
              value={values.phone}
              onChange={(event) => update('phone', event.target.value)}
              {...fieldProps('phone')}
            />
            {errorText('phone')}
          </div>
        </div>

        <div className="field">
          <label className="field__label" htmlFor="contact-interest">
            {form.interest} <span className="field__req">*</span>
          </label>
          <select
            className="select"
            value={values.interest}
            onChange={(event) => update('interest', event.target.value as Values['interest'])}
            {...fieldProps('interest')}
          >
            {form.interestOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          {errorText('interest')}
        </div>

        <div className="field">
          <label className="field__label" htmlFor="contact-message">
            {form.message} <span className="field__req">*</span>
          </label>
          <textarea
            className="textarea"
            placeholder={form.messagePlaceholder}
            value={values.message}
            onChange={(event) => update('message', event.target.value)}
            required
            {...fieldProps('message')}
          />
          {errorText('message')}
        </div>

        {/* Honeypot: hidden from people, attractive to bots. */}
        <div className="visually-hidden" aria-hidden="true">
          <label htmlFor="contact-company">Company</label>
          <input
            id="contact-company"
            name="company"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={company}
            onChange={(event) => setCompany(event.target.value)}
          />
        </div>

        <div className="form-footer">
          <label className="checkbox" htmlFor="contact-consent">
            <input
              id="contact-consent"
              type="checkbox"
              checked={values.consent}
              onChange={(event) => update('consent', event.target.checked)}
              aria-invalid={errors.consent ? true : undefined}
              aria-describedby={errors.consent ? 'contact-consent-error' : undefined}
            />
            <span>
              {form.consent}{' '}
              <Link className="text-link" to={href('privacy')}>
                {form.consentLink}
              </Link>
              .
            </span>
          </label>
          {errors.consent && (
            <span className="field__error" id="contact-consent-error">
              <AlertCircle size={13} aria-hidden="true" />
              {errors.consent}
            </span>
          )}

          <div>
            <button type="submit" className="btn" disabled={submitDisabled}>
              {status === 'submitting' ? (
                <Loader2 size={15} className="spin" aria-hidden="true" />
              ) : (
                <Send size={15} aria-hidden="true" />
              )}
              {status === 'submitting' ? form.submitting : form.submit}
            </button>
          </div>

          <div ref={statusRef} tabIndex={-1} aria-live="polite">
            {status === 'success' && (
              <div className="form-status">
                <strong className="form-status__title">
                  <CheckCircle2 size={15} aria-hidden="true" /> {form.successTitle}
                </strong>
                <p>{form.successBody}</p>
              </div>
            )}
            {status === 'error' && (
              <div className="form-status form-status--error">
                <strong className="form-status__title">{form.errorTitle}</strong>
                <p>
                  {form.errorBody}{' '}
                  <a className="text-link" href={site.phoneHref}>
                    {site.phoneDisplay}
                  </a>
                </p>
              </div>
            )}
            {status === 'not_configured' && (
              <div className="form-status form-status--error">
                <strong className="form-status__title">{form.notConfiguredTitle}</strong>
                <p>{form.notConfiguredBody}</p>
              </div>
            )}
            {status === 'rate_limited' && (
              <div className="form-status form-status--error">
                <strong className="form-status__title">{form.errorTitle}</strong>
                <p>{form.errorBody}</p>
              </div>
            )}
          </div>

          {configured !== false && <p className="form-notice">{form.notice}</p>}
        </div>
      </form>
    </div>
  );
}
