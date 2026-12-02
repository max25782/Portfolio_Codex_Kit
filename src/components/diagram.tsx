export function Diagram({ steps, caption, compact = false }: { steps: string[]; caption: string; compact?: boolean }) {
  return <figure className={compact ? 'diagram compact' : 'diagram'}>
    <svg className="diagram-grid" aria-hidden="true" width="100%" height="100%">
      <defs><pattern id={compact ? 'hero-grid' : 'case-grid'} width="24" height="24" patternUnits="userSpaceOnUse">
        <path d="M 24 0 L 0 0 0 24" fill="none" stroke="currentColor" strokeWidth="1" />
      </pattern></defs>
      <rect width="100%" height="100%" fill={compact ? 'url(#hero-grid)' : 'url(#case-grid)'} />
    </svg>
    <ol aria-label="Workflow steps">
      {steps.map((step, index) => <li key={step}><span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>{step}</li>)}
    </ol>
    <figcaption>{caption}</figcaption>
  </figure>;
}
