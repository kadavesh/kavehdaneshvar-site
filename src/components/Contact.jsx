import { useState } from 'react';

export default function Contact() {
  const [status, setStatus] = useState('idle');
  const [message, setMessage] = useState('');

  async function onSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    setStatus('sending');
    setMessage('');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(body.error || 'The message could not be sent. Try again in a few minutes.');
      setStatus('sent');
      form.reset();
    } catch (err) {
      setStatus('error');
      setMessage(err.message);
    }
  }

  if (status === 'sent') {
    return (
      <div className="notice" role="status">
        <p>Message sent. Kaveh will reply by email.</p>
        <button type="button" className="text-button" onClick={() => setStatus('idle')}>Write another message</button>
      </div>
    );
  }

  return (
    <form className="contact" onSubmit={onSubmit} noValidate={false}>
      <p className="prose">For collaborations, venture conversations or speaking, send a note.</p>
      <div className="field-row">
        <label className="field">
          <span>Name</span>
          <input name="name" type="text" autoComplete="name" required maxLength={120} />
        </label>
        <label className="field">
          <span>Email</span>
          <input name="email" type="email" autoComplete="email" required maxLength={200} />
        </label>
      </div>
      <label className="field">
        <span>Message</span>
        <textarea name="message" rows={5} required maxLength={5000} />
      </label>
      <label className="hp" aria-hidden="true">
        Leave this empty
        <input name="website" type="text" tabIndex={-1} autoComplete="off" />
      </label>
      <div className="form-actions">
        <button type="submit" className="button" disabled={status === 'sending'}>
          {status === 'sending' ? 'Sending…' : 'Send message'}
        </button>
        {status === 'error' && <p className="error" role="alert">{message}</p>}
      </div>
    </form>
  );
}
