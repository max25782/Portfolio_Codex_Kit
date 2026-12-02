import type { CaseImage } from './alumin-media';

export const aduMedia = {
  challenge: [
    {
      "file": "catalog",
      "width": 1600,
      "height": 824,
      "title": "Property catalog",
      "alt": "Property cards displayed below collection tabs and filters",
      "caption": "The catalog organizes models by collection and shows comparison and detail controls."
    },
    {
      "file": "tour-preview",
      "width": 1600,
      "height": 824,
      "title": "Virtual tour preview",
      "alt": "Exterior rendering of The Vista below the virtual tour and floor plan tabs",
      "caption": "A static screenshot of the tour entry screen for The Vista."
    }
  ],
  implementation: [
    {
      "file": "panorama-entry",
      "width": 1600,
      "height": 824,
      "title": "Entry panorama",
      "alt": "Living room panorama facing the kitchen, with navigation markers over the scene",
      "caption": "The entry view shows markers for moving between rooms."
    },
    {
      "file": "panorama-guest",
      "width": 1600,
      "height": 824,
      "title": "Guest panorama",
      "alt": "Panorama facing the stairs and seating area, with door and bedroom markers",
      "caption": "A second viewpoint shows how the markers change with the selected scene."
    }
  ],
} satisfies Record<string, CaseImage[]>;
