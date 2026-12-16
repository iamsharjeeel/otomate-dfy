export function WorkflowDiagram() {
  return (
    <figure className="border border-rule bg-paper" aria-label="Example HighLevel workflow diagram">
      <figcaption className="border-b border-rule px-4 py-2.5 text-xs tracking-wide text-ink-muted uppercase">
        Example · agency snapshot workflow
      </figcaption>
      <div className="p-5 sm:p-6">
        <svg
          viewBox="0 0 360 340"
          className="h-auto w-full"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          role="presentation"
          aria-hidden="true"
        >
          <path d="M180 54v28M180 122v28M180 190v28" stroke="#d8dce3" strokeWidth="1.5" />

          <rect x="88" y="16" width="184" height="38" stroke="#121417" strokeWidth="1.25" fill="#ffffff" />
          <circle cx="108" cy="35" r="6" stroke="#1f5c4d" strokeWidth="1.25" fill="#ffffff" />
          <circle cx="108" cy="35" r="2.5" fill="#1f5c4d" />
          <text x="124" y="31" fill="#121417" fontSize="12" fontFamily="Source Sans 3, sans-serif" fontWeight="600">
            Trigger
          </text>
          <text x="124" y="46" fill="#3d4450" fontSize="10" fontFamily="Source Sans 3, sans-serif">
            Form submitted
          </text>
          <path d="M252 29.5l4 4 8-9" stroke="#1f5c4d" strokeWidth="1.5" strokeLinecap="square" />

          <rect x="88" y="84" width="184" height="38" stroke="#121417" strokeWidth="1.25" fill="#ffffff" />
          <rect x="102" y="96" width="12" height="14" stroke="#1f5c4d" strokeWidth="1.25" fill="#ffffff" />
          <path d="M105 103h6M105 107h4" stroke="#1f5c4d" strokeWidth="1.1" />
          <text x="124" y="99" fill="#121417" fontSize="12" fontFamily="Source Sans 3, sans-serif" fontWeight="600">
            Send SMS
          </text>
          <text x="124" y="114" fill="#3d4450" fontSize="10" fontFamily="Source Sans 3, sans-serif">
            Confirmation text
          </text>
          <path d="M252 97.5l4 4 8-9" stroke="#1f5c4d" strokeWidth="1.5" strokeLinecap="square" />

          <rect x="88" y="152" width="184" height="38" stroke="#121417" strokeWidth="1.25" fill="#ffffff" />
          <circle cx="108" cy="171" r="7" stroke="#1f5c4d" strokeWidth="1.25" fill="#ffffff" />
          <path d="M108 167v4.5l3 2" stroke="#1f5c4d" strokeWidth="1.25" strokeLinecap="square" />
          <text x="124" y="167" fill="#121417" fontSize="12" fontFamily="Source Sans 3, sans-serif" fontWeight="600">
            Wait
          </text>
          <text x="124" y="182" fill="#3d4450" fontSize="10" fontFamily="Source Sans 3, sans-serif">
            15 minutes
          </text>
          <path d="M252 165.5l4 4 8-9" stroke="#1f5c4d" strokeWidth="1.5" strokeLinecap="square" />

          <rect x="88" y="220" width="184" height="38" stroke="#121417" strokeWidth="1.25" fill="#f4f5f7" />
          <rect x="102" y="232" width="12" height="12" stroke="#1f5c4d" strokeWidth="1.25" fill="#ffffff" />
          <path d="M105 238h6" stroke="#1f5c4d" strokeWidth="1.25" />
          <text x="124" y="235" fill="#121417" fontSize="12" fontFamily="Source Sans 3, sans-serif" fontWeight="600">
            Add tag
          </text>
          <text x="124" y="250" fill="#3d4450" fontSize="10" fontFamily="Source Sans 3, sans-serif">
            lead · contacted
          </text>
          <path d="M252 233.5l4 4 8-9" stroke="#1f5c4d" strokeWidth="1.5" strokeLinecap="square" />

          <line x1="88" y1="286" x2="272" y2="286" stroke="#d8dce3" strokeWidth="1" />
          <text x="88" y="310" fill="#3d4450" fontSize="11" fontFamily="Source Sans 3, sans-serif">
            Deployed under your brand · QA checked
          </text>
        </svg>
      </div>
    </figure>
  )
}
