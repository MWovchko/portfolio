// Builds the static Summit site into ./site from content.mjs.
// Three designs: /letterhead, /night, /card (each with /references), plus a chooser at /.
import { mkdirSync, writeFileSync, copyFileSync, rmSync, readdirSync } from "node:fs";
import { me, now, experience, education, skills, interests, references, site } from "./content.mjs";

const OUT = new URL("./site/", import.meta.url).pathname;
rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT + "img", { recursive: true });
for (const f of readdirSync(new URL("./assets/", import.meta.url))) copyFileSync(new URL("./assets/" + f, import.meta.url), OUT + "img/" + f);

const esc = (s = "") => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const todo = (text, on) => (on ? `<span class="todo" title="Still to fill in">${esc(text)}</span>` : esc(text));
const write = (path, html) => {
  mkdirSync(OUT + path, { recursive: true });
  writeFileSync(OUT + path + "index.html", html);
};

const favicon = `data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="12" fill="#0c0d0c"/><text x="32" y="42" font-family="Georgia,serif" font-size="28" fill="#f4f3ef" text-anchor="middle">MW</text></svg>`
)}`;

const page = ({ title, desc = me.short, fonts, css, body, theme = "#f4f3ef", script = "" }) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta property="og:title" content="${esc(me.name)}">
<meta property="og:description" content="${esc(me.short)}">
<meta property="og:image" content="${site.url}/img/maxwell-suit.webp">
<meta name="theme-color" content="${theme}">
<link rel="icon" href="${favicon}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?${fonts}&display=swap">
<style>
*,*::before,*::after{box-sizing:border-box}
html{-webkit-text-size-adjust:100%}
body{margin:0;-webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility}
img{max-width:100%;display:block}
a{color:inherit}
p,h1,h2,h3,ul{margin:0}
ul{padding:0;list-style:none}
.todo{text-decoration:underline dashed;text-decoration-thickness:1px;text-underline-offset:3px;opacity:.7}
.sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}
${css}
</style>
</head>
<body>
${body}
${script}
</body>
</html>`;

// ---------- vCard ----------
const vcf = [
  "BEGIN:VCARD",
  "VERSION:3.0",
  "N:Wovchko;Maxwell;;;",
  `FN:${me.name}`,
  "ORG:DarkDorms",
  "TITLE:Founder",
  `EMAIL;TYPE=INTERNET:${me.email}`,
  me.phone ? `TEL;TYPE=CELL:${me.phone}` : "",
  `URL:${site.url}`,
  "URL:https://darkdorms.com",
  `ADR;TYPE=HOME:;;;Tulsa;OK;;USA`,
  `NOTE:${site.event}. Student at Oral Roberts University, Class of 2030.`,
  "END:VCARD",
].filter(Boolean).join("\r\n");
writeFileSync(OUT + "maxwell-wovchko.vcf", vcf + "\r\n");

import QRCode from "qrcode";
const qrSvg = (await QRCode.toString(site.url, { type: "svg", margin: 2, color: { dark: "#0c0d0cff", light: "#f4f3efff" } })).replace("<svg ", '<svg role="img" aria-label="QR code for this site" ');

const linkList = (cls = "") =>
  me.links.map((l) => `<li class="${cls}"><span class="lbl">${esc(l.label)}</span> <a href="${l.href}"${l.href.startsWith("http") ? ' target="_blank" rel="noopener"' : ""}>${esc(l.text)}</a></li>`).join("");

const refItems = (render) => references.map((r, i) => render(r, i)).join("");
const refPhone = (r) => (r.phone ? `<a href="tel:${esc(r.phone)}">${esc(r.phone)}</a>` : `<span class="todo">Phone to add</span>`);
const refEmail = (r) => (r.email ? `<a href="mailto:${esc(r.email)}">${esc(r.email)}</a>` : "");

/* =====================================================================
   A. LETTERHEAD  (black / bone / sage, set like a printed CV)
   ===================================================================== */
const A_FONTS = "family=Newsreader:ital,opsz,wght@0,6..72,300..600;1,6..72,300..500&family=IBM+Plex+Mono:wght@400;500";
const A_CSS = `
:root{--paper:#f4f3ef;--paper-2:#ebeae4;--ink:#0c0d0c;--muted:#5c615c;--rule:rgba(12,13,12,.13);--sage:#8fa98f;--sage-deep:#4f6b55}
body{background:var(--paper);color:var(--ink);font:400 18px/1.6 "Newsreader",Georgia,serif;font-optical-sizing:auto}
::selection{background:#c9d6c6}
.mono{font-family:"IBM Plex Mono",ui-monospace,monospace;font-size:11.5px;letter-spacing:.07em;text-transform:uppercase}
.sheet{max-width:1040px;margin:0 auto;padding:40px 32px 64px}
.top{display:flex;justify-content:space-between;gap:16px;color:var(--muted);padding-bottom:40px}
.top a{text-decoration:none;border-bottom:1px solid var(--rule)}
.top a:hover{color:var(--ink);border-color:var(--ink)}
.mast{display:grid;grid-template-columns:1fr 290px;gap:40px;align-items:end;border-bottom:1.5px solid var(--ink)}
.mast h1{font-weight:300;font-size:clamp(52px,9vw,112px);line-height:.88;letter-spacing:-.035em;padding-bottom:28px}
.mast h1 span{display:block;font-style:italic;color:var(--sage-deep);font-weight:300}
.mast .pic{align-self:end;margin-bottom:-1.5px;position:relative}
.mast .pic img{width:100%;height:auto;filter:saturate(.9) contrast(1.02)}
.lede{display:grid;grid-template-columns:200px 1fr;gap:40px;padding:36px 0 44px;border-bottom:1px solid var(--rule)}
.lede .k{color:var(--muted);line-height:1.9;padding-top:6px}
.lede p{max-width:640px}
.lede p:first-child{font-size:clamp(21px,2.3vw,25px);line-height:1.45;margin-bottom:18px;text-wrap:pretty}
.lede p+p{color:#2c302c}
.row{display:grid;grid-template-columns:200px 1fr;gap:40px;padding:30px 0;border-bottom:1px solid var(--rule)}
.row .k{color:var(--muted);padding-top:7px}
h2.sect{font-weight:400;font-size:13px;font-family:"IBM Plex Mono",monospace;letter-spacing:.07em;text-transform:uppercase;color:var(--sage-deep);padding:56px 0 10px;border-bottom:1.5px solid var(--ink)}
h2.sect b{font-weight:500;color:var(--ink);margin-right:14px}
.job h3{font-weight:500;font-size:22px;line-height:1.25}
.job h3 i{font-weight:300;color:var(--muted)}
.job .where{color:var(--muted);font-size:16px;margin:2px 0 10px}
.job li{max-width:620px;padding-left:18px;position:relative;margin-top:6px}
.job li::before{content:"";position:absolute;left:0;top:.8em;width:8px;height:1px;background:var(--sage-deep)}
.now-facts{display:grid;grid-template-columns:repeat(3,1fr);gap:0;margin:18px 0 6px;border-top:1px solid var(--rule)}
.now-facts div{padding:14px 18px 0 0}
.now-facts b{display:block;font-weight:300;font-size:clamp(30px,4vw,44px);letter-spacing:-.02em;font-variant-numeric:oldstyle-nums;line-height:1.1}
.now-facts span{font-size:15px;color:var(--muted)}
.next{columns:2;column-gap:40px;margin-top:20px;max-width:640px}
.next li{break-inside:avoid;padding:6px 0;border-bottom:1px dotted var(--rule);font-size:16.5px}
.next li::before{content:"○ ";color:var(--sage-deep)}
.cols{display:grid;grid-template-columns:repeat(3,1fr);gap:28px}
.cols h4{font:500 11.5px "IBM Plex Mono",monospace;letter-spacing:.07em;text-transform:uppercase;margin:0 0 8px}
.cols li{font-size:16.5px;line-height:1.45;padding:3px 0}
.contact{display:grid;grid-template-columns:200px 1fr;gap:40px;padding:44px 0 10px}
.contact ul{font-size:20px;line-height:1.9}
.contact .lbl{display:inline-block;width:110px;font:400 11.5px "IBM Plex Mono",monospace;letter-spacing:.07em;text-transform:uppercase;color:var(--muted)}
.contact a{text-decoration-thickness:1px;text-underline-offset:4px;text-decoration-color:var(--sage)}
.contact a:hover{text-decoration-color:var(--ink)}
.save{display:inline-block;margin-top:26px;padding:12px 18px 11px;border:1.5px solid var(--ink);text-decoration:none;font:500 12px "IBM Plex Mono",monospace;letter-spacing:.08em;text-transform:uppercase;transition:background .15s,color .15s}
.save:hover{background:var(--ink);color:var(--paper)}
.save + .save{margin-left:10px;border-color:var(--rule)}
.foot{display:flex;justify-content:space-between;gap:16px;flex-wrap:wrap;color:var(--muted);border-top:1.5px solid var(--ink);margin-top:56px;padding-top:14px}
.refs li{display:grid;grid-template-columns:200px 1fr auto;gap:40px;padding:26px 0;border-bottom:1px solid var(--rule);align-items:baseline}
.refs h3{font-weight:500;font-size:22px}
.refs .rel{color:var(--muted);font-size:16.5px}
.refs .num{font:400 13px "IBM Plex Mono",monospace;text-align:right;line-height:1.8}
.note{max-width:640px;color:#2c302c;font-size:19px;padding:28px 0 6px}
@media (max-width:760px){
  .hide-sm{display:none}
  .sheet{padding:22px 18px 48px}
  .top{padding-bottom:28px}
  .mast{grid-template-columns:1fr 128px;gap:12px}
  .mast h1{padding-bottom:18px}
  .lede,.row,.contact{grid-template-columns:1fr;gap:6px}
  .row .k,.lede .k{padding-top:0}
  .now-facts{grid-template-columns:1fr 1fr}
  .next{columns:1}
  .cols{grid-template-columns:1fr;gap:18px}
  .refs li{grid-template-columns:1fr;gap:4px}
  .refs .num{text-align:left}
  .contact .lbl{width:92px}
  .contact ul{font-size:17px}
  .save + .save{margin-left:0;margin-top:10px}
}
@media print{.top,.save{display:none}.sheet{padding:0}}
`;
const aTop = (here) => `<div class="top mono"><span><span class="hide-sm">${esc(me.location)} &nbsp;·&nbsp; </span>${esc(site.event)}</span><span>${
  here === "refs" ? `<a href="../">← Back to profile</a>` : `<a href="references/">References</a>`
}</span></div>`;
const aFoot = `<div class="foot mono"><span>Maxwell Wovchko</span><span>Set in Newsreader &amp; Plex Mono</span></div>`;

write("letterhead/", page({
  title: `${me.name}`,
  fonts: A_FONTS,
  css: A_CSS,
  body: `<main class="sheet">
${aTop()}
<header class="mast">
  <h1>Maxwell<span>Wovchko</span></h1>
  <div class="pic"><img src="/img/maxwell-suit.webp" alt="Maxwell Wovchko in a dark suit and sage tie" width="510" height="803"></div>
</header>
<section class="lede">
  <div class="k mono">Founder, DarkDorms<br>ORU, Class of 2030<br>From ${esc(me.hometown)}</div>
  <div>${me.intro.map((p) => `<p>${esc(p)}</p>`).join("")}</div>
</section>

<h2 class="sect"><b>I.</b>Now</h2>
<div class="row">
  <div class="k mono">Since 2026</div>
  <div>
    <p style="font-size:22px;font-weight:500">${esc(now.name)} <i style="font-weight:300;color:var(--muted)">— <a href="${now.url}" target="_blank" rel="noopener">darkdorms.com</a></i></p>
    <p style="max-width:620px;margin-top:4px">${esc(now.line)} Students order through Stripe, and a fellow ORU student texts them and drops the strip at their room.</p>
    <div class="now-facts">${now.facts.map(([v, l]) => `<div><b>${esc(v)}</b><span>${esc(l)}</span></div>`).join("")}</div>
    <ul class="next">${now.next.map((n) => `<li>${esc(n)}</li>`).join("")}</ul>
  </div>
</div>

<h2 class="sect"><b>II.</b>Experience</h2>
${experience.map((j) => `<div class="row job">
  <div class="k mono">${todo(j.date, j.dateTodo)}</div>
  <div>
    <h3>${esc(j.role)}, <i>${esc(j.org)}</i></h3>
    <p class="where">${esc(j.place)}</p>
    <ul>${j.points.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>
  </div>
</div>`).join("")}

<h2 class="sect"><b>III.</b>Education &amp; skills</h2>
${education.map((e) => `<div class="row job"><div class="k mono">${esc(e.date)}</div><div><h3>${esc(e.school)}</h3><p class="where">${esc(e.detail)} · Tulsa, Oklahoma</p></div></div>`).join("")}
<div class="row">
  <div class="k mono">What I bring</div>
  <div class="cols">${Object.entries(skills).map(([k, v]) => `<div><h4>${esc(k)}</h4><ul>${v.map((s) => `<li>${esc(s)}</li>`).join("")}</ul></div>`).join("")}</div>
</div>
<div class="row">
  <div class="k mono">Off the clock</div>
  <div><p>${interests.map(esc).join(", ")}.</p></div>
</div>

<h2 class="sect"><b>IV.</b>Get in touch</h2>
<section class="contact">
  <div class="k mono" style="color:var(--muted);padding-top:10px">Looking for</div>
  <div>
    <p style="font-size:21px;max-width:620px">${esc(me.lookingFor)} ${esc(me.availability)}</p>
    <ul style="margin-top:22px">${linkList()}</ul>
    <a class="save" href="/maxwell-wovchko.vcf" download>Add to contacts</a>
    <a class="save" href="references/">References</a>
  </div>
</section>
${aFoot}
</main>`,
}));

write("letterhead/references/", page({
  title: `References · ${me.name}`,
  fonts: A_FONTS,
  css: A_CSS,
  body: `<main class="sheet">
${aTop("refs")}
<header class="mast" style="grid-template-columns:1fr"><h1>References<span>for Maxwell Wovchko</span></h1></header>
<p class="note">These people have agreed to speak about my work. Please reach out to them directly, or email me and I'll make the introduction.</p>
<ul class="refs">${refItems((r, i) => `<li>
  <div class="mono" style="color:var(--muted)">${String(i + 1).padStart(2, "0")} · ${esc(r.org)}</div>
  <div><h3>${todo(r.name, r.todo)}</h3><p class="rel">${todo(r.title, r.todo)} · ${esc(r.relation)}</p></div>
  <div class="num">${refPhone(r)}<br>${refEmail(r)}</div>
</li>`)}</ul>
<section class="contact"><div></div><div><a class="save" href="mailto:${me.email}">Email Maxwell</a> <a class="save" href="../">Back to profile</a></div></section>
${aFoot}
</main>`,
}));

/* =====================================================================
   B. NIGHT  (the Neon palette: gel blue, violet, coral, peach on ink-indigo)
   ===================================================================== */
const B_FONTS = "family=Bricolage+Grotesque:opsz,wght@12..96,400..800&family=Figtree:wght@400;500;600";
const B_CSS = `
:root{--bg:#0a0a22;--bg-2:#121037;--text:#f4efff;--muted:#a6a2cf;--dim:#6d6a9a;--line:rgba(170,160,255,.16);--blue:#6f7bff;--violet:#b14dff;--coral:#ff6f91;--peach:#ffb38a}
body{background:var(--bg);color:var(--text);font:400 17px/1.6 "Figtree",system-ui,sans-serif}
::selection{background:var(--coral);color:var(--bg)}
.gel{position:fixed;top:0;left:0;right:0;height:3px;z-index:5;background:linear-gradient(90deg,#4f5bff,#b14dff 45%,#ff6f91 75%,#ffb38a)}
.split{display:grid;grid-template-columns:minmax(360px,44vw) 1fr;min-height:100vh}
.side{position:sticky;top:0;height:100vh;overflow:hidden;background:var(--bg-2)}
.side img{width:100%;height:100%;object-fit:cover;object-position:50% 18%}
.side::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(10,10,34,0) 45%,rgba(10,10,34,.92) 88%)}
.id{position:absolute;left:clamp(22px,3.4vw,48px);right:clamp(22px,3.4vw,48px);bottom:clamp(24px,4vh,44px);z-index:2}
.id h1{font-family:"Bricolage Grotesque",sans-serif;font-weight:700;font-size:clamp(46px,5.6vw,86px);line-height:.9;letter-spacing:-.045em}
.id p{color:#d9d4f5;margin-top:14px;max-width:420px}
.btns{display:flex;gap:10px;flex-wrap:wrap;margin-top:22px}
.btn{display:inline-flex;align-items:center;gap:8px;padding:11px 16px;border-radius:6px;font-weight:600;font-size:15px;text-decoration:none;border:1px solid rgba(244,239,255,.3);transition:border-color .15s,background .15s}
.btn:hover{border-color:var(--peach)}
.btn.solid{background:var(--text);color:var(--bg);border-color:var(--text)}
.btn.solid:hover{background:var(--peach);border-color:var(--peach)}
.main{padding:clamp(48px,10vh,110px) clamp(22px,6vw,96px) 64px;max-width:820px}
.kicker{font-size:13px;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:var(--peach);display:flex;align-items:center;gap:12px}
.kicker::before{content:"";width:22px;height:1px;background:currentColor}
.big{font-family:"Bricolage Grotesque",sans-serif;font-weight:500;font-size:clamp(26px,2.9vw,38px);line-height:1.2;letter-spacing:-.02em;margin:22px 0 22px;text-wrap:balance}
.body p{color:var(--muted);max-width:620px}
.body p+p{margin-top:14px}
section{padding-top:72px}
h2{font-family:"Bricolage Grotesque",sans-serif;font-weight:600;font-size:15px;letter-spacing:.02em;color:var(--muted);padding-bottom:14px;border-bottom:1px solid var(--line);margin-bottom:6px;display:flex;justify-content:space-between}
h2 span{color:var(--dim);font-weight:400}
.venture{display:grid;grid-template-columns:1fr auto;gap:18px;align-items:start;padding:22px 0 6px}
.venture h3{font-family:"Bricolage Grotesque",sans-serif;font-size:30px;font-weight:700;letter-spacing:-.03em}
.venture h3 a{text-decoration:none;background:linear-gradient(90deg,var(--coral),var(--peach)) 0 100%/100% 2px no-repeat;padding-bottom:2px}
.venture p{color:var(--muted);max-width:520px;margin-top:6px}
.status{justify-self:start;font-size:13px;color:var(--peach);border:1px solid rgba(255,179,138,.35);padding:5px 10px;border-radius:999px;white-space:nowrap}
.facts{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin:22px 0 8px}
.facts div{background:rgba(140,130,255,.07);border:1px solid var(--line);border-radius:8px;padding:14px 16px}
.facts b{display:block;font-family:"Bricolage Grotesque",sans-serif;font-size:26px;font-weight:600;letter-spacing:-.02em}
.facts span{font-size:13.5px;color:var(--muted);line-height:1.35;display:block;margin-top:2px}
.job{display:grid;grid-template-columns:128px 1fr;gap:20px;padding:22px 0;border-bottom:1px solid var(--line)}
.job .d{color:var(--dim);font-size:14px;padding-top:3px;font-variant-numeric:tabular-nums}
.job h3{font-weight:600;font-size:18px}
.job h3 em{font-style:normal;color:var(--muted);font-weight:400}
.job li{color:var(--muted);margin-top:6px;max-width:560px}
.tags{display:flex;flex-wrap:wrap;gap:8px;margin-top:14px}
.tags li{font-size:14px;padding:5px 11px;border-radius:999px;border:1px solid var(--line);color:#d9d4f5}
.grp{padding:18px 0;border-bottom:1px solid var(--line);display:grid;grid-template-columns:128px 1fr;gap:20px}
.grp > b{font-weight:500;color:var(--dim);font-size:14px;padding-top:8px}
.grp .tags{margin-top:0}
.links li{display:grid;grid-template-columns:128px 1fr;gap:20px;padding:12px 0;border-bottom:1px solid var(--line)}
.links .lbl{color:var(--dim);font-size:14px;padding-top:2px}
.links a{text-decoration:none;font-weight:500}
.links a:hover{color:var(--peach)}
.foot{color:var(--dim);font-size:13px;padding-top:64px;display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap}
.foot a{color:var(--muted)}
.ref{padding:22px 0;border-bottom:1px solid var(--line);display:grid;grid-template-columns:1fr auto;gap:20px}
.ref h3{font-family:"Bricolage Grotesque",sans-serif;font-size:22px;font-weight:600;letter-spacing:-.01em}
.ref p{color:var(--muted);font-size:15.5px}
.ref .num{text-align:right;font-size:15px;line-height:1.8}
.ref .org{color:var(--peach);font-size:13px;font-weight:600;letter-spacing:.06em;text-transform:uppercase;margin-bottom:4px}
@media (max-width:880px){
  .split{grid-template-columns:1fr}
  .side{position:relative;height:auto;aspect-ratio:3/3.6;max-height:82vh}
  .job,.grp,.links li{grid-template-columns:1fr;gap:4px}
  .grp > b{padding-top:0}
  .facts{grid-template-columns:1fr;gap:8px}
  .facts div{display:flex;align-items:baseline;gap:12px}
  .facts b{font-size:22px;min-width:96px}
  .venture{grid-template-columns:1fr}
  .ref{grid-template-columns:1fr}
  .ref .num{text-align:left}
  section{padding-top:56px}
}
`;
const bSide = (sub) => `<aside class="side">
  <img src="/img/maxwell-neon.jpg" alt="Portrait of Maxwell Wovchko lit in blue and coral" width="387" height="516">
  <div class="id">
    <h1>Maxwell<br>Wovchko</h1>
    <p>${sub}</p>
    <div class="btns">
      <a class="btn solid" href="/maxwell-wovchko.vcf" download>Save my contact</a>
      <a class="btn" href="mailto:${me.email}">Email</a>
    </div>
  </div>
</aside>`;
const bFoot = (refs) => `<div class="foot"><span>${esc(site.event)}</span><span>${refs ? `<a href="../">Back to profile</a>` : `<a href="references/">References</a>`} · Tulsa, OK</span></div>`;

write("night/", page({
  title: me.name,
  fonts: B_FONTS,
  css: B_CSS,
  theme: "#0a0a22",
  body: `<div class="gel"></div>
<div class="split">
${bSide("Founder of DarkDorms. ORU, Class of 2030. Snare drummer.")}
<main class="main">
  <p class="kicker">Hello from ${esc(site.event)}</p>
  <p class="big">I start small businesses, I play drums, and I'm in my first year at Oral Roberts University.</p>
  <div class="body">${me.intro.map((p) => `<p>${esc(p)}</p>`).join("")}</div>

  <section>
    <h2>Now <span>November 2026</span></h2>
    <div class="venture">
      <div><h3><a href="${now.url}" target="_blank" rel="noopener">${esc(now.name)}</a></h3><p>${esc(now.line)}</p></div>
      <span class="status">Restocking</span>
    </div>
    <div class="facts">${now.facts.map(([v, l]) => `<div><b>${esc(v)}</b><span>${esc(l)}</span></div>`).join("")}</div>
  </section>

  <section>
    <h2>Experience <span>${experience.length} roles</span></h2>
    ${experience.map((j) => `<div class="job"><div class="d">${todo(j.date, j.dateTodo)}</div><div><h3>${esc(j.role)} <em>at ${esc(j.org)}</em></h3><ul>${j.points.map((p) => `<li>${esc(p)}</li>`).join("")}</ul></div></div>`).join("")}
    ${education.map((e) => `<div class="job"><div class="d">${esc(e.date)}</div><div><h3>Student <em>at ${esc(e.school)}</em></h3><ul><li>${esc(e.detail)}, Tulsa, Oklahoma.</li></ul></div></div>`).join("")}
  </section>

  <section>
    <h2>Skills <span>and what I do for fun</span></h2>
    ${Object.entries(skills).map(([k, v]) => `<div class="grp"><b>${esc(k)}</b><ul class="tags">${v.map((s) => `<li>${esc(s)}</li>`).join("")}</ul></div>`).join("")}
    <div class="grp"><b>Fun</b><ul class="tags">${interests.map((s) => `<li>${esc(s)}</li>`).join("")}</ul></div>
  </section>

  <section>
    <h2>Let's stay in touch <span>${esc(me.availability)}</span></h2>
    <p class="body" style="padding:18px 0 8px"><span style="color:var(--muted)">${esc(me.lookingFor)}</span></p>
    <ul class="links">${linkList()}<li><span class="lbl">References</span> <a href="references/">See who can vouch for me →</a></li></ul>
  </section>
  ${bFoot()}
</main>
</div>`,
}));

write("night/references/", page({
  title: `References · ${me.name}`,
  fonts: B_FONTS,
  css: B_CSS,
  theme: "#0a0a22",
  body: `<div class="gel"></div>
<div class="split">
${bSide("References for my work at DarkDorms, Church of the City, the Colt Cadets and ORU.")}
<main class="main">
  <p class="kicker">References</p>
  <p class="big">People who have worked with me and are happy to talk about it.</p>
  <div class="body"><p>Please reach out directly, or email me and I'll make the introduction.</p></div>
  <section>
    <h2>${references.length} references <span>contact details shared with permission</span></h2>
    ${refItems((r) => `<div class="ref"><div><p class="org">${esc(r.org)}</p><h3>${todo(r.name, r.todo)}</h3><p>${todo(r.title, r.todo)} · ${esc(r.relation)}</p></div><div class="num">${refPhone(r)}<br>${refEmail(r)}</div></div>`)}
  </section>
  ${bFoot(true)}
</main>
</div>`,
}));

/* =====================================================================
   C. CARD  (a business card you can hand over on a phone, then a one-page dossier)
   ===================================================================== */
const C_FONTS = "family=Archivo:wdth,wght@62..125,400..800&family=IBM+Plex+Mono:wght@400;500";
const C_CSS = `
:root{--ink:#0c0d0c;--ink-2:#161816;--bone:#f4f3ef;--bone-2:#e6e5de;--muted:#5c615c;--sage:#8fa98f;--sage-deep:#4f6b55;--peach:#ffb38a}
body{background:var(--ink);color:var(--bone);font:400 17px/1.55 "Archivo",system-ui,sans-serif;font-stretch:100%}
.mono{font-family:"IBM Plex Mono",monospace;font-size:12px;letter-spacing:.06em;text-transform:uppercase}
.hero{min-height:100svh;display:grid;grid-template-columns:1fr minmax(320px,580px);gap:clamp(32px,6vw,90px);align-items:center;max-width:1240px;margin:0 auto;padding:40px clamp(18px,5vw,56px)}
.hero h1{font-stretch:68%;font-weight:800;font-size:clamp(56px,8.6vw,128px);line-height:.86;letter-spacing:-.02em;text-transform:uppercase}
.hero .sub{color:#b9bdb7;max-width:430px;margin-top:22px;font-size:18px}
.hero .meta{color:var(--sage);margin-bottom:26px}
.actions{display:flex;flex-wrap:wrap;gap:10px;margin-top:30px}
.act{font:500 12.5px "IBM Plex Mono",monospace;letter-spacing:.06em;text-transform:uppercase;padding:13px 16px;border:1px solid #3a3d3a;color:var(--bone);text-decoration:none;background:none;cursor:pointer;transition:border-color .15s,background .15s,color .15s}
.act:hover{border-color:var(--bone)}
.act.go{background:var(--bone);color:var(--ink);border-color:var(--bone)}
.act.go:hover{background:var(--sage);border-color:var(--sage)}
.stage{perspective:1600px}
.card{position:relative;width:100%;aspect-ratio:3.5/2;transform-style:preserve-3d;transition:transform .8s cubic-bezier(.2,.7,.2,1);transform:rotate(-2.5deg);cursor:pointer}
.card.flip{transform:rotate(-2.5deg) rotateY(180deg)}
.face{position:absolute;inset:0;backface-visibility:hidden;-webkit-backface-visibility:hidden;border-radius:6px;overflow:hidden;box-shadow:0 30px 60px -20px rgba(0,0,0,.8),0 2px 0 rgba(255,255,255,.04) inset}
.front{background:var(--bone);color:var(--ink);display:grid;grid-template-columns:1fr 38%}
.front .txt{padding:7% 0 7% 8%;display:flex;flex-direction:column;justify-content:space-between}
.front .nm{font-stretch:72%;font-weight:800;font-size:clamp(24px,3.3vw,40px);line-height:.92;text-transform:uppercase;letter-spacing:-.01em}
.front .role{font-size:clamp(12px,1.25vw,15px);margin-top:8px;color:#383b38;line-height:1.35}
.front .lines{font:400 clamp(9px,.95vw,11.5px)/1.7 "IBM Plex Mono",monospace;letter-spacing:.03em}
.front .lines b{color:var(--sage-deep);font-weight:500}
.front .ph{position:relative;background:linear-gradient(180deg,#dfe6db,#c9d6c6)}
.front .ph img{position:absolute;bottom:0;left:50%;transform:translateX(-50%);height:96%;width:auto;max-width:none}
.back{background:var(--sage-deep);color:var(--bone);transform:rotateY(180deg);display:grid;grid-template-columns:1fr auto;align-items:center;gap:6%;padding:7% 8%}
.back .q{width:clamp(110px,15vw,180px);background:var(--bone);padding:4px;border-radius:3px}
.back .q svg{display:block;width:100%;height:auto}
.back h2{font-stretch:72%;font-weight:800;font-size:clamp(22px,2.8vw,34px);line-height:.95;text-transform:uppercase}
.back p{font-size:clamp(11px,1.1vw,14px);opacity:.85;margin-top:10px}
.hint{color:#7d817b;text-align:center;margin-top:20px}
.dossier{background:var(--bone);color:var(--ink);min-height:70vh}
.wrap{max-width:1240px;margin:0 auto;padding:clamp(48px,8vw,96px) clamp(18px,5vw,56px)}
.blk{display:grid;grid-template-columns:repeat(12,1fr);gap:0 24px;border-top:4px solid var(--ink);padding:14px 0 56px}
.blk > .lab{grid-column:1/4}
.blk > .bd{grid-column:4/13}
.lab{color:var(--muted)}
.lab b{display:block;color:var(--ink);font:800 26px/1 "Archivo",sans-serif;font-stretch:72%;text-transform:uppercase;letter-spacing:0;margin-top:6px}
.intro p{font-size:clamp(20px,2.1vw,26px);line-height:1.38;max-width:780px;letter-spacing:-.005em}
.intro p+p{font-size:18px;line-height:1.55;color:#3a3d3a;margin-top:16px;max-width:680px}
.vent{display:grid;grid-template-columns:repeat(3,1fr);border-left:1px solid #cfcfc7;margin-top:22px}
.vent div{border-right:1px solid #cfcfc7;padding:4px 16px 0}
.vent b{display:block;font-stretch:80%;font-weight:700;font-size:clamp(28px,3.4vw,44px);line-height:1.05}
.vent span{font-size:14px;color:var(--muted)}
.tbl{width:100%;border-collapse:collapse}
.tbl td{padding:16px 0;border-bottom:1px solid #cfcfc7;vertical-align:top}
.tbl tr:first-child td{padding-top:4px}
.tbl .d{width:24%;color:var(--muted)}
.tbl h3{font-size:20px;font-weight:700;letter-spacing:-.01em}
.tbl h3 span{font-weight:400;color:var(--muted)}
.tbl li{color:#3a3d3a;margin-top:4px;max-width:620px}
.sk{display:grid;grid-template-columns:repeat(4,1fr);gap:24px}
.sk h4{margin:0 0 8px}
.sk li{padding:4px 0;border-bottom:1px solid #dcdcd4;font-size:15.5px}
.ct{display:grid;grid-template-columns:1fr 1fr;gap:24px}
.ct ul li{padding:10px 0;border-bottom:1px solid #cfcfc7;display:flex;justify-content:space-between;gap:12px}
.ct ul li a{font-weight:600;text-decoration:none}
.ct ul li a:hover{color:var(--sage-deep)}
.ct .lbl{color:var(--muted);font:400 12px "IBM Plex Mono",monospace;letter-spacing:.06em;text-transform:uppercase;padding-top:3px}
.dossier .act{border-color:var(--ink);color:var(--ink)}
.dossier .act.go{background:var(--ink);color:var(--bone)}
.dossier .act.go:hover{background:var(--sage-deep);border-color:var(--sage-deep)}
.end{display:flex;justify-content:space-between;color:var(--muted);flex-wrap:wrap;gap:10px;padding-top:8px}
.rf{display:grid;grid-template-columns:repeat(2,1fr);gap:24px}
.rf li{border-top:1px solid var(--ink);padding:12px 0 18px}
.rf h3{font-size:22px;font-weight:700;margin-top:6px}
.rf p{color:#3a3d3a;font-size:15.5px}
.rf .num{margin-top:10px;font:400 13px/1.7 "IBM Plex Mono",monospace}
@media (max-width:860px){
  .hero{grid-template-columns:1fr;min-height:auto;padding-top:36px;padding-bottom:56px;gap:34px}
  .hero .stage{order:-1}
  .blk > .lab,.blk > .bd{grid-column:1/-1}
  .blk > .lab{margin-bottom:18px}
  .sk{grid-template-columns:1fr 1fr}
  .ct,.rf{grid-template-columns:1fr}
  .tbl .d{width:30%;font-size:11px}
  .vent div{padding:4px 10px 0}
}
@media (prefers-reduced-motion:reduce){.card{transition:none}}
`;
const cCard = `<div class="stage">
  <div class="card" id="card" role="button" tabindex="0" aria-label="Business card. Tap to flip for a QR code.">
    <div class="face front">
      <div class="txt">
        <div><div class="nm">Maxwell<br>Wovchko</div><div class="role">Founder, DarkDorms<br>Oral Roberts University ’30</div></div>
        <div class="lines"><b>E</b> ${esc(me.email)}<br>${me.phone ? `<b>T</b> ${esc(me.phone)}<br>` : ""}<b>W</b> darkdorms.com<br><b>L</b> Tulsa, Oklahoma</div>
      </div>
      <div class="ph"><img src="/img/maxwell-suit.webp" alt="Maxwell Wovchko" width="510" height="803"></div>
    </div>
    <div class="face back">
      <div><h2>Scan to keep<br>this page</h2><p>Point a phone camera at the code. It opens this site so you can save my contact.</p></div>
      <div class="q">${qrSvg}</div>
    </div>
  </div>
  <p class="hint mono">Tap the card to flip it</p>
</div>`;
const cScript = `<script>(function(){var c=document.getElementById('card');function f(){c.classList.toggle('flip')}c.addEventListener('click',f);c.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();f()}});var b=document.getElementById('flipbtn');if(b)b.addEventListener('click',f)})();</script>`;

write("card/", page({
  title: me.name,
  fonts: C_FONTS,
  css: C_CSS,
  theme: "#0c0d0c",
  body: `<header class="hero">
  <div>
    <p class="meta mono">Met at ${esc(site.event)}?</p>
    <h1>Maxwell<br>Wovchko</h1>
    <p class="sub">Founder of DarkDorms and a first-year student at Oral Roberts University. Here's everything you need to stay in touch.</p>
    <div class="actions">
      <a class="act go" href="/maxwell-wovchko.vcf" download>Save contact</a>
      <a class="act" href="mailto:${me.email}">Email me</a>
      <button class="act" id="flipbtn" type="button">Show QR</button>
    </div>
  </div>
  ${cCard}
</header>
<main class="dossier"><div class="wrap">
  <section class="blk intro"><div class="lab mono">01<b>About</b></div><div class="bd">${me.intro.map((p) => `<p>${esc(p)}</p>`).join("")}</div></section>
  <section class="blk"><div class="lab mono">02<b>Now</b></div><div class="bd">
    <h3 style="font-size:24px;font-weight:700">DarkDorms <span style="font-weight:400;color:var(--muted)">· <a href="${now.url}" target="_blank" rel="noopener">darkdorms.com</a></span></h3>
    <p style="color:#3a3d3a;margin-top:4px;max-width:640px">${esc(now.line)} A fellow ORU student drops each order at the buyer's room.</p>
    <div class="vent">${now.facts.map(([v, l]) => `<div><b>${esc(v)}</b><span>${esc(l)}</span></div>`).join("")}</div>
  </div></section>
  <section class="blk"><div class="lab mono">03<b>Experience</b></div><div class="bd"><table class="tbl">
    ${experience.map((j) => `<tr><td class="d mono">${todo(j.date, j.dateTodo)}</td><td><h3>${esc(j.role)} <span>· ${esc(j.org)}, ${esc(j.place)}</span></h3><ul>${j.points.map((p) => `<li>${esc(p)}</li>`).join("")}</ul></td></tr>`).join("")}
    ${education.map((e) => `<tr><td class="d mono">${esc(e.date)}</td><td><h3>${esc(e.school)} <span>· ${esc(e.detail)}</span></h3></td></tr>`).join("")}
  </table></div></section>
  <section class="blk"><div class="lab mono">04<b>Skills</b></div><div class="bd"><div class="sk">
    ${Object.entries(skills).map(([k, v]) => `<div><h4 class="mono">${esc(k)}</h4><ul>${v.map((s) => `<li>${esc(s)}</li>`).join("")}</ul></div>`).join("")}
    <div><h4 class="mono">Off hours</h4><ul>${interests.map((s) => `<li>${esc(s)}</li>`).join("")}</ul></div>
  </div></div></section>
  <section class="blk"><div class="lab mono">05<b>Contact</b></div><div class="bd ct">
    <div><p style="font-size:21px;line-height:1.4">${esc(me.lookingFor)}</p><p style="color:var(--muted);margin-top:10px">${esc(me.availability)}</p>
    <div class="actions"><a class="act go" href="/maxwell-wovchko.vcf" download>Save contact</a><a class="act" href="references/">References</a></div></div>
    <ul>${linkList()}</ul>
  </div></section>
  <div class="end mono"><span>Maxwell Wovchko</span><span>${esc(site.event)}</span></div>
</div></main>`,
  script: cScript,
}));

write("card/references/", page({
  title: `References · ${me.name}`,
  fonts: C_FONTS,
  css: C_CSS,
  theme: "#0c0d0c",
  body: `<header class="hero" style="min-height:auto;padding-top:64px;padding-bottom:64px;grid-template-columns:1fr">
  <div><p class="meta mono"><a href="../" style="color:inherit">← Maxwell Wovchko</a></p><h1>References</h1>
  <p class="sub">People who have worked with me and agreed to talk about it. Reach out directly, or email me and I'll introduce you.</p></div>
</header>
<main class="dossier"><div class="wrap">
  <section class="blk"><div class="lab mono">${String(references.length).padStart(2, "0")}<b>On record</b></div><div class="bd"><ul class="rf">
    ${refItems((r, i) => `<li><p class="mono" style="color:var(--muted)">${String(i + 1).padStart(2, "0")} · ${esc(r.org)}</p><h3>${todo(r.name, r.todo)}</h3><p>${todo(r.title, r.todo)} · ${esc(r.relation)}</p><p class="num">${refPhone(r)}<br>${refEmail(r)}</p></li>`)}
  </ul></div></section>
  <div class="actions" style="margin-top:0"><a class="act go" href="mailto:${me.email}">Email Maxwell</a><a class="act" href="../">Back to profile</a></div>
</div></main>`,
}));

/* =====================================================================
   Chooser at /
   ===================================================================== */
const designs = [
  ["letterhead", "Letterhead", "Bone paper, black ink and the sage from the suit photo. Set like a printed CV, with dates in the margin. The quietest and most formal of the three."],
  ["night", "Night", "The Neon palette from the current site, used with restraint: the gel-lit portrait on one side, a calm reading column on the other."],
  ["card", "Card", "Built for the moment someone asks for your info: a business card that flips to a QR code, a Save contact button, then a one-page dossier."],
];
write("", page({
  title: `${me.name} · Pick a design`,
  fonts: "family=Newsreader:ital,opsz,wght@0,6..72,300..500;1,6..72,300&family=IBM+Plex+Mono:wght@400;500",
  css: `
body{background:#f4f3ef;color:#0c0d0c;font:400 18px/1.55 "Newsreader",Georgia,serif}
.w{max-width:1180px;margin:0 auto;padding:44px 28px 64px}
.mono{font:500 11.5px "IBM Plex Mono",monospace;letter-spacing:.07em;text-transform:uppercase;color:#5c615c}
h1{font-weight:300;font-size:clamp(40px,6vw,72px);letter-spacing:-.03em;line-height:1;margin:14px 0 14px}
h1 i{color:#4f6b55}
.lead{max-width:620px;color:#2c302c}
.g{display:grid;grid-template-columns:repeat(3,1fr);gap:28px;margin-top:44px}
.g a{text-decoration:none;display:block}
.g .shot{aspect-ratio:4/5;overflow:hidden;border:1px solid rgba(12,13,12,.15);background:#ebeae4}
.g .shot img{width:100%;height:100%;object-fit:cover;object-position:top;transition:transform .5s}
.g a:hover .shot img{transform:scale(1.02)}
.g h2{font-weight:500;font-size:24px;margin-top:14px}
.g h2 span{font:500 11.5px "IBM Plex Mono",monospace;color:#5c615c;margin-right:10px}
.g p{color:#5c615c;font-size:16.5px;margin-top:4px}
@media (max-width:820px){.g{grid-template-columns:1fr}.g .shot{aspect-ratio:4/4}}
`,
  body: `<main class="w">
<p class="mono">Three drafts · ${esc(site.event)}</p>
<h1>Maxwell’s networking site, <i>three ways</i></h1>
<p class="lead">Same content in each one. Open them on your phone too, since that's where people will see it. Pick the one that feels most like you, and it becomes the home page.</p>
<div class="g">${designs.map(([slug, name, blurb], i) => `<a href="/${slug}/"><div class="shot"><img src="/img/preview-${slug}.jpg" alt="Preview of the ${name} design" loading="lazy"></div><h2><span>0${i + 1}</span>${name}</h2><p>${blurb}</p></a>`).join("")}</div>
</main>`,
}));

console.log("built", OUT);
