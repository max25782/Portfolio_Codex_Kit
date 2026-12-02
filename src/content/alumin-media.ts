export type CaseImage = {
  file: string;
  width: number;
  height: number;
  title: string;
  alt: string;
  caption: string;
};

export const aluminMedia = {
  cad: [
    { file: '3d-configurator', width: 700, height: 482, title: '3D configurator', alt: 'A pergola model with its support frame, cross members, and roof slats visible', caption: 'A model preview from the configurator. The original Hebrew interface has been cropped around the geometry.' },
    { file: 'technical-drawing', width: 1280, height: 988, title: 'Manufacturing plan', alt: 'Dimensioned top-down CAD drawing with labeled sections, corner angles, and slat direction', caption: 'The technical plan shows how dimensions, section layout, and slat direction are represented in the manufacturing workflow.' },
  ],
  sales: [
    { file: 'deal-pipeline-redacted', width: 1280, height: 398, title: 'Deal pipeline', alt: 'Hebrew CRM board with color-coded quotation and deal stages', caption: 'The CRM groups deals by stage. The crop shows the pipeline structure with records and values removed.' },
  ],
  operations: [
    { file: 'cash-flow-navigation', width: 1188, height: 353, title: 'Cash-flow navigation', alt: 'Mobile Hebrew interface with weekly and monthly cash-flow tabs and links to checks, debts, and invoices', caption: 'The mobile web interface offers dedicated views for forecasts, expenses, debts, and invoices.' },
    { file: 'workforce-redacted', width: 1280, height: 396, title: 'Workforce administration', alt: 'Workforce toolbar and attendance table headings with employee rows removed', caption: 'A redacted view of workforce controls and attendance fields.' },
    { file: 'inventory-redacted', width: 1280, height: 398, title: 'Profile stock', alt: 'Aluminum inventory screen with aggregate panels and inventory rows obscured', caption: 'The profile stock interface supports inventory search and stock counts. The crop omits records and totals.' },
    { file: 'invoice-upload', width: 1156, height: 500, title: 'Invoice intake', alt: 'Hebrew invoice upload control with a list of supported image and PDF formats', caption: 'The upload control accepts invoices as PDFs or images for review in the finance workflow.' },
  ],
  ai: [
    { file: 'business-agent-excerpt', width: 1034, height: 196, title: 'Internal business assistant', alt: 'Hebrew excerpt listing assistant capabilities for deals, leads, offers, workers, and analytics', caption: 'An interface excerpt showing the operational areas available to the internal assistant.' },
    { file: 'ai-conversation-management', width: 1194, height: 726, title: 'Customer assistant administration', alt: 'Mobile admin navigation and conversation search controls with conversation content excluded', caption: 'A cropped admin view of the conversation search controls for human follow-up.' },
  ],
  system: [
    { file: 'dashboard', width: 1280, height: 800, title: 'AluminCRM dashboard', alt: 'Hebrew dashboard with navigation tiles for CRM, quotes, leads, analytics, and workforce management', caption: 'The responsive web dashboard brings the main business workflows together in one interface.' },
    { file: 'language-selector', width: 286, height: 66, title: 'Locale selector', alt: 'Serbian, English, Russian, and Hebrew options with Hebrew selected', caption: 'The locale switcher supports four languages, including a right-to-left Hebrew layout.' },
  ],
  marketing: [
    { file: 'media-upload', width: 1194, height: 900, title: 'Media upload workflow', alt: 'File selection and upload controls with Hebrew notes about HEIC conversion and WebP storage', caption: 'The CMS upload interface documents file handling and adds media for website publication.' },
  ],
  website: [
    { file: "company-home", width: 1600, height: 758, title: "Company homepage", alt: "Hebrew homepage over a pergola photograph with a language switcher", caption: "The Hebrew homepage introduces the company and its customer contact options." },
    { file: "company-overview", width: 1600, height: 616, title: "Company overview", alt: "Hebrew section describing the company and its approach", caption: "This section presents the company’s approach to aluminum construction." },
    { file: "company-services", width: 1600, height: 533, title: "Services", alt: "Cards for aluminum fencing, pergolas and glass railings", caption: "The services grid pairs descriptions with installation photographs." },
    { file: "company-models", width: 1600, height: 758, title: "Pergola models", alt: "Three pergola model cards with installation imagery", caption: "The model catalog presents different pergola configurations." },
    { file: "company-projects", width: 1600, height: 483, title: "Project gallery", alt: "Hebrew project gallery featuring three aluminum pergola installations", caption: "The public gallery presents completed work using project photographs." },
  ],
} satisfies Record<string, CaseImage[]>;
