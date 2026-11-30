// Everything personal on the Summit site lives here.
// Edit this file, then run `node build.mjs` (Vercel runs it on every deploy).
// `todo: true` marks a detail Maxwell still needs to fill in; it renders with a small dashed underline.

export const me = {
  name: "Maxwell Wovchko",
  first: "Maxwell",
  short: "Founder of DarkDorms. Student at Oral Roberts University, Class of 2030.",
  location: "Tulsa, Oklahoma",
  hometown: "Brentwood, Tennessee",
  email: "maxwell@wovchko.com",
  phone: "", // add a number here when you want it on the card and in the contact file
  intro: [
    "I'm a freshman at Oral Roberts University in Tulsa, and I run DarkDorms, a small business I started because the hallway lights in my dorm never turn off. We make a strip that slides under the door and keeps the room dark, and a student drops it off within a day.",
    "Before college I marched snare with the Colt Cadets drum corps, played cajon for The Anointing Co. in Franklin, and served as a student volunteer intern at Church of the City. Drumming taught me to show up prepared. Running a business is teaching me to take care of customers.",
  ],
  lookingFor:
    "Internships, part-time roles and mentors in business, entrepreneurship and technology.",
  availability: "Summer 2027, and part-time during the school year.",
  links: [
    { label: "Email", href: "mailto:maxwell@wovchko.com", text: "maxwell@wovchko.com" },
    { label: "DarkDorms", href: "https://darkdorms.com", text: "darkdorms.com" },
    { label: "Instagram", href: "https://www.instagram.com/maxwell.wovchko/", text: "@maxwell.wovchko" },
    { label: "GitHub", href: "https://github.com/MWovchko", text: "MWovchko" },
  ],
};

export const now = {
  name: "DarkDorms",
  url: "https://darkdorms.com",
  line: "Light-blocking door strips for dorm rooms, made by a student for students.",
  facts: [
    ["$10.99", "preorder price (reg. $19.99)"],
    ["< 24 hrs", "from checkout to the student's door"],
    ["1 campus", "ORU today, more schools next"],
  ],
  next: [
    "Restock and reopen preorders",
    "Reach every ORU residence hall",
    "Pay fellow students to run deliveries",
    "Size strips for other campuses",
  ],
};

export const experience = [
  {
    role: "Founder",
    org: "DarkDorms",
    place: "Tulsa, OK",
    date: "2026 – now",
    points: [
      "Took a dorm-room problem from idea to paid preorders in my first semester.",
      "Built the site and Stripe checkout, set pricing and the refund policy, and set up same-day delivery by students.",
    ],
  },
  {
    role: "Student Volunteer Intern",
    org: "Church of the City",
    place: "Franklin, TN",
    date: "Dates to add",
    dateTodo: true,
    points: [
      "Served on volunteer teams behind weekend services and events as part of the student internship.",
      "Learned how a large team plans, sets up and runs an event week after week.",
    ],
  },
  {
    role: "Snare, percussion section",
    org: "Colt Cadets Drum & Bugle Corps",
    place: "DCI Open Class",
    date: "Summer 2025",
    points: [
      "Earned a spot by audition and toured the DCI summer season.",
      "Rehearsed ten-plus hours a day as part of a section that has to move as one.",
    ],
  },
  {
    role: "Cajon",
    org: "The Anointing Co.",
    place: "Franklin, TN",
    date: "2025",
    points: ["Played cajon at the brand's events and gatherings."],
  },
];

export const education = [
  { school: "Oral Roberts University", detail: "Undergraduate, Class of 2030", date: "2026 – 2030" },
];

export const skills = {
  Business: ["Starting and running a business", "Sales and customer service", "Pricing", "Stripe payments", "Social media marketing"],
  Tech: ["Websites and landing pages", "AI tools", "Problem solving"],
  Music: ["Snare and marching percussion", "Drum set", "Cajon"],
};

export const interests = ["Entrepreneurship", "Drumming", "Running", "Sunsets and long conversations"];

// References: Maxwell will send real names and numbers. Replace each entry and delete `todo`.
export const references = [
  { name: "Reference name", title: "Title", org: "Church of the City", relation: "Supervised my student internship", phone: "", email: "", todo: true },
  { name: "Reference name", title: "Title", org: "Colt Cadets", relation: "Percussion staff, summer 2025", phone: "", email: "", todo: true },
  { name: "Reference name", title: "Title", org: "Oral Roberts University", relation: "Professor or mentor", phone: "", email: "", todo: true },
  { name: "Reference name", title: "Title", org: "Organization", relation: "Employer or business mentor", phone: "", email: "", todo: true },
];

export const site = {
  event: "Summit 2027 · San Diego",
  // Public address of this site. Change it when the custom domain is connected.
  url: "https://maxwell-summit.vercel.app",
};
