export function TicketSnippet() {
  return (
    <figure className="border border-rule bg-wash" aria-label="Example ticket and QA report">
      <figcaption className="border-b border-rule px-4 py-2.5 text-xs tracking-wide text-ink-muted uppercase">
        Example · ticket → QA report
      </figcaption>
      <div className="grid md:grid-cols-2">
        <div className="border-b border-rule p-5 md:border-r md:border-b-0">
          <p className="font-mono text-[12px] text-ink-muted">TICKET · WL-1842</p>
          <p className="mt-3 font-display text-xl text-ink">New client site install</p>
          <dl className="mt-4 space-y-2 text-sm">
            <div className="flex gap-3">
              <dt className="w-24 shrink-0 text-ink-muted">From</dt>
              <dd className="text-ink">Agency onboarding form</dd>
            </div>
            <div className="flex gap-3">
              <dt className="w-24 shrink-0 text-ink-muted">Platform</dt>
              <dd className="text-ink">Webflow + HighLevel</dd>
            </div>
            <div className="flex gap-3">
              <dt className="w-24 shrink-0 text-ink-muted">Access</dt>
              <dd className="text-ink">Collaborator invite accepted</dd>
            </div>
            <div className="flex gap-3">
              <dt className="w-24 shrink-0 text-ink-muted">Task</dt>
              <dd className="text-ink">Chat widget, form map, GA4, sub-account check</dd>
            </div>
          </dl>
        </div>
        <div className="p-5">
          <p className="font-mono text-[12px] text-ink-muted">QA REPORT · same day</p>
          <ul className="mt-3 space-y-2.5 text-sm text-ink">
            <li className="border-b border-rule pb-2">Widget loads on mobile and desktop</li>
            <li className="border-b border-rule pb-2">Form fields map to HighLevel contacts</li>
            <li className="border-b border-rule pb-2">Test lead landed in correct sub-account</li>
            <li className="border-b border-rule pb-2">GA4 pageview + conversion event firing</li>
            <li>Rollback notes attached; credentials unchanged</li>
          </ul>
          <p className="mt-5 text-sm text-ink-muted">Status: complete · sent to agency inbox</p>
        </div>
      </div>
    </figure>
  )
}
