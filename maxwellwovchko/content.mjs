// Everything personal on the site lives in this file.
// Edit it, then run `node build.mjs` (Vercel runs it on every deploy).
//
// The site follows the StoryBrand framework: the visitor is the hero, Maxwell is the guide.
// Each block below is labeled with the part of the story it plays.

export const site = {
  // Public address. Change it when maxwellwovchko.com (or another domain) is connected.
  url: "https://maxwellwovchko.vercel.app",
  title: "Maxwell Wovchko",
  description:
    "Student founder at Oral Roberts University who shows up prepared, does the work and keeps you posted. Open to internships, part-time roles and projects.",
};

export const me = {
  name: "Maxwell Wovchko",
  first: "Maxwell",
  email: "maxwell@wovchko.com",
  phone: "(615) 489-2542", // shows a "Text me" button and the number in the contact section, résumé and contact file
  city: "Tulsa, Oklahoma",
  hometown: "Brentwood, Tennessee",
  links: [
    { label: "Instagram", href: "https://www.instagram.com/maxwell.wovchko/" },
    { label: "GitHub", href: "https://github.com/MWovchko" },
    { label: "DarkDorms", href: "https://darkdorms.com" },
  ],
};

// Controlling idea (StoryBrand 2.0): the one line everything else has to support.
export const controllingIdea = "Show up prepared. Finish what you start.";

// HEADER: what I offer, how it makes your life better, what to do next.
export const hero = {
  hello: "Hi, I\u2019m Maxwell.",
  headline: ["You bring the goal.", "I\u2019ll bring the", "follow-through."],
  highlight: "follow-through.",
  sub: "I\u2019m a student founder at Oral Roberts University. I show up prepared, do the work and keep you posted, so what you need actually gets done.",
  availability: "Open to internships for Summer 2027 and part\u2011time work now",
  proof: ["Founder, DarkDorms", "Snare, Colt Cadets (DCI)", "ORU, Class of 2030"],
  tieNote: "yes, the tie matches the website",
};

// PROBLEM + STAKES: the villain is flakiness.
export const problem = {
  label: "Sound familiar?",
  lines: ["Someone says “I’ve got it.”", "Then the deadline shows up, and they don’t."],
  costs: ["Missed deadlines", "Reminder texts", "Redoing it yourself"],
  philosophy:
    "Working with someone who does what they said they’d do shouldn’t be rare. That’s the bar I hold myself to.",
};

// GUIDE, part 1: one real story that proves it (DarkDorms).
export const story = {
  label: "Case in point",
  beats: [
    {
      title: "The hallway lights in my dorm never turn off.",
      body: "A bright bar of light under the door kept my whole floor awake.",
    },
    {
      title: "So I built the fix.",
      body: "DarkDorms is a strip that slides under a dorm door and blocks the light. I designed it, priced it, built the website and set up checkout.",
    },
    {
      title: "Lights out.",
      body: "Students order online and a fellow student drops it at their door within a day. I launched it my first semester at ORU.",
    },
  ],
  facts: [
    ["$10.99", "preorder price"],
    ["< 24 hrs", "checkout to doorstep"],
    ["Semester 1", "from idea to paid orders"],
  ],
  link: { label: "darkdorms.com", href: "https://darkdorms.com" },
};

// GUIDE, part 2: empathy + authority.
export const record = {
  label: "Track record",
  title: "Proof, not promises.",
  empathy:
    "In drum corps, if one person is off, the whole line hears it. That summer taught me to be the one who’s ready, and I’ve carried it into everything since.",
  items: [
    {
      kind: "Business",
      role: "Founder",
      org: "DarkDorms",
      when: "2026 – now",
      proof: "Took a dorm-room problem to paid preorders in my first semester. I handle the product, pricing, website, checkout and customer care.",
    },
    {
      kind: "Service",
      role: "Student Volunteer Intern",
      org: "Church of the City",
      when: "", // add the years, e.g. "2024 – 2025"
      where: "Franklin, TN",
      proof: "Served on the volunteer teams behind weekend services and events, and saw how a big team runs the same event well every week.",
    },
    {
      kind: "Music",
      role: "Snare, percussion section",
      org: "Colt Cadets Drum & Bugle Corps",
      when: "Summer 2025",
      where: "DCI Open Class",
      proof: "Earned my spot by audition and toured the season, rehearsing ten-plus hours a day.",
    },
    {
      kind: "Music",
      role: "Cajon",
      org: "The Anointing Co.",
      when: "2025",
      where: "Franklin, TN",
      proof: "Played live at the brand’s events and gatherings.",
    },
    {
      kind: "School",
      role: "Student",
      org: "Oral Roberts University",
      when: "2026 – 2030",
      where: "Tulsa, OK",
      proof: "Class of 2030. Balancing a full course load with running a business.",
    },
  ],
  skills: [
    "Sales and customer care",
    "Pricing and Stripe checkout",
    "Websites and landing pages",
    "Social media",
    "AI tools",
    "Event teams",
    "Snare, drum set and cajon",
  ],
};

// PLAN: three steps, plus an agreement plan (my promises).
export const plan = {
  label: "How it works",
  title: "Three steps. No chasing.",
  steps: [
    { title: "Send me a note", body: "A job, a project, an event or just a question. Email is easiest." },
    { title: "We talk for 15 minutes", body: "You tell me what “done” looks like. I’ll tell you honestly if I’m the right fit." },
    { title: "I get it done", body: "You hear how it’s going before you have to ask, and the work gets finished." },
  ],
  promises: ["I reply within a day", "I tell you the truth about what I can do", "I finish what I start"],
};

// CALL TO ACTION + SUCCESS.
export const cta = {
  label: "Let’s talk",
  title: "Have something that needs doing?",
  success:
    "Picture it handled: the project finished, the event run smoothly, and someone you’d happily call again. It starts with a quick note.",
  direct: "Email me",
  transitional: "Download my résumé",
};

// One-page résumé (also the downloadable PDF).
export const resume = {
  summary:
    "Student founder at Oral Roberts University. I started DarkDorms in my first semester and marched with a DCI drum corps. I show up prepared, do the work and keep people posted.",
  lookingFor: "Internships (Summer 2027), part-time roles and projects in business, entrepreneurship and technology.",
  experience: [
    {
      title: "Founder",
      org: "DarkDorms",
      place: "Tulsa, OK",
      date: "2026 – Present",
      points: [
        "Designed and launched a light-blocking door strip for dorm rooms, from idea to paid preorders in my first semester.",
        "Built the website and Stripe checkout, set pricing and the refund policy, and set up delivery to students\u2019 rooms within 24 hours.",
      ],
    },
    {
      title: "Student Volunteer Intern",
      org: "Church of the City",
      place: "Franklin, TN",
      date: "",
      points: [
        "Served on the volunteer teams behind weekend services and events.",
        "Learned how a large team plans, sets up and runs an event week after week.",
      ],
    },
    {
      title: "Snare, percussion section",
      org: "Colt Cadets Drum & Bugle Corps (DCI Open Class)",
      place: "Touring",
      date: "Summer 2025",
      points: [
        "Earned a spot by audition and toured the DCI summer season.",
        "Rehearsed ten-plus hours a day as part of a section that has to move as one.",
      ],
    },
    {
      title: "Cajon",
      org: "The Anointing Co.",
      place: "Franklin, TN",
      date: "2025",
      points: ["Played live at the brand’s events and gatherings."],
    },
  ],
  education: [{ school: "Oral Roberts University", detail: "Undergraduate, Class of 2030", place: "Tulsa, OK", date: "2026 – 2030" }],
  skills: {
    Business: "Starting and running a business, sales and customer service, pricing, Stripe payments, social media marketing",
    Tech: "Websites and landing pages, AI tools, problem solving",
    Music: "Snare and marching percussion, drum set, cajon",
  },
  interests: "Entrepreneurship, drumming, running, sunsets and long conversations",
};

// References: Maxwell will send real names and numbers. Replace each entry and set `pending: false`.
export const references = [
  { name: "", title: "", org: "Church of the City", relation: "Supervised my student internship", phone: "", email: "", pending: true },
  { name: "", title: "", org: "Colt Cadets", relation: "Percussion staff, summer 2025", phone: "", email: "", pending: true },
  { name: "", title: "", org: "Oral Roberts University", relation: "Professor or mentor", phone: "", email: "", pending: true },
  { name: "", title: "", org: "", relation: "Employer or business mentor", phone: "", email: "", pending: true },
];
