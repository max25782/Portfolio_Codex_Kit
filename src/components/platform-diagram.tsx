const layers = [
  ['Applications', 'Next.js CRM & route handlers', 'Landing & company sites', 'NestJS profiles API & store'],
  ['Shared packages', 'Geometry & drawing', '3D preview & plan editor', 'Shared types'],
  ['Data & integrations', 'Supabase PostgreSQL & RLS', 'S3 media & Redis', 'Bedrock & Gemini assistants'],
];

export function PlatformDiagram() {
  return <figure className="diagram platform-diagram">
    <figcaption>Conceptual software architecture based on the reviewed monorepo. The diagram describes code organization and integration boundaries.</figcaption>
    <dl>{layers.map(([layer, ...items]) => <div key={layer}>
      <dt>{layer}</dt>
      <dd><ul>{items.map((item) => <li key={item}>{item}</li>)}</ul></dd>
    </div>)}</dl>
  </figure>;
}
