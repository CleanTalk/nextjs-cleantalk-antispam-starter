'use client';

import { useState, FormEvent } from 'react';

type Props = {
  form: 'contact' | 'order';
  title: string;
  messageLabel: string;
  messagePlaceholder: string;
};

export default function ProtectedForm({ form, title, messageLabel, messagePlaceholder }: Props) {
  const [status, setStatus] = useState<'idle' | 'sending' | 'ok' | 'blocked' | 'error'>('idle');
  const [note, setNote] = useState('');

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus('sending');
    const fd = new FormData(e.currentTarget);
    // The Bot Detector script injects a hidden input ct_bot_detector_event_token into every form.
    const body = Object.fromEntries(fd.entries());
    const res = await fetch('/api/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...body, form }),
    });
    const json = await res.json().catch(() => ({}));
    if (res.ok) {
      setStatus('ok');
      setNote(json.message ?? 'Sent');
    } else if (res.status === 403) {
      setStatus('blocked');
      setNote(json.message ?? 'Blocked');
    } else {
      setStatus('error');
      setNote(json.error ?? 'Something went wrong');
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4 rounded-xl border border-zinc-200 bg-white p-6 shadow-sm" data-form={form}>
      <h2 className="text-xl font-semibold">{title}</h2>
      <label className="block text-sm">
        Name
        <input name="name" required className="mt-1 w-full rounded-md border border-zinc-300 px-3 py-2" />
      </label>
      <label className="block text-sm">
        Email
        <input name="email" type="email" required className="mt-1 w-full rounded-md border border-zinc-300 px-3 py-2" />
      </label>
      <label className="block text-sm">
        {messageLabel}
        <textarea name="message" required rows={4} placeholder={messagePlaceholder} className="mt-1 w-full rounded-md border border-zinc-300 px-3 py-2" />
      </label>
      <button type="submit" disabled={status === 'sending'} className="rounded-md bg-zinc-900 px-4 py-2 text-white disabled:opacity-50">
        {status === 'sending' ? 'Sending...' : form === 'order' ? 'Request a quote' : 'Send message'}
      </button>
      {status === 'ok' && <p role="status" className="rounded-md bg-green-50 p-3 text-green-800">{note}</p>}
      {status === 'blocked' && <p role="alert" className="rounded-md bg-red-50 p-3 text-red-800">{note}</p>}
      {status === 'error' && <p role="alert" className="rounded-md bg-amber-50 p-3 text-amber-800">{note}</p>}
    </form>
  );
}
