import { CONTACT_EMAIL, SITE_URL } from './config'
import { HeroVisual } from './components/HeroVisual'
import { QuoteForm } from './components/QuoteForm'

const services = [
  {
    title: 'Client website implementation',
    body: 'With client-authorized collaborator access on WordPress, Webflow, Wix, Shopify, Squarespace, Framer, or custom HTML/React. We install HighLevel chat and AI widgets, popups, tracking, form capture and field mapping, plus analytics tags—then QA on mobile and desktop, verify data lands in the right HighLevel sub-account, and handle rollback and maintenance.',
  },
  {
    title: 'CRM / PMS and integrations',
    body: 'We set up API access via delegated access, coordinate with vendors, configure HighLevel marketplace connectors, one-way and two-way syncs, and custom API or webhook integrations. Field mapping, initial and recurring sync testing, and ongoing maintenance included. Your client only approves access and consent.',
  },
  {
    title: 'Workflows, snapshots, and AI agents',
    body: 'Deploy and customize agency snapshots and workflows. Configure Conversation AI and Voice AI agents. Assist with A2P registration paperwork and setup steps—executed by us, not handed back as homework.',
  },
  {
    title: 'Scale and maintenance',
    body: 'Shared connector and integration updates rolled across many clients. Monitoring, retries, failure handling, reconnections, and expired-credential recovery so your delivery stays consistent as you grow.',
  },
  {
    title: 'Async, fully white-label delivery',
    body: 'Your onboarding workflow can open a ticket via form, webhook, or email. We return status, completion notes, and written QA reports. Email and tickets only—no Zoom or Slack required. Work ships under your brand.',
  },
]

const steps = [
  {
    n: '01',
    title: 'Ticket in',
    body: 'Agency onboarding creates a request by form, webhook, or email with access details and the standardized task.',
  },
  {
    n: '02',
    title: 'We execute',
    body: 'Our team does the technical work under your brand—sites, connectors, workflows, agents, and verification.',
  },
  {
    n: '03',
    title: 'QA report out',
    body: 'You get written status, completion notes, and a QA report. Ready for the next ticket when you are.',
  },
]

const models = [
  {
    title: 'Per-task / per-client setup',
    body: 'Scoped implementation for a single client or discrete task—ideal when volume varies or you are validating the model.',
  },
  {
    title: 'Ongoing maintenance',
    body: 'Recurring coverage for sync health, connector updates, credential renewals, and small follow-on changes.',
  },
  {
    title: 'Monthly pooled plan',
    body: 'A monthly allotment of included hours across your book of clients—best when onboarding is steady and predictable.',
  },
]

const faqs = [
  {
    q: 'Is this training or guided onboarding?',
    a: 'No. otomate DFY is execution-only. We implement the work ourselves under your brand. We do not sell training, marketing services, or sales calls.',
  },
  {
    q: 'Will clients see otomate?',
    a: 'No. Delivery is white-label. Tickets, status, and QA reports are written for your agency to own the relationship.',
  },
  {
    q: 'How do we hand off work?',
    a: 'Async only. Create a ticket via form, webhook, or email. We reply with status and written QA—no Zoom or Slack required.',
  },
  {
    q: 'What platforms do you touch?',
    a: 'Client sites (WordPress, Webflow, Wix, Shopify, Squarespace, Framer, custom HTML/React), HighLevel sub-accounts, marketplace connectors, custom APIs/webhooks, workflows, snapshots, and Conversation AI / Voice AI agents.',
  },
  {
    q: 'How does access and security work?',
    a: 'Least-privilege delegated access and collaborator invites. We do not ask for passwords or API keys over plain email. NDA and DPA are available on request.',
  },
  {
    q: 'Do you publish fixed prices?',
    a: 'No. Engagement depends on volume, platforms, and whether you need setup, maintenance, or a pooled monthly plan. Request a custom quote and we will scope it with you.',
  },
]

function SectionHeading({
  eyebrow,
  title,
  lead,
}: {
  eyebrow?: string
  title: string
  lead: string
}) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      {eyebrow ? (
        <p className="mb-3 font-display text-xs font-semibold tracking-[0.14em] text-teal uppercase">{eyebrow}</p>
      ) : null}
      <h2 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">{title}</h2>
      <p className="mt-4 text-lg leading-relaxed text-slate">{lead}</p>
    </div>
  )
}

export default function App() {
  return (
    <div className="overflow-x-hidden">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-white focus:px-3 focus:py-2 focus:text-ink focus:shadow"
      >
        Skip to content
      </a>

      <header className="absolute inset-x-0 top-0 z-20">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5 sm:px-8">
          <a href="#top" className="group flex items-baseline gap-2" id="top" aria-label="otomate, a CtrlDone product">
            <span className="font-display text-xl font-semibold tracking-tight text-ink">otomate</span>
            <span className="text-[11px] font-medium tracking-wide text-slate-soft">by CtrlDone</span>
          </a>
          <nav className="hidden items-center gap-8 text-sm font-medium text-slate md:flex" aria-label="Primary">
            <a className="transition hover:text-ink" href="#services">
              Services
            </a>
            <a className="transition hover:text-ink" href="#how">
              How it works
            </a>
            <a className="transition hover:text-ink" href="#engagement">
              Engagement
            </a>
            <a className="transition hover:text-ink" href="#faq">
              FAQ
            </a>
          </nav>
          <a
            href="#quote"
            className="rounded-md bg-ink px-3.5 py-2 text-sm font-semibold text-white transition hover:bg-ink-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
          >
            Get a quote
          </a>
        </div>
      </header>

      <main id="main">
        <section className="relative min-h-[100svh] bg-atmosphere">
          <div className="pointer-events-none absolute inset-0 bg-grid opacity-70" aria-hidden="true" />
          <div className="relative mx-auto grid min-h-[100svh] max-w-6xl items-center gap-10 px-5 pt-28 pb-16 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8 lg:pt-24 lg:pb-20">
            <div>
              <p className="animate-rise font-display text-4xl font-semibold tracking-tight text-ink sm:text-5xl lg:text-6xl">
                otomate
              </p>
              <h1 className="animate-rise-delay mt-5 max-w-xl font-display text-2xl leading-snug font-semibold tracking-tight text-ink sm:text-3xl lg:text-[2.15rem] lg:leading-snug">
                Done-for-you, white-label HighLevel implementation for agencies
              </h1>
              <p className="animate-rise-delay-2 mt-5 max-w-lg text-lg leading-relaxed text-slate">
                A recurring technical team that executes your standardized website, CRM, workflow, and AI agent work under your brand—ticket in, QA report out.
              </p>
              <div className="animate-rise-delay-2 mt-8 flex flex-wrap gap-3">
                <a
                  href="#quote"
                  className="inline-flex items-center justify-center rounded-md bg-teal px-5 py-3 text-[15px] font-semibold text-white transition hover:bg-teal-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal"
                >
                  Get a custom quote
                </a>
                <a
                  href="#how"
                  className="inline-flex items-center justify-center rounded-md border border-line bg-white/70 px-5 py-3 text-[15px] font-semibold text-ink transition hover:border-slate-soft/40 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                >
                  See how it works
                </a>
              </div>
            </div>
            <div className="animate-rise-delay relative -mx-2 min-h-[280px] sm:mx-0 sm:min-h-[360px] lg:min-h-[480px]">
              <HeroVisual />
            </div>
          </div>
        </section>

        <section id="audience" className="border-t border-line bg-white px-5 py-20 sm:px-8 sm:py-24">
          <div className="mx-auto max-w-6xl">
            <SectionHeading
              eyebrow="Who it’s for"
              title="Agencies that build. We implement."
              lead="Built for HighLevel agencies—especially AI automation shops serving dental clinics, medspas, and other local businesses—that already own their snapshots, workflows, and AI agents, and need a reliable team to run the technical installs."
            />
            <ul className="mx-auto mt-12 grid max-w-4xl gap-6 sm:grid-cols-3">
              {[
                'You sell the strategy and systems; you need execution capacity that stays invisible to the client.',
                'You want recurring, standardized tasks—not one-off freelancers reinventing the process.',
                'You prefer async tickets over meetings, training programs, or marketing retainers.',
              ].map((item) => (
                <li key={item} className="border-t border-teal/30 pt-4 text-[15px] leading-relaxed text-slate">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="services" className="border-t border-line bg-mist px-5 py-20 sm:px-8 sm:py-24">
          <div className="mx-auto max-w-6xl">
            <SectionHeading
              eyebrow="What we implement"
              title="Technical work we do ourselves"
              lead="We execute under your brand. We do not hand over code dumps, DIY checklists, or “here’s how you finish it” instructions."
            />
            <ol className="mx-auto mt-14 max-w-3xl space-y-10">
              {services.map((service, i) => (
                <li key={service.title} className="grid gap-3 sm:grid-cols-[3rem_1fr] sm:gap-6">
                  <span className="font-display text-sm font-semibold tracking-wider text-teal">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <h3 className="font-display text-xl font-semibold text-ink">{service.title}</h3>
                    <p className="mt-2 leading-relaxed text-slate">{service.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="how" className="border-t border-line bg-white px-5 py-20 sm:px-8 sm:py-24">
          <div className="mx-auto max-w-6xl">
            <SectionHeading
              eyebrow="How it works"
              title="Ticket in. Work done. QA report out."
              lead="Designed to plug into the agency onboarding workflow you already run—without adding Zoom calls or Slack channels."
            />
            <ol className="mx-auto mt-14 grid max-w-5xl gap-10 md:grid-cols-3">
              {steps.map((step) => (
                <li key={step.n}>
                  <p className="font-display text-sm font-semibold tracking-[0.12em] text-teal">{step.n}</p>
                  <h3 className="mt-3 font-display text-xl font-semibold text-ink">{step.title}</h3>
                  <p className="mt-2 leading-relaxed text-slate">{step.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="engagement" className="border-t border-line bg-ink px-5 py-20 text-white sm:px-8 sm:py-24">
          <div className="mx-auto max-w-6xl">
            <div className="mx-auto max-w-2xl text-center">
              <p className="mb-3 font-display text-xs font-semibold tracking-[0.14em] text-teal-bright uppercase">
                Engagement models
              </p>
              <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
                Flexible coverage. Custom quotes.
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-white/70">
                No fixed public prices—scope depends on volume, platforms, and how steady your onboarding is.
              </p>
            </div>
            <ul className="mx-auto mt-14 grid max-w-5xl gap-8 md:grid-cols-3">
              {models.map((model) => (
                <li key={model.title} className="border-t border-white/15 pt-5">
                  <h3 className="font-display text-lg font-semibold">{model.title}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-white/65">{model.body}</p>
                </li>
              ))}
            </ul>
            <div className="mt-12 text-center">
              <a
                href="#quote"
                className="inline-flex items-center justify-center rounded-md bg-teal-bright px-5 py-3 text-[15px] font-semibold text-ink transition hover:bg-teal focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-bright"
              >
                Get a custom quote
              </a>
            </div>
          </div>
        </section>

        <section id="security" className="border-t border-line bg-mist px-5 py-20 sm:px-8 sm:py-24">
          <div className="mx-auto max-w-6xl">
            <SectionHeading
              eyebrow="Security & access"
              title="Least privilege. Clear boundaries."
              lead="We keep access practical and honest—no inflated compliance claims."
            />
            <ul className="mx-auto mt-12 grid max-w-4xl gap-6 sm:grid-cols-3">
              {[
                {
                  t: 'Delegated access',
                  d: 'Collaborator invites and least-privilege roles wherever the platform allows. Your client approves access and consent.',
                },
                {
                  t: 'No secrets over email',
                  d: 'We do not collect passwords or API keys via plain email. Prefer platform invites, vaults, or secure handoff channels you designate.',
                },
                {
                  t: 'NDA / DPA on request',
                  d: 'Paperwork available when your process requires it. We do not claim HIPAA, BAA, or certifications we cannot substantiate.',
                },
              ].map((item) => (
                <li key={item.t} className="border-t border-line pt-4">
                  <h3 className="font-display text-lg font-semibold text-ink">{item.t}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-slate">{item.d}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="faq" className="border-t border-line bg-white px-5 py-20 sm:px-8 sm:py-24">
          <div className="mx-auto max-w-3xl">
            <SectionHeading eyebrow="FAQ" title="Straight answers" lead="What agencies usually ask before scoping a DFY engagement." />
            <div className="mt-12 divide-y divide-line border-y border-line">
              {faqs.map((faq) => (
                <details key={faq.q} className="group py-5">
                  <summary className="cursor-pointer list-none font-display text-lg font-semibold text-ink marker:content-none [&::-webkit-details-marker]:hidden">
                    <span className="flex items-start justify-between gap-4">
                      {faq.q}
                      <span className="mt-1 text-teal transition group-open:rotate-45" aria-hidden="true">
                        +
                      </span>
                    </span>
                  </summary>
                  <p className="mt-3 pr-8 leading-relaxed text-slate">{faq.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section id="quote" className="border-t border-line bg-atmosphere px-5 py-20 sm:px-8 sm:py-24">
          <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
            <div>
              <p className="mb-3 font-display text-xs font-semibold tracking-[0.14em] text-teal uppercase">
                Next step
              </p>
              <h2 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
                Tell us what you need implemented
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-slate">
                Share a short brief. We’ll reply with a custom quote for setup, maintenance, or a monthly pooled plan.
              </p>
              <p className="mt-6 text-sm text-slate-soft">
                Prefer email directly?{' '}
                <a className="font-medium text-teal underline-offset-2 hover:underline" href={`mailto:${CONTACT_EMAIL}`}>
                  {CONTACT_EMAIL}
                </a>
              </p>
            </div>
            <div className="rounded-xl border border-line bg-white/90 p-6 sm:p-8">
              <QuoteForm />
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-line bg-white px-5 py-10 sm:px-8">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="flex items-baseline gap-2">
              <p className="font-display text-lg font-semibold text-ink">otomate</p>
              <p className="text-[11px] font-medium tracking-wide text-slate-soft">A CtrlDone product</p>
            </div>
            <p className="mt-1 text-sm text-slate-soft">otomate, a CtrlDone company</p>
            <p className="mt-3 text-sm text-slate">
              <a className="underline-offset-2 hover:underline" href={SITE_URL} rel="noopener noreferrer">
                otomate.biz
              </a>
              {' · '}
              <a className="underline-offset-2 hover:underline" href={`mailto:${CONTACT_EMAIL}`}>
                {CONTACT_EMAIL}
              </a>
            </p>
          </div>
          <p className="text-sm text-slate-soft">— The otomate team</p>
        </div>
      </footer>
    </div>
  )
}
