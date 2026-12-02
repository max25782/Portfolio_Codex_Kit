import type { CaseImage } from './alumin-media';

export const dianaMedia = {
  challenge: [
    { file: "homepage", width: 1600, height: 824, title: "Homepage", alt: "Diana Myuri homepage with introductory typography and selected project cards", caption: "The public homepage introduces the services and leads into the project portfolio." },
    { file: "brand-storytelling", width: 1600, height: 806, title: "Brand storytelling", alt: "Service descriptions displayed beside editorial project thumbnails", caption: "The services page pairs descriptions with selected projects from the portfolio." },
    { file: "content-and-production", width: 1600, height: 824, title: "Content and production", alt: "Content creation and production sections with rows of project thumbnails", caption: "The same editorial layout presents two different service categories." },
  ],
  implementation: [
    { file: "work-index", width: 1600, height: 824, title: "All Work index", alt: "Project index with client, services and industry columns", caption: "The All Work view organizes projects by client, services and industry." },
    { file: "about", width: 1600, height: 824, title: "About page", alt: "About page with a biography, capabilities sidebar and editorial photography", caption: "The About page combines a career narrative with a structured capabilities sidebar." },
  ],
} satisfies Record<string, CaseImage[]>;
