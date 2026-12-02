# Design system

## Direction
Editorial engineering portfolio: restrained, high-contrast, product-led, inspired by clean technical product sites rather than copying them. Real screenshots dominate when available; diagrams show engineering thinking. Default dark with light/system option; no mandatory animation or full-screen intro. English LTR shell; Hebrew screenshots can remain RTL with English captions. No fake terminal, floating logos, stock portraits, icon grids, skill percentages or gratuitous gradients.

## Tokens (proposed)
Dark: background #0B0F16, surface #111923, raised #182230, text #F1F5F9, muted #A5B2C3, border #293647, accent #82B3FF. Light: background #FAFAFB, surface #FFFFFF, raised #F0F3F7, text #142033, muted #506078, border #D7DEE8, accent #1857B6. Validate WCAG AA contrast for actual combinations; adjust tokens if needed. Use one sans family (system or self-hosted licensed font); monospace only for code. Body 16–18px, line-height 1.6; H1 clamp(2.5rem,5vw,4.5rem), H2 clamp(1.75rem,3vw,2.6rem); no small gray body copy. 4/8px spacing rhythm; radius 8–16px; minimal shadows.

## Layout
Max content width 1200px, reading width 760px. Desktop 12-column grid, tablet 8, mobile 4. Gutters 24–32px desktop, 16–20px mobile. Header: name/wordmark, Work, Playgrounds (only when available or honestly labelled), Experience, About, Contact, theme switch. Mobile menu accessible with focus return. Hero: left text, right optional real product preview; if no media, use a restrained typed architecture graphic. Main feature: AluminCRM large case card with engineering workflow and 8 months / 2 AI agents / 4 languages; optional ₪3M+ only once approved and labelled business income tracked, not SaaS revenue. Secondary case grid: 2 columns desktop, one mobile. Contact CTA at end.

## Case layout
Breadcrumb, category, title, one-sentence summary, role, timeline/status, key stack, approved link actions. Large media or real conceptual diagram labelled as such. Narrative: challenge, my contribution, system design, technical highlights, evidence/results, tradeoffs/limitations, related work. For AluminCRM use anchor navigation and grouped capability sections: sales & CPQ, CAD & manufacturing, ERP/finance, AI, cloud/security, marketing integrations. Avoid 18 equal cards. Every image has alt text and caption; lightbox optional, keyboard accessible, no autoplay.

## Interaction
Use CSS transitions 150–250ms; Motion only where useful. Respect prefers-reduced-motion. Focus rings, 44px touch targets, skip link, visible current route, keyboard menu and media dialogs. Avoid scroll hijacking and hover-only actions. Reserve media aspect ratio to prevent layout shift. Theme follows system initially and stores preference locally without flashing.

## Mobile
Test at 360, 390, 768, 1024 and 1440px. No horizontal scrolling except explicitly scrollable code/diagram region. CTA wraps, tables become readable stacks where appropriate. Interactive demos lazy-load and have textual fallback.
