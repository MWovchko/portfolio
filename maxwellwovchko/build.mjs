// Builds the static site into ./site from content.mjs + src/.
// Pages: / (home), /references, /resume, /og (used to render the share image), 404.
import { mkdirSync, writeFileSync, readFileSync, copyFileSync, rmSync, readdirSync, existsSync } from "node:fs";
import { createHash } from "node:crypto";
import { site, me, motto, hero, about, story, timeline, resumeSection, contact, resume, references } from "./content.mjs";

const root = new URL("./", import.meta.url).pathname;
const OUT = root + "site/";
rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT + "assets", { recursive: true });
for (const f of readdirSync(root + "assets")) copyFileSync(root + "assets/" + f, OUT + "assets/" + f);

const hashed = (file, ext) => {
  const src = readFileSync(root + "src/" + file, "utf8");
  const h = createHash("sha1").update(src).digest("hex").slice(0, 8);
  const name = `/assets/site.${h}.${ext}`;
  writeFileSync(OUT + name.slice(1), src);
  return name;
};
const CSS = hashed("site.css", "css");
const JS = hashed("site.js", "js");

const esc = (s = "") => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const write = (path, html) => {
  mkdirSync(OUT + path, { recursive: true });
  writeFileSync(OUT + path + "index.html", html);
};
const RESUME_PDF = "/assets/maxwell-wovchko-resume.pdf";
const hasPdf = existsSync(root + "assets/maxwell-wovchko-resume.pdf");
const RESUME_PREVIEW = "/assets/resume-preview.jpg";
const hasPreview = existsSync(root + "assets/resume-preview.jpg");
const mailto = `mailto:${me.email}?subject=${encodeURIComponent("Hi Maxwell")}`;
// Phone links need the number in +1XXXXXXXXXX form.
const telOf = (n = "") => {
  const d = n.replace(/[^\d+]/g, "");
  return d.startsWith("+") ? d : d.length === 10 ? "+1" + d : d;
};
const tel = telOf(me.phone);
const year = new Date().getFullYear();

const icon = {
  right: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4"/></svg>`,
  down: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 3v10M4 9l4 4 4-4"/></svg>`,
  out: `<svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 11 11 5M6 5h5v5"/></svg>`,
};

const favicon = `data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="32" fill="#0c0d0c"/><text x="32" y="41" font-family="Georgia,serif" font-style="italic" font-size="26" fill="#f4f3ef" text-anchor="middle">MW</text></svg>`
)}`;

const FONTS =
  "https://fonts.googleapis.com/css2?family=Caveat:wght@500..700&family=Newsreader:ital,opsz,wght@0,6..72,300..600;1,6..72,300..500&family=Schibsted+Grotesk:wght@400..700&display=swap";

const head = ({ title, desc = site.description, path = "/", extra = "", noindex = false, theme = "#f4f3ef" }) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${site.url}${path}">
<meta property="og:type" content="website">
<meta property="og:url" content="${site.url}${path}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:image" content="${site.url}/assets/og.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="${theme}">
${noindex ? '<meta name="robots" content="noindex">' : ""}
<link rel="icon" href="${favicon}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="${FONTS}">
<link rel="stylesheet" href="${CSS}">
<script>document.documentElement.classList.add("js")</script>
${extra}
</head>`;

const nav = `<nav class="nav" aria-label="Main">
  <div class="nav-in">
    <a class="brand" href="/"><i aria-hidden="true"></i>${esc(me.name)}</a>
    <div class="nav-links">
      <a href="/#about">About</a>
      <a href="/#story">DarkDorms</a>
      <a href="/#timeline">Timeline</a>
      <a href="/#resume">Résumé</a>
    </div>
    <a class="btn small magnetic" href="/#contact">Contact <span class="chip">${icon.right}</span></a>
  </div>
</nav>`;

/* ------------------------------------------------------------------ */
/* Home                                                                */
/* ------------------------------------------------------------------ */
const stars = [
  [30, 40, 1.6], [60, 120, 1.1], [24, 210, 1.3], [62, 300, 1], [40, 380, 1.4], [370, 30, 1.2], [396, 96, 1.6],
  [356, 190, 1], [392, 260, 1.3], [366, 340, 1.1], [150, 12, 1], [262, 8, 1.3], [210, 16, 0.9], [16, 300, 1],
]
  .map(([x, y, r]) => `<circle class="twinkle" cx="${x}" cy="${y}" r="${r}" fill="#f4efff"/>`)
  .join("");

const doorSvg = `<svg viewBox="0 0 420 520" role="img" aria-label="A dorm room door with hallway light leaking underneath. As you scroll, a DarkDorms strip slides under the door and the room goes dark.">
  <defs>
    <linearGradient id="g-spill" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#ffd7a6" stop-opacity=".62"/>
      <stop offset="1" stop-color="#ffd7a6" stop-opacity="0"/>
    </linearGradient>
    <filter id="f-glow" x="-20%" y="-400%" width="140%" height="900%"><feGaussianBlur stdDeviation="5"/></filter>
    <clipPath id="c-gap"><rect x="98" y="456" width="224" height="16"/></clipPath>
  </defs>
  <g id="stars" opacity="0">${stars}</g>
  <line x1="0" y1="468.5" x2="420" y2="468.5" stroke="rgba(170,160,255,.24)" stroke-width="1.5"/>
  <g id="doorbody">
    <rect x="86" y="24" width="248" height="444" rx="3" fill="none" stroke="rgba(170,160,255,.3)" stroke-width="2"/>
    <rect x="98" y="36" width="224" height="426" rx="2" fill="#17154c" stroke="rgba(170,160,255,.26)" stroke-width="1.5"/>
    <rect x="122" y="62" width="176" height="150" rx="3" fill="none" stroke="rgba(170,160,255,.2)" stroke-width="1.5"/>
    <rect x="122" y="236" width="176" height="196" rx="3" fill="none" stroke="rgba(170,160,255,.2)" stroke-width="1.5"/>
    <rect x="184" y="88" width="52" height="25" rx="4" fill="#0a0a22" stroke="rgba(170,160,255,.32)"/>
    <text x="210" y="105.5" text-anchor="middle" font-family="Schibsted Grotesk, sans-serif" font-size="13" font-weight="600" letter-spacing="1.5" fill="#a6a2cf">214</text>
    <rect x="278" y="258.5" width="24" height="7" rx="3.5" fill="#a6a2cf"/>
    <circle cx="300" cy="262" r="8" fill="#c2bee8"/>
    <rect x="146" y="290" width="62" height="54" rx="2" fill="#f4efff" opacity=".1" transform="rotate(-4 177 317)"/>
    <text x="177" y="322" text-anchor="middle" font-family="Caveat, cursive" font-size="17" font-weight="700" fill="#a6a2cf" transform="rotate(-4 177 317)">quiet hrs</text>
  </g>
  <polygon id="spill" points="98,469 322,469 420,520 0,520" fill="url(#g-spill)"/>
  <g id="bar">
    <rect x="98" y="461" width="224" height="8" fill="#ffd9a8" filter="url(#f-glow)"/>
    <rect x="98" y="462.5" width="224" height="5.5" fill="#fff3e0"/>
  </g>
  <g clip-path="url(#c-gap)">
    <g id="strip" transform="translate(-236 0)">
      <rect x="98" y="460" width="224" height="10" rx="2" fill="#0c0d0c" stroke="#4f6b55" stroke-width="1.5"/>
      <text x="210" y="467.4" text-anchor="middle" font-family="Schibsted Grotesk, sans-serif" font-size="6.4" font-weight="700" letter-spacing="2.6" fill="#8fa98f">DARKDORMS</text>
    </g>
  </g>
  <g id="zz"><text class="zz" x="344" y="214">z</text><text class="zz" x="364" y="180" style="font-size:38px">z</text><text class="zz" x="386" y="138" style="font-size:48px">Z</text></g>
</svg>`;

const annArrow = (d1, d2) => `<svg viewBox="0 0 70 40" aria-hidden="true"><path d="${d1}"/><path d="${d2}"/></svg>`;

const circled = (text, word) => {
  const i = word ? text.indexOf(word) : -1;
  if (i < 0) return esc(text);
  return `${esc(text.slice(0, i))}<span class="circled">${esc(word)}<svg viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M10 24 C 6 10, 48 3, 80 7 C 99 10, 101 27, 82 33 C 58 40, 14 38, 6 27 C 2 21, 12 12, 30 9"/></svg></span>${esc(text.slice(i + word.length))}`;
};

const home = `${head({ title: `${me.name} · Student, founder, drummer`, path: "/" })}
<body>
${nav}
<main>
<header class="hero" id="top">
  <div class="wrap hero-grid">
    <div class="hero-copy">
      <p class="hello fade" style="--i:0">${esc(hero.hello)}</p>
      <h1 class="display"><span class="ln" style="--i:0"><span>${esc(hero.headline[0])}</span></span><span class="ln" style="--i:1"><span>${esc(hero.headline[1])}</span></span><span class="ln" style="--i:2"><span><em>${esc(hero.highlight)}<span class="mk" aria-hidden="true"></span></em></span></span></h1>
      <p class="sub fade" style="--i:2">${esc(hero.sub)}</p>
      <div class="ctas fade" style="--i:3">
        <a class="btn magnetic" href="#contact">Get in touch <span class="chip">${icon.right}</span></a>
        <a class="btn ghost magnetic" href="#resume">See my résumé</a>
      </div>
      <p class="status fade" style="--i:4"><span class="dot" aria-hidden="true"></span>${esc(hero.now)}</p>
      <ul class="proof fade" style="--i:5" aria-label="Quick facts">${hero.facts.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>
    </div>
    <div class="portrait">
      <div class="arch" aria-hidden="true"></div>
      <img src="/assets/maxwell-suit.webp" alt="Maxwell Wovchko in a dark suit and sage green tie" width="476" height="790" fetchpriority="high">
      <p class="tie-note" aria-hidden="true">${esc(hero.tieNote)}</p>
      <svg class="tie-arrow" viewBox="0 0 84 56" aria-hidden="true"><path pathLength="1" d="M78 4 C 72 24, 52 40, 8 46"/><path pathLength="1" d="M20 36 L7 46.5 L21 54"/></svg>
      <button class="badge" type="button" aria-label="${esc(motto)}">
        <svg viewBox="0 0 124 124" aria-hidden="true"><defs><path id="ring" d="M62,62 m-47,0 a47,47 0 1,1 94,0 a47,47 0 1,1 -94,0"/></defs><text><textPath href="#ring" textLength="292">SHOW UP PREPARED · FINISH WHAT YOU START · </textPath></text></svg>
        <span class="core" aria-hidden="true">MW</span>
        <span class="tss" aria-hidden="true">ba-dum-tss!</span>
      </button>
    </div>
  </div>
</header>

<section class="about" id="about" aria-labelledby="about-title">
  <div class="wrap">
    <p class="eyebrow" data-reveal>${esc(about.label)}</p>
    <h2 class="display big" id="about-title" data-reveal style="--d:.08"><span>${esc(about.lines[0])}</span><span class="then">${circled(about.lines[1], about.circle)}</span></h2>
    <dl class="about-facts" data-in>
      ${about.facts.map(([k, v], i) => `<div style="--i:${i}"><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("\n      ")}
    </dl>
    <p class="philo" data-reveal style="--d:.2">${esc(about.note)}</p>
  </div>
</section>

<section class="night" id="story" data-dark aria-labelledby="story-title">
  <div class="stage">
    <div class="story-copy">
      <p class="eyebrow" id="story-title">${esc(story.label)} · DarkDorms</p>
      <div class="counter" aria-hidden="true"><b class="on"></b><b></b><b></b></div>
      <p class="sr">${story.beats.map((b) => esc(b.title + " " + b.body)).join(" ")}</p>
      <div class="beats" aria-hidden="true">
        ${story.beats
          .map(
            (b, i) => `<div class="beat${i === 0 ? " on" : ""}">
          <h3>${esc(b.title)}</h3>
          <p>${esc(b.body)}</p>${
            i === 2
              ? `
          <div class="facts">${story.facts.map(([v, l]) => `<div><b>${esc(v)}</b><span>${esc(l)}</span></div>`).join("")}</div>
          <a class="ext" href="${story.link.href}" target="_blank" rel="noopener" tabindex="-1">${esc(story.link.label)} ${icon.out}</a>`
              : ""
          }
        </div>`
          )
          .join("\n        ")}
      </div>
      <a class="sr" href="${story.link.href}">${esc(story.link.label)}</a>
    </div>
    <div class="door">
      ${doorSvg}
      <p class="ann ann-problem on" data-beat="0" aria-hidden="true">the problem${annArrow("M6 4 C 22 6, 40 16, 58 34", "M46 32 L59 35 L57 22")}</p>
      <p class="ann ann-fix" data-beat="1" aria-hidden="true">the fix${annArrow("M64 4 C 48 6, 28 16, 12 34", "M24 32 L11 35 L13 22")}</p>
      <p class="ann ann-sleep" data-beat="2" aria-hidden="true">finally, some sleep</p>
    </div>
  </div>
</section>

<section class="record" id="timeline" aria-labelledby="timeline-title">
  <div class="wrap">
    <div class="rec-head">
      <div>
        <p class="eyebrow" data-reveal>${esc(timeline.label)}</p>
        <h2 class="display" id="timeline-title" data-reveal style="--d:.06">${esc(timeline.title)}</h2>
      </div>
      <p class="empathy" data-reveal style="--d:.12">${esc(timeline.intro)}</p>
    </div>
    <ol class="rows">
      ${timeline.items
        .map(
          (it, i) => `<li class="row${/now/i.test(it.when) ? " now" : ""}" data-reveal style="--d:${(i * 0.06).toFixed(2)}">
        <p class="when"><span class="date">${esc(it.when)}</span><span class="kind">${esc(it.kind)}</span></p>
        <div><h3 class="role">${esc(it.role)}, <i>${esc(it.org)}</i></h3>${it.where ? `<p class="meta">${esc(it.where)}</p>` : ""}</div>
        <p>${esc(it.detail)}</p>
      </li>`
        )
        .join("\n      ")}
    </ol>
    <div class="vouch" data-reveal>
      <p>Want to hear from people who know me?</p>
      <a class="link-arrow" href="/references">See my references ${icon.right}</a>
    </div>
  </div>
</section>

<section class="res" id="resume" aria-labelledby="resume-title">
  <div class="wrap res-grid">
    <div>
      <p class="eyebrow" data-reveal>${esc(resumeSection.label)}</p>
      <h2 class="display" id="resume-title" data-reveal style="--d:.06">${esc(resumeSection.title)}</h2>
      <p class="res-lead" data-reveal style="--d:.12">${esc(resumeSection.body)}</p>
      <div class="res-skills" data-reveal style="--d:.18">
        <p class="lbl">${esc(resumeSection.skillsLabel)}</p>
        <ul class="skills" aria-label="Skills">${resumeSection.skills.map((s) => `<li>${esc(s)}</li>`).join("")}</ul>
      </div>
      <div class="ctas" data-reveal style="--d:.24">
        ${hasPdf ? `<a class="btn magnetic down" href="${RESUME_PDF}" download>Download PDF <span class="chip">${icon.down}</span></a>` : ""}
        <a class="btn ghost magnetic" href="/resume">Open full résumé</a>
      </div>
    </div>
    ${
      hasPreview
        ? `<div class="paper-wrap" data-reveal style="--d:.1">
      <a class="paper" href="/resume" aria-label="Open Maxwell’s full résumé"><img src="${RESUME_PREVIEW}" alt="Preview of Maxwell Wovchko’s one-page résumé" width="1020" height="1320" loading="lazy"></a>
      <p class="paper-note" aria-hidden="true">${esc(resumeSection.note)}</p>
      <svg class="paper-arrow" viewBox="0 0 84 56" aria-hidden="true"><path pathLength="1" d="M6 6 C 14 30, 36 44, 76 46"/><path pathLength="1" d="M64 36 L77 46.5 L63 54"/></svg>
    </div>`
        : ""
    }
  </div>
</section>

<section class="cta" id="contact" data-dark aria-labelledby="contact-title">
  <div class="wrap">
    <div class="cta-grid">
      <div class="cta-photo" data-reveal><img src="/assets/maxwell-neon.jpg" alt="Portrait of Maxwell Wovchko lit in blue and coral" width="387" height="516" loading="lazy"></div>
      <div>
        <p class="eyebrow" data-reveal>${esc(contact.label)}</p>
        <h2 class="display" id="contact-title" data-reveal style="--d:.06">${esc(contact.title)}</h2>
        <p class="success" data-reveal style="--d:.12">${esc(contact.body)}</p>
        <div class="ctas" data-reveal style="--d:.18">
          <a class="btn magnetic" href="${mailto}">Email me <span class="chip">${icon.right}</span></a>
          ${me.phone ? `<a class="btn ghost magnetic" href="sms:${tel}">Text me</a>` : ""}
        </div>
        <div class="mail" data-reveal style="--d:.24">
          <div class="line"><a class="addr" href="${mailto}">${esc(me.email)}</a><button class="pill" type="button" data-copy="${esc(me.email)}" data-done="Email address copied" aria-label="Copy email address">Copy</button></div>
          ${me.phone ? `<div class="line"><a class="addr" href="tel:${tel}">${esc(me.phone)}</a><button class="pill" type="button" data-copy="${esc(me.phone)}" data-done="Phone number copied" aria-label="Copy phone number">Copy</button></div>` : ""}
          <a class="pill save" href="/maxwell-wovchko.vcf" download>Save contact</a>
          <span class="sr" id="copy-status" aria-live="polite"></span>
        </div>
        <ul class="socials" data-reveal style="--d:.3">${me.links
          .map((l) => `<li><a href="${l.href}" target="_blank" rel="noopener">${esc(l.label)} ↗</a></li>`)
          .join("")}</ul>
      </div>
    </div>
    <footer class="foot">
      <span>© ${year} ${esc(me.name)} · ${esc(me.city)}</span>
      <nav aria-label="Footer"><a href="/references">References</a><a href="/resume">Résumé</a><a href="#top">Back to top ↑</a></nav>
    </footer>
  </div>
</section>
</main>
<script src="${JS}" defer></script>
</body>
</html>`;
write("", home);

/* ------------------------------------------------------------------ */
/* References                                                          */
/* ------------------------------------------------------------------ */
const miniFoot = `<footer class="mini-foot"><div class="in"><span>© ${year} ${esc(me.name)} · ${esc(me.city)}</span><span><a href="/">Home</a> · <a href="/resume">Résumé</a> · <a href="${mailto}">${esc(me.email)}</a>${me.phone ? ` · <a href="tel:${tel}">${esc(me.phone)}</a>` : ""}</span></div></footer>`;

write(
  "references/",
  `${head({ title: `References · ${me.name}`, desc: `${me.name}’s references, from people who have worked with or known ${me.first} for several years.`, path: "/references" })}
<body>
${nav}
<main class="page">
  <div class="wrap">
    <p class="eyebrow" data-reveal>References</p>
    <h1 class="display" data-reveal style="--d:.06">Don’t just take my word for it.</h1>
    <p class="lead" data-reveal style="--d:.12">The following people have worked with me or known me for several years; reach out to them if you have any questions about me!</p>
    <ul class="refs">
      ${references
        .map((r, i) => {
          const contact = [r.phone ? `<a href="tel:${telOf(r.phone)}">${esc(r.phone)}</a>` : "", r.email ? `<a href="mailto:${esc(r.email)}">${esc(r.email)}</a>` : ""]
            .filter(Boolean)
            .join(" · ");
          return `<li class="ref" data-reveal style="--d:${(i * 0.06).toFixed(2)}">
        <p class="org">${esc(r.org || "Reference")}</p>
        <h2 class="${r.pending ? "pending" : ""}">${r.pending ? "Name coming soon" : esc(r.name)}</h2>
        <p class="rel">${esc([r.title, r.relation].filter(Boolean).join(" · "))}</p>
        <p class="contact">${contact || "Contact details coming soon"}</p>
      </li>`;
        })
        .join("\n      ")}
    </ul>
    <div class="page-cta" data-reveal>
      <a class="btn magnetic" href="/#contact">Get in touch <span class="chip">${icon.right}</span></a>
      <a class="btn ghost magnetic" href="/">Back to home</a>
    </div>
  </div>
</main>
${miniFoot}
<script src="${JS}" defer></script>
</body>
</html>`
);

/* ------------------------------------------------------------------ */
/* Résumé (printable; also rendered to the PDF by tools/render.cjs)    */
/* ------------------------------------------------------------------ */
const RESUME_CSS = `
.resume { max-width: 860px; margin: 0 auto; padding: 120px var(--pad) 80px; }
.r-head { display: grid; grid-template-columns: 1fr auto; gap: 24px 40px; align-items: end; padding-bottom: 22px; border-bottom: 1.5px solid var(--ink); }
.r-head h1 { font: 350 56px/0.95 var(--serif); letter-spacing: -0.035em; }
.r-head .sum { margin-top: 14px; max-width: 520px; color: var(--ink-2); font-size: 16px; }
.r-contact { text-align: right; font-size: 14.5px; line-height: 1.7; color: var(--ink-2); }
.r-contact a { text-decoration: none; }
.r-sec { display: grid; grid-template-columns: 150px 1fr; gap: 24px; padding: 22px 0; border-bottom: 1px solid var(--line); }
.r-sec > h2 { font: 600 11.5px/1.6 var(--sans); letter-spacing: 0.15em; text-transform: uppercase; color: var(--sage-deep); padding-top: 3px; }
.r-item + .r-item { margin-top: 16px; }
.r-item h3 { font: 500 19px/1.25 var(--serif); }
.r-item h3 i { font-weight: 400; color: var(--muted); }
.r-item .when { float: right; font-size: 13.5px; color: var(--muted); padding-top: 3px; }
.r-sec .place { font-size: 13.5px; color: var(--muted); }
.r-item ul { margin-top: 6px; }
.r-item li { position: relative; padding-left: 16px; font-size: 15px; color: var(--ink-2); margin-top: 3px; }
.r-item li::before { content: ""; position: absolute; left: 0; top: 0.75em; width: 7px; height: 1.5px; background: var(--sage-deep); }
.r-sec p, .r-sec dd { font-size: 15px; color: var(--ink-2); }
.r-sec dl { margin: 0; display: grid; grid-template-columns: 90px 1fr; gap: 6px 16px; }
.r-sec dt { font-weight: 600; font-size: 15px; }
.r-sec dd { margin: 0; }
.r-actions { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 36px; }
@media (max-width: 640px) {
  .resume { padding-top: 100px; }
  .r-head { grid-template-columns: 1fr; }
  .r-contact { text-align: left; }
  .r-sec { grid-template-columns: 1fr; gap: 8px; }
  .r-item .when { float: none; display: block; }
}
@page { size: letter; margin: 0.5in 0.6in; }
@media print {
  body { background: #fff; font-size: 13px; }
  .nav, .r-actions { display: none !important; }
  .resume { padding: 0; max-width: none; }
  .r-head { padding-bottom: 16px; }
  .r-head h1 { font-size: 44px; }
  .r-head .sum { margin-top: 10px; font-size: 14px; }
  .r-contact { font-size: 12.5px; line-height: 1.6; }
  .r-sec { grid-template-columns: 118px 1fr; gap: 18px; padding: 14px 0; break-inside: avoid; }
  .r-sec > h2 { font-size: 10px; padding-top: 2px; }
  .r-item + .r-item { margin-top: 13px; }
  .r-item h3 { font-size: 16.5px; }
  .r-item .when { font-size: 12px; padding-top: 2px; }
  .r-item .place { font-size: 12px !important; }
  .r-item ul { margin-top: 3px; }
  .r-item li { font-size: 13.2px; margin-top: 2px; padding-left: 14px; }
  .r-sec p, .r-sec dd, .r-sec dt { font-size: 13.2px; }
  .r-sec dl { grid-template-columns: 74px 1fr; gap: 3px 14px; }
}`;

write(
  "resume/",
  `${head({ title: `Résumé · ${me.name}`, desc: resume.summary, path: "/resume", extra: `<style>${RESUME_CSS}</style>` })}
<body>
${nav}
<main class="resume">
  <header class="r-head">
    <div>
      <h1>${esc(me.name)}</h1>
      <p class="sum">${esc(resume.summary)}</p>
    </div>
    <ul class="r-contact">
      <li><a href="mailto:${esc(me.email)}">${esc(me.email)}</a></li>
      ${me.phone ? `<li><a href="tel:${tel}">${esc(me.phone)}</a></li>` : ""}
      <li><a href="${site.url}">${esc(site.url.replace(/^https?:\/\//, ""))}</a></li>
      <li>${esc(me.city)}</li>
    </ul>
  </header>
  <section class="r-sec"><h2>Education</h2><div>${resume.education
    .map((e) => `<div class="r-item"><span class="when">${esc(e.date)}</span><h3>${esc(e.school)}</h3><p>${esc([e.detail, e.place].filter(Boolean).join(" · "))}</p></div>`)
    .join("")}</div></section>
  <section class="r-sec"><h2>Experience</h2><div>
    ${resume.experience
      .map(
        (x) => `<div class="r-item">${x.date ? `<span class="when">${esc(x.date)}</span>` : ""}<h3>${esc(x.title)}, <i>${esc(x.org)}</i></h3>${x.place ? `<p class="place">${esc(x.place)}</p>` : ""}<ul>${x.points
          .map((p) => `<li>${esc(p)}</li>`)
          .join("")}</ul></div>`
      )
      .join("\n    ")}
  </div></section>
  <section class="r-sec"><h2>Skills</h2><dl>${Object.entries(resume.skills)
    .map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`)
    .join("")}</dl></section>
  <section class="r-sec"><h2>Interests</h2><p>${esc(resume.interests)}. References on request, or at ${esc(site.url.replace(/^https?:\/\//, ""))}/references.</p></section>
  <div class="r-actions">
    ${hasPdf ? `<a class="btn magnetic down" href="${RESUME_PDF}" download>Download PDF <span class="chip">${icon.down}</span></a>` : ""}
    <a class="btn ghost magnetic" href="/#contact">Get in touch</a>
  </div>
</main>
<script src="${JS}" defer></script>
</body>
</html>`
);

/* ------------------------------------------------------------------ */
/* Share image source (1200x630), rendered by tools/render.cjs         */
/* ------------------------------------------------------------------ */
write(
  "og/",
  `${head({ title: "Share image", path: "/og", noindex: true, extra: `<style>
html,body{width:1200px;height:630px;overflow:hidden}
.og{position:relative;width:1200px;height:630px;display:grid;grid-template-columns:1fr 430px;align-items:center;padding:0 0 0 84px;background:var(--bone)}
.og h1{font:350 92px/.92 var(--serif);letter-spacing:-.04em}
.og h1 em{font-style:italic;position:relative;z-index:0}
.og h1 em::before{content:"";position:absolute;left:-.04em;right:-.06em;bottom:.1em;height:.34em;background:var(--peach);z-index:-1;border-radius:.18em .5em .24em .42em;transform:skewX(-10deg)}
.og .who{font:600 34px/1 var(--hand);color:var(--sage-deep);transform:rotate(-2.5deg);display:inline-block;margin-bottom:22px}
.og .meta{margin-top:30px;font-size:22px;color:var(--muted)}
.og .pic{position:relative;height:630px}
.og .pic .a{position:absolute;left:30px;right:40px;top:96px;bottom:0;border-radius:999px 999px 0 0;background:radial-gradient(120% 70% at 50% 0%,#e9eee5 0%,var(--sage-tint) 55%,#d2dccd 100%)}
.og .pic img{position:absolute;bottom:0;left:50%;transform:translateX(-50%);height:560px;width:auto;max-width:none}
</style>` })}
<body>
<div class="og">
  <div>
    <p class="who">${esc(me.name)}</p>
    <h1>${esc(hero.headline[0])}<br>${esc(hero.headline[1])}<br><em>${esc(hero.highlight)}</em></h1>
    <p class="meta">Oral Roberts University · Class of 2030 · Tulsa, OK</p>
  </div>
  <div class="pic"><div class="a"></div><img src="/assets/maxwell-suit.webp" alt=""></div>
</div>
</body>
</html>`
);

/* ------------------------------------------------------------------ */
/* 404                                                                 */
/* ------------------------------------------------------------------ */
writeFileSync(
  OUT + "404.html",
  `${head({ title: `Not found · ${me.name}`, path: "/404", noindex: true })}
<body>
${nav}
<main class="page">
  <div class="wrap">
    <p class="eyebrow">404</p>
    <h1 class="display">This page took the night off.</h1>
    <p class="lead">The link might be old, or it never existed. Everything you need is on the home page.</p>
    <div class="page-cta"><a class="btn magnetic" href="/">Go home <span class="chip">${icon.right}</span></a><a class="btn ghost magnetic" href="/#contact">Get in touch</a></div>
  </div>
</main>
<script src="${JS}" defer></script>
</body>
</html>`
);

/* ------------------------------------------------------------------ */
/* Contact card + robots                                               */
/* ------------------------------------------------------------------ */
const vcf = [
  "BEGIN:VCARD",
  "VERSION:3.0",
  "N:Wovchko;Maxwell;;;",
  `FN:${me.name}`,
  "ORG:Oral Roberts University",
  "TITLE:Student",
  `EMAIL;TYPE=INTERNET:${me.email}`,
  me.phone ? `TEL;TYPE=CELL:${tel}` : "",
  `URL:${site.url}`,
  "ADR;TYPE=HOME:;;;Tulsa;OK;;USA",
  "NOTE:Class of 2030. Founder of DarkDorms.",
  "END:VCARD",
]
  .filter(Boolean)
  .join("\r\n");
writeFileSync(OUT + "maxwell-wovchko.vcf", vcf + "\r\n");
writeFileSync(OUT + "robots.txt", `User-agent: *\nAllow: /\nDisallow: /og\n`);

console.log("built", OUT, CSS, JS, hasPdf ? "(with PDF)" : "(no PDF yet)");
