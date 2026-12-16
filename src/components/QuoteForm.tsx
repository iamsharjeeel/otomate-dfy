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
}

const initial: FormState = {
  name: '',
  agency: '',
  email: '',
  website: '',
  need: '',
  clientCount: '',
}

export function QuoteForm() {
  const [form, setForm] = useState<FormState>(initial)
  const [error, setError] = useState('')

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((prev) => ({ ...prev, [key]: value }))
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault()
    if (!form.name.trim() || !form.agency.trim() || !form.email.trim() || !form.need.trim()) {
      setError('Please fill in name, agency, email, and what you need.')
      return
    }
    setError('')

    const subject = encodeURIComponent(`DFY quote request — ${form.agency.trim()}`)
    const body = encodeURIComponent(
      [
        `Name: ${form.name.trim()}`,
        `Agency: ${form.agency.trim()}`,
        `Email: ${form.email.trim()}`,
        `Website: ${form.website.trim() || '—'}`,
        `Approx. client count: ${form.clientCount.trim() || '—'}`,
        '',
        'What we need:',
        form.need.trim(),
      ].join('\n'),
    )

    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`
  }

  const fieldClass =
    'w-full rounded-md border border-line bg-white px-3.5 py-2.5 text-[15px] text-ink outline-none transition focus:border-teal focus:ring-2 focus:ring-teal/20'

  return (
    <form onSubmit={onSubmit} className="space-y-4" noValidate>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-left">
          <span className="mb-1.5 block text-sm font-medium text-ink">Name</span>
          <input
            className={fieldClass}
            name="name"
            autoComplete="name"
            value={form.name}
            onChange={(e) => update('name', e.target.value)}
            required
          />
        </label>
        <label className="block text-left">
          <span className="mb-1.5 block text-sm font-medium text-ink">Agency</span>
          <input
            className={fieldClass}
            name="agency"
            autoComplete="organization"
            value={form.agency}
            onChange={(e) => update('agency', e.target.value)}
            required
          />
        </label>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-left">
          <span className="mb-1.5 block text-sm font-medium text-ink">Work email</span>
          <input
            className={fieldClass}
            type="email"
            name="email"
            autoComplete="email"
            value={form.email}
            onChange={(e) => update('email', e.target.value)}
            required
          />
        </label>
        <label className="block text-left">
          <span className="mb-1.5 block text-sm font-medium text-ink">Website</span>
          <input
            className={fieldClass}
            type="url"
            name="website"
            autoComplete="url"
            placeholder="https://"
            value={form.website}
            onChange={(e) => update('website', e.target.value)}
          />
        </label>
      </div>

      <label className="block text-left">
        <span className="mb-1.5 block text-sm font-medium text-ink">What you need</span>
        <textarea
          className={`${fieldClass} min-h-28 resize-y`}
          name="need"
          rows={4}
          value={form.need}
          onChange={(e) => update('need', e.target.value)}
          placeholder="e.g. white-label website installs + CRM syncs for new client onboardings"
          required
        />
      </label>

      <label className="block text-left sm:max-w-xs">
        <span className="mb-1.5 block text-sm font-medium text-ink">Approx. client count</span>
        <input
          className={fieldClass}
          name="clientCount"
          inputMode="numeric"
          placeholder="e.g. 12"
          value={form.clientCount}
          onChange={(e) => update('clientCount', e.target.value)}
        />
      </label>

      {error ? (
        <p className="text-sm text-red-700" role="alert">
          {error}
        </p>
      ) : null}

      <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center">
        <button
          type="submit"
          className="inline-flex items-center justify-center rounded-md bg-teal px-5 py-3 text-[15px] font-semibold text-white transition hover:bg-teal-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal"
        >
          Get a custom quote
        </button>
        <p className="text-sm text-slate-soft">
          Opens your email client to{' '}
          <a className="font-medium text-teal underline-offset-2 hover:underline" href={`mailto:${CONTACT_EMAIL}`}>
            {CONTACT_EMAIL}
          </a>
        </p>
      </div>
    </form>
  )
}
