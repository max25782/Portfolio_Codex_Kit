import type { CaseImage } from './alumin-media';

export const finniMedia = {
  challenge: [
    { file: "progress", width: 1000, height: 1059, title: "Player dashboard", alt: "Progress bar and mission cards", caption: "The dashboard shows progress and available missions." },
    { file: "balance", width: 1000, height: 1242, title: "Virtual balance and quick challenges", alt: "Virtual balance, quick challenge and badges", caption: "Players can see their virtual balance and choose a quick challenge." },
    { file: "breaks", width: 1000, height: 1242, title: "Break activities", alt: "Cards suggesting quiet time, reflection and movement", caption: "The game offers optional activities away from the screen." },
    { file: "season", width: 1000, height: 1242, title: "Mission roadmap", alt: "A sequence of missions with progress and completion indicators", caption: "The roadmap shows which missions are available and which come next." },
    { file: "decision", width: 1000, height: 804, title: "A spending decision", alt: "A multiple-choice scenario about spending, saving or buying materials", caption: "Players decide what to do with a virtual budget." },
    { file: "arena", width: 1000, height: 804, title: "Finni arena", alt: "Options for a negotiation round and a debate round", caption: "The arena offers practice in negotiation and explaining a choice." },
    { file: "savings", width: 1000, height: 1242, title: "Savings goal", alt: "Empty forms for setting a savings goal and proposing a task", caption: "The savings screen connects a goal with a plan." },
    { file: "daily-idea", width: 1000, height: 1242, title: "Daily idea", alt: "An illustrated daily prompt and a collection of short reading cards", caption: "The daily prompt presents a concept and asks the player to make a choice." },
    { file: "scenario-library", width: 1000, height: 1242, title: "Mission examples", alt: "Allowance and lemonade stand scenario cards", caption: "Missions give players a setting in which to practice money decisions." },
  ],
  implementation: [
    { file: "parent-area", width: 1000, height: 1242, title: "Parent area", alt: "An empty task proposal form and family sync controls", caption: "The parent area offers family sync and task proposals." },
  ],
} satisfies Record<string, CaseImage[]>;
