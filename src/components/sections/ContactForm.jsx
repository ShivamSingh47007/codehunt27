'use client';

import { useState } from 'react';
import { Send, CheckCircle2 } from 'lucide-react';
import DRSButton from '@/components/ui/DRSButton';
import { IS_STATIC, withBase } from '@/lib/paths';

const EMPTY = { name: '', email: '', college: '', topic: '', message: '' };

const inputClass =
  'min-h-[48px] w-full border bg-black/50 px-4 py-3 text-base text-white placeholder:text-ink-muted focus:border-drs focus:outline-none';

function Field({ id, label, error, children, hint }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block font-display text-xs font-bold uppercase tracking-gantry text-white">
        {label}
      </label>
      {children}
      {hint && !error ? <p className="mt-1 text-sm text-ink-muted">{hint}</p> : null}
      {error ? (
        <p id={`${id}-error`} role="alert" className="mt-1 text-sm text-racing-glow">
          {error}
        </p>
      ) : null}
    </div>
  );
}

const EMAIL_RE = /^[^s@]+@[^s@]+.[^s@]{2,}$/;

export default function ContactForm({ topics, mailTo }) {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | sent | failed
  const [receipt, setReceipt] = useState('');
  const [viaMail, setViaMail] = useState(false);

  const set = (key) => (e) => {
    setValues((v) => ({ ...v, [key]: e.target.value }));
    if (errors[key]) setErrors((er) => ({ ...er, [key]: undefined }));
  };

  const submit = async (e) => {
    e.preventDefault();
    if (status === 'sending') return;

    // Static hosting (GitHub Pages) has no server: validate here, then hand the message
    // to the visitor's own email app addressed to the organisers.
    if (IS_STATIC) {
      const found = {};
      if (values.name.trim().length < 2) found.name = 'Enter your name (at least 2 characters).';
      if (!EMAIL_RE.test(values.email.trim())) found.email = 'Enter a valid email address.';
      if (!values.topic) found.topic = 'Choose a topic.';
      if (values.message.trim().length < 10) found.message = 'Message must be at least 10 characters.';
      if (Object.keys(found).length) {
        setErrors(found);
        return;
      }
      const body = `Name: ${values.name}
Email: ${values.email}
College: ${values.college || '-'}

${values.message}`;
      window.location.href = `mailto:${mailTo}?subject=${encodeURIComponent(`[CodeHunt 2027] ${values.topic}`)}&body=${encodeURIComponent(body)}`;
      setViaMail(true);
      setStatus('sent');
      return;
    }

    setStatus('sending');
    setErrors({});
    try {
      const res = await fetch(withBase('/api/contact'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.ok) {
        setReceipt(data.receipt);
        setStatus('sent');
        setValues(EMPTY);
        return;
      }
      if (res.status === 422 && data.errors) {
        setErrors(data.errors);
        setStatus('idle');
        return;
      }
      setStatus('failed');
    } catch {
      setStatus('failed');
    }
  };

  if (status === 'sent') {
    return (
      <div className="carbon relative p-6 sm:p-8" role="status">
        <CheckCircle2 className="h-10 w-10 text-drs-bright" aria-hidden="true" />
        <h3 className="mt-4 text-2xl italic">{viaMail ? 'Almost there' : 'Transmission received'}</h3>
        {viaMail ? (
          <p className="mt-2 text-ink-soft">
            Your email app should have opened with the message ready. Press send to reach the pit wall at{' '}
            <span className="telemetry-text break-all text-white">{mailTo}</span>.
          </p>
        ) : (
          <>
            <p className="mt-2 text-ink-soft">The pit wall has your message and will reply by email within 24 hours.</p>
            <p className="telemetry-text mt-5 text-sm uppercase tracking-wider text-ink-muted">Telemetry receipt</p>
            <p className="hero-number mt-1 text-3xl text-drs-bright">{receipt}</p>
          </>
        )}
        <button
          type="button"
          onClick={() => {
            setViaMail(false);
            setStatus('idle');
          }}
          className="tap-44 mt-6 inline-flex items-center border-b border-drs text-drs hover:text-drs-bright"
        >
          Send another message
        </button>
      </div>
    );
  }

  const border = (key) => (errors[key] ? 'border-racing' : 'border-white/15');

  return (
    <form onSubmit={submit} noValidate className="carbon relative space-y-5 p-5 sm:p-8" aria-label="Pit wall contact form">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="cf-name" label="Name" error={errors.name}>
          <input
            id="cf-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            maxLength={80}
            value={values.name}
            onChange={set('name')}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'cf-name-error' : undefined}
            className={`${inputClass} ${border('name')}`}
          />
        </Field>
        <Field id="cf-email" label="Email" error={errors.email}>
          <input
            id="cf-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength={120}
            value={values.email}
            onChange={set('email')}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'cf-email-error' : undefined}
            className={`${inputClass} ${border('email')}`}
          />
        </Field>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="cf-college" label="College / organisation" error={errors.college} hint="Optional">
          <input
            id="cf-college"
            name="college"
            type="text"
            autoComplete="organization"
            maxLength={120}
            value={values.college}
            onChange={set('college')}
            className={`${inputClass} ${border('college')}`}
          />
        </Field>
        <Field id="cf-topic" label="Topic" error={errors.topic}>
          <select
            id="cf-topic"
            name="topic"
            required
            value={values.topic}
            onChange={set('topic')}
            aria-invalid={Boolean(errors.topic)}
            aria-describedby={errors.topic ? 'cf-topic-error' : undefined}
            className={`${inputClass} ${border('topic')}`}
          >
            <option value="">Select a topic</option>
            {topics.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <Field id="cf-message" label="Message" error={errors.message}>
        <textarea
          id="cf-message"
          name="message"
          required
          rows={6}
          maxLength={2000}
          value={values.message}
          onChange={set('message')}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? 'cf-message-error' : undefined}
          className={`${inputClass} ${border('message')} resize-y`}
        />
      </Field>

      {status === 'failed' ? (
        <p role="alert" className="text-sm text-caution">
          Radio check failed. Please try again in a moment.
        </p>
      ) : null}

      <DRSButton type="submit" size="lg" disabled={status === 'sending'} className="w-full sm:w-auto">
        <Send className="h-5 w-5" aria-hidden="true" />
        {status === 'sending' ? 'Transmitting...' : 'Send to pit wall'}
      </DRSButton>
    </form>
  );
}
