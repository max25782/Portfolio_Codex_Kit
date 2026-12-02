import type { ProjectCardMedia } from '@/content/projects';

export function CardIllustration({ kind }: { kind: ProjectCardMedia['illustration'] }) {
  if (kind === 'stereo') {
    return <svg viewBox="0 0 240 155" className="card-illustration">
      <rect x="5" y="20" width="230" height="115" rx="22" fill="#131b32" stroke="#929cdc" />
      {[16, 124].map((x, index) => <g key={x} transform={`translate(${x} 32)`}>
        <rect width="100" height="90" rx="13" fill="#333e5e" />
        <path d="M4 71 44 44 96 68M5 13 45 40 96 11M45 40v34" fill="none" stroke="#a6b7e6" strokeWidth="2" />
        <path d={index ? 'M23 63V39h20v24z' : 'M28 63V39h20v24z'} fill="#6584b0" />
        <path d="M60 71V45h30v26z" fill="#7382a1" />
        <circle cx={index ? 49 : 54} cy="46" r="5" fill="none" stroke="#c7e7fa" />
      </g>)}
    </svg>;
  }
  if (kind === 'services') {
    return <svg viewBox="0 0 240 160" className="card-illustration">
      <g fill="none" stroke="#5aa895" strokeWidth="2">
        <path d="M120 37v22M40 59h160M40 59v16m80-16v16m80-16v16M40 108v16m80-16v16m80-16v16M40 124h160m-80 0v12" />
      </g>
      <g fill="#173c38" stroke="#70bdab">
        <rect x="72" y="9" width="96" height="28" rx="7" />
        <rect x="7" y="75" width="66" height="33" rx="7" />
        <rect x="87" y="75" width="66" height="33" rx="7" />
        <rect x="167" y="75" width="66" height="33" rx="7" />
        <rect x="77" y="136" width="86" height="19" rx="6" />
      </g>
      <g fill="#e8fff8" textAnchor="middle" fontSize="11" fontFamily="system-ui">
        <text x="120" y="27">Warehouse app</text>
        <text x="40" y="95">Auth</text><text x="120" y="95">Warehouse</text><text x="200" y="95">Profile / Users</text>
        <text x="120" y="150">gRPC / Events</text>
      </g>
    </svg>;
  }
  return <svg viewBox="0 0 190 185" className="card-illustration">
    <rect x="25" y="4" width="140" height="177" rx="17" fill="#202037" stroke="#ab9cc8" strokeWidth="2" />
    <rect x="34" y="15" width="122" height="110" rx="10" fill="#334a46" />
    <path d="m36 105 31-40 27 5 27-42 35-1M38 42l37 23 58 44 20 1M96 16l-8 42-16 65M36 87h120" fill="none" stroke="#849988" strokeWidth="5" />
    <path d="m42 105 27-39 24 5 26-36" fill="none" stroke="#b8d7ef" strokeWidth="4" strokeLinecap="round" />
    <circle cx="119" cy="35" r="7" fill="#b8d7ef" stroke="#202037" strokeWidth="3" />
    <rect x="34" y="130" width="122" height="40" rx="9" fill="#313151" />
    <path d="m48 143 0 14 12-7z" fill="#e8d8ff" />
    <path d="M70 150h68" stroke="#a79ac3" strokeWidth="3" strokeLinecap="round" />
    <path d="M70 150h27" stroke="#eadcff" strokeWidth="3" strokeLinecap="round" />
  </svg>;
}
