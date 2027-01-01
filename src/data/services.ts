export interface Service {
  name: string;
  text: string;
  /** Finishes the WhatsApp message "I'd like a quote for ..." */
  ask: string;
}

export interface ServiceGroup {
  id: "shoot" | "design" | "web" | "run";
  heading: string;
  items: Service[];
}

export const SERVICE_GROUPS: ServiceGroup[] = [
  {
    id: "shoot",
    heading: "Films &\nphotos",
    items: [
      { name: "Ad commercials", ask: "an ad commercial", text: "Script, casting, shoot, edit and sound, with shorter cuts for online." },
      { name: "Reels", ask: "reels", text: "Vertical videos people watch to the end, for Instagram and Shorts." },
      { name: "Professional photography", ask: "a photo shoot", text: "Your products, your place and your people, retouched and ready to use." },
      { name: "Event coverage", ask: "event coverage", text: "Openings, launches and functions, in photos and a highlights video." },
      { name: "Vehicle delivery shoot", ask: "a vehicle delivery shoot", text: "The keys, the ribbon and the first drive, filmed the day it comes home." },
      { name: "Something else?", ask: "something that isn't on your list", text: "If it needs a camera, ask us. We probably do it." },
    ],
  },
  {
    id: "design",
    heading: "Posters & branding",
    items: [
      { name: "Posters", ask: "posters", text: "Festivals, offers, menus and launches in Telugu, English or both. Sized for print and for phones." },
      { name: "Branding and campaigns", ask: "branding", text: "How your business looks and sounds, then a campaign that uses it everywhere at once." },
    ],
  },
  {
    id: "web",
    heading: "Aesthetic\nwebsites",
    items: [
      {
        name: "Website designing",
        ask: "a website",
        text: "Your own photos, your own colours and words that sound like you, designed from a blank page. It works on every phone, and WhatsApp is always one tap away. You’re looking at one of ours right now.",
      },
    ],
  },
  {
    id: "run",
    heading: "Social media",
    items: [
      { name: "Social media management", ask: "social media management", text: "A monthly calendar, the captions, the designs and the posting." },
      { name: "Content strategy", ask: "a content strategy", text: "Who you’re talking to and what to tell them, worked out before anyone picks up a camera." },
    ],
  },
];

export const SERVICE_OPTIONS = [
  ...SERVICE_GROUPS.flatMap((g) => g.items.map((i) => i.name)).filter((n) => !n.endsWith("?")),
  "A monthly package",
  "Something else",
];
