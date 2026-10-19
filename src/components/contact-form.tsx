'use client';

import { useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { contactSubjects, validateContact } from '@/lib/contact';

export default function ContactForm({ enabled }: { enabled: boolean }) {
  const [status, setStatus] = useState('');
  const [busy, setBusy] = useState(false);
  const [success, setSuccess] = useState(false);
  const submitting = useRef(false);
  const feedback = useRef<HTMLParagraphElement>(null);

  function announce(message: string) {
    setStatus(message);
    requestAnimationFrame(() => feedback.current?.focus());
  }

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting.current) return;
    setSuccess(false);
    const form = event.currentTarget;
    const validation = validateContact(Object.fromEntries(new FormData(form)));
    if (validation.error) { announce(validation.error); return; }
    if (!enabled) { announce('Online enquiries are not open yet. Your message has not been sent.'); return; }
    submitting.current = true;
    setBusy(true);
    setStatus('Sending your message…');
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(validation.data),
        signal: AbortSignal.timeout(15000),
      });
      const result: unknown = await response.json();
      if (!response.ok) {
        const message = result && typeof result === 'object' && 'message' in result && typeof result.message === 'string' ? result.message : 'Delivery could not be confirmed. Please try again later.';
        announce(message);
        return;
      }
      setSuccess(true);
      announce('Thank you. Your message has been sent to Brewly.');
      form.reset();
    } catch {
      announce('Delivery could not be confirmed. Please check your connection and wait before trying again.');
    } finally {
      submitting.current = false;
      setBusy(false);
    }
  }

  return <form className="contact-form" method="post" action="/api/contact" onSubmit={submit} aria-busy={busy} aria-describedby={!enabled ? 'contact-availability' : undefined}>
    <h2>A note to Brewly.</h2>
    {!enabled && <p id="contact-availability" className="form-notice">Online enquiries are not open yet. Messages cannot be sent.</p>}
    <div className="form-row">
      <label>Your name<input name="name" autoComplete="name" required minLength={2} maxLength={100} placeholder="Your full name" /></label>
      <label>Email address<input type="email" name="email" autoComplete="email" required maxLength={254} placeholder="you@example.com" /></label>
    </div>
    <label>What’s on your mind?<select name="subject" required defaultValue=""><option value="" disabled>Select a subject</option>{contactSubjects.map(subject => <option key={subject}>{subject}</option>)}</select></label>
    <label>Your message<textarea name="message" required minLength={10} maxLength={3000} rows={5} placeholder="We’d love to hear from you…" /></label>
    <div className="honeypot" aria-hidden="true"><label>Leave this field empty<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
    <p className="privacy-note">Your details are used only to respond to your enquiry.</p>
    <button className="button dark" type="submit" disabled={busy}>{busy ? 'Sending…' : enabled ? 'Send your message' : 'Check your message'}<ArrowUpRight size={18} aria-hidden="true" /></button>
    <p ref={feedback} tabIndex={-1} role="status" aria-live="polite" className={success ? 'form-status success' : 'form-status'}>{status}</p>
    <noscript><p className="form-notice">JavaScript is needed to use this enquiry form.</p></noscript>
  </form>;
}


