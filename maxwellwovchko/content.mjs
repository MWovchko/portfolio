// Everything personal on the site lives in this file.
// Edit it, then run `node build.mjs` (Vercel runs it on every deploy).
//
// What the site is: a short "get to know me" page Maxwell can hand to people.
// Who he is, what he has done, his résumé and how to reach him.
// It is not a job pitch, so keep out "looking for work", "hire me" and internship asks.

export const site = {
  // Public address. Change it when maxwellwovchko.com (or another domain) is connected.
  url: "https://maxwellwovchko.vercel.app",
  title: "Maxwell Wovchko",
  description:
    "Freshman at Oral Roberts University, founder of DarkDorms and snare drummer. Maxwell’s story, timeline, résumé and contact info.",
};

export const me = {
  name: "Maxwell Wovchko",
  first: "Maxwell",
  email: "maxwell@wovchko.com",
  phone: "(615) 489-2542", // shows a "Text me" button and the number in the contact section, résumé and contact file
  city: "Tulsa, Oklahoma",
  hometown: "Brentwood, Tennessee",
  links: [
    { label: "Instagram", href: "https://www.instagram.com/maxwellwovchko/" },
    { label: "DarkDorms", href: "https://darkdorms.com" },
  ],
};

// The line on the spinning badge next to the photo.
export const motto = "Show up prepared. Finish what you start.";

// Top of the page.
export const hero = {
  hello: "Hi, I’m Maxwell.",
  headline: ["College student,", "founder and"],
  highlight: "drummer.",
  sub: "I’m a freshman at Oral Roberts University from Brentwood, Tennessee. I started a business my first semester and toured with a drum corps in 2025. Here’s my story, my résumé and how to reach me.",
  now: "Right now: freshman year at ORU in Tulsa, Oklahoma",
  facts: ["ORU, Class of 2030", "Founder, DarkDorms", "Snare, Colt Cadets (DCI)"],
  tieNote: "yes, the tie matches the website",
};

// About me.
export const about = {
  label: "About me",
  lines: ["From Brentwood, Tennessee,", "now in Tulsa for college."],
  circle: "Tulsa", // word in the second line that gets a hand-drawn circle
  facts: [
    ["Studying at", "Oral Roberts University"],
    ["Building", "DarkDorms"],
    ["Playing", "Snare, drum set and cajon"],
    ["Into", "Running, sunsets and long conversations"],
  ],
  note: "In drum corps, if one person is off, the whole line hears it. That summer taught me to be the one who’s ready, and I’ve carried it into everything since.",
};

// The DarkDorms story (scroll slides the strip under the door).
export const story = {
  label: "My first business",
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

// Timeline, newest first (by when each thing started).
export const timeline = {
  label: "Timeline",
  title: "What I’ve done so far.",
  intro: "School, a business, a restaurant job, a summer on tour and some volunteering. Newest first.",
  items: [
    {
      when: "Fall 2026 – now",
      kind: "Business",
      role: "Founder",
      org: "DarkDorms",
      where: "Tulsa, OK",
      detail: "Took a dorm-room problem to paid preorders in my first semester. I handle the product, pricing, website, checkout and customer care.",
    },
    {
      when: "Fall 2026 – now",
      kind: "School",
      role: "Freshman",
      org: "Oral Roberts University",
      where: "Tulsa, OK",
      detail: "Class of 2030. Taking a full course load while running DarkDorms on the side.",
    },
    {
      when: "May 2026",
      kind: "School",
      role: "High school diploma",
      org: "summa cum laude",
      where: "",
      detail: "Graduated with the highest honors, then headed to Tulsa for college.",
    },
    {
      when: "Jan – May 2026",
      kind: "Music",
      role: "Volunteer cajon player",
      org: "The Anointing Co.",
      where: "Franklin, TN",
      detail: "Played live at the brand’s events and gatherings.",
    },
    {
      when: "Sept 2025 – now",
      kind: "Work",
      role: "Host, food runner and server",
      org: "Chili’s",
      where: "",
      detail: "Three roles in one restaurant: greeting and seating guests, running food and waiting tables. I work there seasonally now.",
    },
    {
      when: "Aug – Dec 2025",
      kind: "Service",
      role: "Student Volunteer Intern",
      org: "Church of the City",
      where: "Franklin, TN",
      detail: "Served on the volunteer teams behind weekend services and events, and saw how a big team runs the same event well every week.",
    },
    {
      when: "Summer 2025",
      kind: "Music",
      role: "Snare, percussion section",
      org: "Colt Cadets Drum & Bugle Corps",
      where: "DCI Open Class",
      detail: "Earned my spot by audition and toured the season, rehearsing ten-plus hours a day.",
    },
  ],
};

// Résumé section on the home page (the preview image and PDF come from /resume).
export const resumeSection = {
  label: "Résumé",
  title: "The one-page version.",
  body: "Everything on this page, on one sheet of paper. Easy to print, save or pass along.",
  skillsLabel: "skills:",
  skills: [
    "Sales and customer care",
    "Pricing and Stripe checkout",
    "Websites and landing pages",
    "AI tools",
    "Event teams",
    "Hosting and serving",
    "Snare, drum set and cajon",
  ],
  note: "fits on one page",
};

// Contact section at the bottom.
export const contact = {
  label: "Contact",
  title: "Let’s stay in touch.",
  body: "Text or email me anytime. Save my contact card so you have it handy.",
};

// One-page résumé (the /resume page and the downloadable PDF).
export const resume = {
  summary:
    "Freshman at Oral Roberts University, Class of 2030. I started DarkDorms in my first semester and marched snare with a DCI drum corps. I show up prepared, do the work and keep people posted.",
  experience: [
    {
      title: "Founder",
      org: "DarkDorms",
      place: "Tulsa, OK",
      date: "2026 – Present",
      points: [
        "Designed and launched a light-blocking door strip for dorm rooms, from idea to paid preorders in my first semester.",
        "Built the website and Stripe checkout, set pricing and the refund policy, and set up delivery to students’ rooms within 24 hours.",
      ],
    },
    {
      title: "Host, food runner and server",
      org: "Chili’s",
      place: "",
      date: "Sept 2025 – Present (seasonal)",
      points: ["Greeted and seated guests, ran food and waited tables."],
    },
    {
      title: "Volunteer cajon player",
      org: "The Anointing Co.",
      place: "Franklin, TN",
      date: "Jan – May 2026",
      points: ["Played live at the brand’s events and gatherings."],
    },
    {
      title: "Student Volunteer Intern",
      org: "Church of the City",
      place: "Franklin, TN",
      date: "Aug – Dec 2025",
      points: [
        "Served on the volunteer teams behind weekend services and events.",
        "Learned how a large team plans, sets up and runs an event week after week.",
      ],
    },
    {
      title: "Snare, percussion section",
      org: "Colt Cadets Drum & Bugle Corps",
      place: "DCI Open Class · On tour",
      date: "Summer 2025",
      points: [
        "Earned a spot by audition and toured the DCI summer season.",
        "Rehearsed ten-plus hours a day as part of a section that has to move as one.",
      ],
    },
  ],
  education: [
    { school: "Oral Roberts University", detail: "Freshman, Class of 2030", place: "Tulsa, OK", date: "2026 – 2030" },
    { school: "High school diploma", detail: "Graduated summa cum laude", place: "", date: "May 2026" },
  ],
  skills: {
    Business: "Starting and running a small business, sales and customer service, pricing, Stripe payments",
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
