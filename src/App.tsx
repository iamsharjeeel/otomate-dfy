import { CONTACT_EMAIL, SITE_URL } from './config'
import { QuoteForm } from './components/QuoteForm'
import { TicketSnippet } from './components/TicketSnippet'
import { WorkflowDiagram } from './components/WorkflowDiagram'

const services = [
  {
    name: 'Client websites',
    detail:
      'WordPress, Webflow, Wix, Shopify, Squarespace, Framer, custom HTML/React. Client-authorized collaborator access only. We install HighLevel chat/AI widgets, popups, tracking, form capture and field mapping, analytics tags. Mobile and desktop QA. Confirm data hits the right HighLevel sub-account. Rollback and maintenance when needed.',
  },
  {
    name: 'CRM / PMS integrations',
    detail:
      'Delegated API access. Vendor coordination. HighLevel marketplace connectors. One-way and two-way syncs. Custom API and webhook work. Field mapping. Initial sync test, recurring checks, ongoing maintenance. The client only approves access and consent.',
  },
  {
    name: 'Workflows, snapshots, AI agents',
    detail:
      'Deploy and customize your agency snapshots and workflows. Set up Conversation AI and Voice AI agents. Help with A2P registration steps. We do the work. We do not send you a DIY checklist.',
  },
  {
    name: 'Scale and maintenance',
    detail:
      'Shared connector updates rolled across many clients. Monitoring, retries, failure handling, reconnections, expired credentials.',
  },
]

export default function App() {
  return (
    <div>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:bg-paper focus:px-3 focus:py-2 focus:text-ink focus:ring-2 focus:ring-accent"
      >
        Skip to content
      </a>

      <header className="border-b border-rule">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
          <a href="#top" id="top" className="flex items-center gap-2.5" aria-label="otomate, a CtrlDone product">
            <img src="/otomate-logo.png" alt="otomate" className="h-7 w-auto sm:h-8" width={152} height={32} />
            <span className="text-[11px] tracking-wide text-ink-muted">by CtrlDone</span>
          </a>
          <nav className="hidden gap-6 text-sm text-ink-muted sm:flex" aria-label="Primary">
            <a className="hover:text-ink" href="#work">
              Work
            </a>
            <a className="hover:text-ink" href="#tickets">
              Tickets
            </a>
            <a className="hover:text-ink" href="#quote">
              Quote
            </a>
          </nav>
          <a href="#quote" className="text-sm font-semibold text-ink hover:text-accent">
            Request a quote
          </a>
        </div>
      </header>

      <main id="main">
        <section className="border-b border-rule">
          <div className="mx-auto grid max-w-5xl items-start gap-10 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
            <div>
              <h1 className="max-w-xl font-display text-[1.75rem] leading-snug text-ink sm:text-[2.05rem]">
                White-label HighLevel implementation for agencies that already build their own systems.
              </h1>
              <p className="mt-5 max-w-lg text-[1.05rem] leading-relaxed">
                We are a done-for-you technical team. You open a ticket. We install, configure, and QA under your brand. You get a written report back. No training. No marketing services. No sales calls.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
                <a
                  href="#quote"
                  className="inline-flex bg-accent px-5 py-3 text-[15px] font-semibold text-ink hover:bg-ink hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  Request a quote
                </a>
                <a href="#tickets" className="text-[15px] font-semibold text-ink underline underline-offset-4">
                  See a ticket example
                </a>
              </div>
              <div className="mt-8 max-w-lg border-t border-rule pt-5 text-sm leading-relaxed">
                <p className="text-ink">For HighLevel agencies. Especially shops serving dental clinics, medspas, and other local businesses.</p>
                <p className="mt-3">
                  You own the snapshots, workflows, and AI agents. We run the recurring technical installs so your clients never see us.
                </p>
              </div>
            </div>
            <WorkflowDiagram />
          </div>
        </section>

        <section className="border-b border-rule bg-wash">
          <div className="mx-auto max-w-5xl px-5 py-14 sm:px-8 sm:py-16">
            <h2 className="font-display text-2xl text-ink sm:text-3xl">What we need from you</h2>
            <ol className="mt-8 max-w-2xl space-y-4 text-[1.02rem]">
              <li className="grid grid-cols-[2rem_1fr] gap-3">
                <span className="font-mono text-sm text-accent">1</span>
                <span>A clear task (site install, sync, snapshot deploy, agent setup, maintenance).</span>
              </li>
              <li className="grid grid-cols-[2rem_1fr] gap-3">
                <span className="font-mono text-sm text-accent">2</span>
                <span>Client-authorized access: collaborator invite, delegated API, or marketplace connector. Not passwords in email.</span>
              </li>
              <li className="grid grid-cols-[2rem_1fr] gap-3">
                <span className="font-mono text-sm text-accent">3</span>
                <span>Where the ticket should arrive: form, webhook, or email from your onboarding flow.</span>
              </li>
            </ol>
          </div>
        </section>

        <section id="work" className="border-b border-rule">
          <div className="mx-auto max-w-5xl px-5 py-14 sm:px-8 sm:py-16">
            <div className="max-w-2xl">
              <h2 className="font-display text-2xl text-ink sm:text-3xl">What we implement</h2>
              <p className="mt-3">We execute. We do not hand back unfinished setup instructions.</p>
            </div>

            <div className="mt-10 overflow-x-auto">
              <table className="w-full min-w-[36rem] border-t border-rule text-left text-[15px]">
                <thead>
                  <tr className="border-b border-rule">
                    <th className="w-[32%] py-3 pr-6 font-semibold text-ink">Service</th>
                    <th className="py-3 font-semibold text-ink">Scope</th>
                  </tr>
                </thead>
                <tbody>
                  {services.map((row) => (
                    <tr key={row.name} className="border-b border-rule align-top">
                      <td className="py-4 pr-6 font-medium text-ink">{row.name}</td>
                      <td className="py-4 leading-relaxed">{row.detail}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="mt-8 max-w-2xl text-sm">
              Delivery is white-label and async. Email and tickets only. No Zoom or Slack required unless you ask for it.
            </p>
          </div>
        </section>

        <section id="tickets" className="border-b border-rule">
          <div className="mx-auto max-w-5xl px-5 py-14 sm:px-8 sm:py-16">
            <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
              <div>
                <h2 className="font-display text-2xl text-ink sm:text-3xl">How a ticket moves</h2>
                <ol className="mt-8 space-y-6">
                  <li>
                    <p className="font-mono text-xs tracking-wide text-accent">01 · In</p>
                    <p className="mt-1 text-ink">Your onboarding creates a ticket with the task and access details.</p>
                  </li>
                  <li>
                    <p className="font-mono text-xs tracking-wide text-accent">02 · Work</p>
                    <p className="mt-1 text-ink">We do the install or configuration under your brand.</p>
                  </li>
                  <li>
                    <p className="font-mono text-xs tracking-wide text-accent">03 · Out</p>
                    <p className="mt-1 text-ink">You get status, completion notes, and a written QA report.</p>
                  </li>
                </ol>

                <div className="mt-10 border-t border-rule pt-8">
                  <h3 className="font-display text-xl text-ink">Access and security</h3>
                  <ul className="mt-4 space-y-2 text-sm">
                    <li>Least-privilege delegated access and collaborator roles.</li>
                    <li>No passwords or API keys over plain email.</li>
                    <li>NDA and DPA available on request.</li>
                    <li>We do not claim HIPAA, BAA, certifications, or 24/7 coverage.</li>
                  </ul>
                </div>
              </div>

              <TicketSnippet />
            </div>
          </div>
        </section>

        <section className="border-b border-rule bg-wash">
          <div className="mx-auto max-w-5xl px-5 py-14 sm:px-8 sm:py-16">
            <h2 className="font-display text-2xl text-ink sm:text-3xl">Engagement</h2>
            <p className="mt-3 max-w-xl">No public price list. Quote depends on volume and which platforms you use.</p>
            <ul className="mt-8 max-w-2xl divide-y divide-rule border-y border-rule">
              <li className="grid gap-1 py-4 sm:grid-cols-[14rem_1fr] sm:gap-6">
                <span className="font-medium text-ink">Per-task / per-client setup</span>
                <span>One client or one discrete job.</span>
              </li>
              <li className="grid gap-1 py-4 sm:grid-cols-[14rem_1fr] sm:gap-6">
                <span className="font-medium text-ink">Ongoing maintenance</span>
                <span>Sync health, connector updates, credential renewals, small follow-ons.</span>
              </li>
              <li className="grid gap-1 py-4 sm:grid-cols-[14rem_1fr] sm:gap-6">
                <span className="font-medium text-ink">Monthly pooled hours</span>
                <span>Included hours across your book when onboarding is steady.</span>
              </li>
            </ul>
          </div>
        </section>

        <section id="quote" className="border-b border-rule">
          <div className="mx-auto grid max-w-5xl gap-10 px-5 py-14 sm:px-8 sm:py-16 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
            <div>
              <h2 className="font-display text-2xl text-ink sm:text-3xl">Request a quote</h2>
              <p className="mt-3">
                Tell us what you need implemented and roughly how many clients. The form emails us. We reply from there.
              </p>
              <p className="mt-6 text-sm">
                Prefer to write directly?{' '}
                <a className="font-medium text-ink underline underline-offset-2" href={`mailto:${CONTACT_EMAIL}`}>
                  {CONTACT_EMAIL}
                </a>
              </p>
            </div>
            <QuoteForm />
          </div>
        </section>
      </main>

      <footer className="bg-ink text-white">
        <div className="mx-auto flex max-w-5xl flex-col gap-6 px-5 py-10 sm:flex-row sm:items-end sm:justify-between sm:px-8">
          <div>
            <div className="flex items-center gap-2.5">
              <img src="/otomate-logo.png" alt="otomate" className="h-7 w-auto" width={133} height={28} />
              <p className="text-[11px] tracking-wide text-white/55">A CtrlDone product</p>
            </div>
            <p className="mt-2 text-sm text-white/55">otomate, a CtrlDone company</p>
            <p className="mt-4 text-sm text-white/75">
              <a className="underline underline-offset-2 hover:text-white" href={SITE_URL} rel="noopener noreferrer">
                otomate.biz
              </a>
              {' · '}
              <a className="underline underline-offset-2 hover:text-white" href={`mailto:${CONTACT_EMAIL}`}>
                {CONTACT_EMAIL}
              </a>
            </p>
          </div>
          <p className="text-sm text-white/55">The otomate team</p>
        </div>
      </footer>
    </div>
  )
}
