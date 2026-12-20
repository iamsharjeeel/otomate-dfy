import { useState } from 'react'
import type { FormEvent } from 'react'
import { CONTACT_EMAIL } from '../config'

type FormState = {
  name: string
  agency: string
  email: string
  website: string
  need: string
  clientCount: string
  company: string
}

const initial: FormState = {
  name: '',
  agency: '',
  email: '',
  website: '',
  need: '',
  clientCount: '',
  company: '',
}

export function QuoteForm() {
  const [form, setForm] = useState<FormState>(initial)
  const [error, setError] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle')

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((prev) => ({ ...prev, [key]: value }))
  }

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    if (!form.name.trim() || !form.agency.trim() || !form.email.trim() || !form.need.trim()) {
      setError('Name, agency, email, and what you need are required.')
      return
    }

    setError('')
    setStatus('loading')

    try {
      const response = await fetch('/api/quote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name.trim(),
          agency: form.agency.trim(),
          email: form.email.trim(),
          website: form.website.trim(),
          need: form.need.trim(),
          clientCount: form.clientCount.trim(),
          company: form.company,
          pageUrl: typeof window !== 'undefined' ? window.location.href : '',
        }),
      })

      const data = (await response.json().catch(() => null)) as { ok?: boolean; error?: string } | null

      if (!response.ok || !data?.ok) {
        throw new Error(data?.error || 'Request failed')
      }

      setStatus('success')
      setForm(initial)
    } catch {
      setStatus('idle')
      setError(
        `Something went wrong sending the form. Email us directly at ${CONTACT_EMAIL} and we'll get back to you.`,
      )
    }
  }

  const field =
    'mt-1.5 w-full border border-rule bg-paper px-3 py-2.5 text-[16px] text-ink outline-none focus:border-accent'

  if (status === 'success') {
    return (
      <div className="border border-rule bg-wash px-5 py-6" role="status">
        <p className="font-display text-xl text-ink">Received.</p>
        <p className="mt-2 text-[1.02rem] leading-relaxed">
          Thanks. We'll reply by email with a quote. If you need to add anything, write{' '}
          <a className="font-medium text-ink underline underline-offset-2" href={`mailto:${CONTACT_EMAIL}`}>
            {CONTACT_EMAIL}
          </a>
          .
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5" noValidate>
      <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
        <label>
          Company
          <input
            tabIndex={-1}
            autoComplete="off"
            name="company"
            value={form.company}
            onChange={(e) => update('company', e.target.value)}
          />
        </label>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block text-left text-sm text-ink">
          Name
          <input className={field} name="name" autoComplete="name" value={form.name} onChange={(e) => update('name', e.target.value)} required />
        </label>
        <label className="block text-left text-sm text-ink">
          Agency
          <input className={field} name="agency" autoComplete="organization" value={form.agency} onChange={(e) => update('agency', e.target.value)} required />
        </label>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block text-left text-sm text-ink">
          Work email
          <input className={field} type="email" name="email" autoComplete="email" value={form.email} onChange={(e) => update('email', e.target.value)} required />
        </label>
        <label className="block text-left text-sm text-ink">
          Website
          <input className={field} type="url" name="website" autoComplete="url" placeholder="https://" value={form.website} onChange={(e) => update('website', e.target.value)} />
        </label>
      </div>

      <label className="block text-left text-sm text-ink">
        What you need done
        <textarea
          className={`${field} min-h-28 resize-y`}
          name="need"
          rows={4}
          value={form.need}
          onChange={(e) => update('need', e.target.value)}
          placeholder="Website installs, CRM syncs, snapshot deploys, maintenance…"
          required
        />
      </label>

      <label className="block max-w-xs text-left text-sm text-ink">
        Approx. client count
        <input className={field} name="clientCount" inputMode="numeric" value={form.clientCount} onChange={(e) => update('clientCount', e.target.value)} />
      </label>

      {error ? (
        <p className="text-sm text-red-800" role="alert">
          {error}
        </p>
      ) : null}

      <div className="flex flex-col gap-3 sm:flex-row sm:items-baseline sm:gap-5">
        <button
          type="submit"
          disabled={status === 'loading'}
          className="inline-flex items-center justify-center bg-accent px-5 py-3 text-[15px] font-semibold text-ink hover:bg-ink hover:text-white disabled:cursor-wait disabled:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          {status === 'loading' ? 'Sending…' : 'Request a quote'}
        </button>
        <p className="text-sm text-ink-muted">
          Or email{' '}
          <a className="text-ink underline underline-offset-2" href={`mailto:${CONTACT_EMAIL}`}>
            {CONTACT_EMAIL}
          </a>
        </p>
      </div>
    </form>
  )
}
