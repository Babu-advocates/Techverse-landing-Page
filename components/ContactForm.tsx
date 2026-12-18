'use client';

import { FormEvent, useState } from 'react';
import { AlertCircle, Send, Mail, RotateCcw } from 'lucide-react';
import { serviceOptions, budgetOptionsByCurrency, type CurrencyCode } from '@/content';
import CustomSelect from './CustomSelect';

type Status = { type: 'ok' | 'err'; message: string } | null;

const SUCCESS_MESSAGE =
  'Thank you. Your project inquiry has been received. Our technical team will review and reply within 24–48 hours.';

function isValidEmail(v: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
}

async function sendDirectFormSubmit(payload: Record<string, FormDataEntryValue>) {
  return fetch('https://formsubmit.co/ajax/contact@techverseinfotech.com', {
    method: 'POST',
    keepalive: true,
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({
      _subject: `New Project Inquiry: ${payload.service || 'General'} — ${payload.fullName}`,
      _template: 'table',
      _captcha: 'false',
      _replyto: payload.email,
      'Full Name': payload.fullName,
      'Company Name': payload.company || '—',
      'Business Email': payload.email,
      'Website URL': payload.websiteUrl || '—',
      'Service Required': payload.service || 'General Inquiry',
      'Currency': payload.currency || 'INR',
      'Budget Range': payload.budget || 'Not specified',
      'Project Requirements': payload.description,
    }),
  });
}

export default function ContactForm() {
  const [status, setStatus] = useState<Status>(null);
  const [pending, setPending] = useState(false);

  const [service, setService] = useState('');
  const [currency, setCurrency] = useState<CurrencyCode>('INR');
  const [budget, setBudget] = useState('');
  const [formKey, setFormKey] = useState(0);

  function handleCurrencyChange(newCurrency: CurrencyCode) {
    if (newCurrency !== currency) {
      setCurrency(newCurrency);
      setBudget('');
    }
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (pending) return;

    const form = e.currentTarget;
    const data = new FormData(form);
    const payload = Object.fromEntries(data.entries());

    // Honeypot check
    if (String(payload.fax || '').trim()) {
      setStatus({ type: 'ok', message: SUCCESS_MESSAGE });
      return;
    }

    const fullName = String(payload.fullName || '').trim();
    const email = String(payload.email || '').trim();
    const description = String(payload.description || '').trim();

    if (!fullName || fullName.length < 2) {
      setStatus({ type: 'err', message: 'Please enter your full name.' });
      return;
    }
    if (!email || !isValidEmail(email)) {
      setStatus({ type: 'err', message: 'Please enter a valid business email address.' });
      return;
    }
    if (!description || description.length < 10) {
      setStatus({
        type: 'err',
        message: 'Please share a brief description of what you are looking to build (minimum 10 characters).',
      });
      return;
    }

    setPending(true);
    setStatus(null);

    try {
      let emailDispatched = false;

      try {
        const res = await fetch('/api/contact', {
          method: 'POST',
          keepalive: true,
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
        if (res.ok) {
          const json = (await res.json().catch(() => null)) as { emailDispatched?: boolean } | null;
          emailDispatched = Boolean(json?.emailDispatched);
        }
      } catch {
        // Fall through to browser-side FormSubmit dispatch
      }

      // If server-side FormSubmit didn't confirm delivery, dispatch directly from browser
      if (!emailDispatched) {
        const directRes = await sendDirectFormSubmit(payload);
        if (directRes.ok) {
          const fsJson = (await directRes.json().catch(() => null)) as {
            success?: boolean | string;
            message?: string;
          } | null;
          if (fsJson?.success === true || fsJson?.success === 'true') {
            emailDispatched = true;
          } else if (fsJson?.message) {
            setStatus({ type: 'err', message: fsJson.message });
            return;
          }
        }
      }

      if (!emailDispatched) {
        setStatus({
          type: 'err',
          message:
            'Unable to deliver your inquiry right now. Please try again or email us directly at contact@techverseinfotech.com.',
        });
        return;
      }

      // Track Meta Pixel Lead event on confirmed submission
      if (typeof window !== 'undefined') {
        const w = window as Window & { fbq?: (...args: unknown[]) => void };
        w.fbq?.('track', 'Lead');
      }

      setStatus({ type: 'ok', message: SUCCESS_MESSAGE });
      form.reset();
      setService('');
      setCurrency('INR');
      setBudget('');
      setFormKey((k) => k + 1);
    } catch {
      setStatus({
        type: 'err',
        message:
          'Network error while sending your inquiry. Please try again or email us directly at contact@techverseinfotech.com.',
      });
    } finally {
      setPending(false);
    }
  }

  const isSuccess = status?.type === 'ok';

  return (
    <>
      <form
        key={formKey}
        className={`contact-form ${isSuccess ? 'contact-form--blurred' : ''}`}
        onSubmit={onSubmit}
        aria-hidden={isSuccess}
        noValidate
      >
        {/* Honeypot field strictly hidden */}
        <div style={{ display: 'none' }} aria-hidden="true">
          <input type="text" name="fax" tabIndex={-1} autoComplete="off" />
        </div>

        <div className="contact-form__row">
          <div className="form-field">
            <label htmlFor="fullName">Full Name *</label>
            <input
              id="fullName"
              name="fullName"
              required
              autoComplete="name"
              placeholder="e.g. Jane Doe"
            />
          </div>
          <div className="form-field">
            <label htmlFor="company">Company Name</label>
            <input
              id="company"
              name="company"
              autoComplete="organization"
              placeholder="e.g. Acme Corp"
            />
          </div>
        </div>

        <div className="contact-form__row">
          <div className="form-field">
            <label htmlFor="email">Business Email *</label>
            <input
              id="email"
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder="jane@company.com"
            />
          </div>
          <div className="form-field">
            <label htmlFor="websiteUrl">Website URL (optional)</label>
            <input
              id="websiteUrl"
              name="websiteUrl"
              type="url"
              autoComplete="url"
              placeholder="https://www.example.com"
            />
          </div>
        </div>

        <div className="form-field">
          <label htmlFor="service">Service Required</label>
          <CustomSelect
            id="service"
            name="service"
            value={service}
            onChange={setService}
            options={serviceOptions}
            placeholder="Select a service practice"
          />
        </div>

        <div className="form-field">
          <label htmlFor="description">How can we help *</label>
          <textarea
            id="description"
            name="description"
            required
            rows={4}
            placeholder="Tell us about your requirements, current workflows, tech stack preferences, and what you aim to build..."
          />
        </div>

        <div className="form-field">
          <div className="form-field__label-row">
            <label htmlFor="budget">Budget Range (optional)</label>
            <div className="currency-selector" role="group" aria-label="Select currency">
              <button
                type="button"
                className={`currency-btn ${currency === 'INR' ? 'currency-btn--active' : ''}`}
                onClick={() => handleCurrencyChange('INR')}
              >
                ₹ INR
              </button>
              <button
                type="button"
                className={`currency-btn ${currency === 'USD' ? 'currency-btn--active' : ''}`}
                onClick={() => handleCurrencyChange('USD')}
              >
                $ USD
              </button>
            </div>
          </div>

          <input type="hidden" name="currency" value={currency} />

          <CustomSelect
            id="budget"
            name="budget"
            value={budget}
            onChange={setBudget}
            options={budgetOptionsByCurrency[currency]}
            placeholder="Select budget range"
          />
        </div>

        {status?.type === 'err' && (
          <div className="contact-status contact-status--err" role="status">
            <AlertCircle size={18} className="contact-status__icon" />
            <span>{status.message}</span>
          </div>
        )}

        <div className="contact-form__footer">
          <button className="btn btn--primary contact-submit-btn" type="submit" disabled={pending}>
            <span>{pending ? 'Sending Inquiry…' : 'Send Project Inquiry'}</span>
            <Send size={15} />
          </button>
          <a className="btn btn--secondary contact-email-btn" href="mailto:contact@techverseinfotech.com">
            <Mail size={15} />
            <span>Or email us directly</span>
          </a>
        </div>
      </form>

      {isSuccess && (
        <div className="contact-success-overlay" role="status" aria-live="polite">
          <div className="contact-success-badge">
            <span className="t-success-check" data-state="in" aria-hidden="true">
              <svg viewBox="0 0 48 48" width="40" height="40" fill="none">
                <path
                  d="M14 25.5L21 32.5L35 17.5"
                  stroke="currentColor"
                  strokeWidth="4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </div>
          <h3 className="contact-success-title">Inquiry Sent!</h3>
          <p className="contact-success-desc">{status.message}</p>
          <button
            type="button"
            className="btn btn--secondary contact-success-action"
            onClick={() => setStatus(null)}
          >
            <RotateCcw size={15} />
            <span>Send Another Inquiry</span>
          </button>
        </div>
      )}
    </>
  );
}
