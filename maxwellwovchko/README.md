# maxwellwovchko

Maxwell's everyday portfolio, a short one-page site built on the StoryBrand framework. The visitor (someone hiring for an internship, a part-time job or a team) is the hero, Maxwell is the guide, and every section ends at one clear next step: email him.

It should always read as a college freshman at Oral Roberts University looking for an internship or part-time work, never as a freelancer or contractor.

It is its own Vercel project and does not touch the main portfolio at maxwell-wovchko.vercel.app.

## How the page tells the story

| Section | StoryBrand part | What it does |
| --- | --- | --- |
| Hero | Header + one-liner | What he offers, why it helps, and the "Let's talk" button |
| "Sound familiar?" | Problem + stakes | The villain is flakiness. Its costs get struck through as you scroll |
| "Case in point" | Guide (authority) | The DarkDorms story. Scrolling slides the strip under the door and the room goes dark |
| "Proof, not promises" | Guide (empathy + authority) | Track record, skills, and a link to references |
| "Three steps. No chasing." | Plan + agreement | Send a note, talk for 15 minutes, he shows up ready. Three promises underneath |
| "Let's talk" | Call to action + success | "Have a spot on your team?" Email or text (direct), résumé (transitional), copy, save contact |

The controlling idea everything has to support: **Show up prepared. Finish what you start.**

## Editing

- All text lives in `content.mjs`. Change it, then run `node build.mjs`. The site is written to `site/`.
- Add a phone number in `me.phone` to show a "Text me" button and put it in the contact file.
- References: fill in each entry in `references` and set `pending: false`.
- After changing the résumé or headline, run `npm run render` on a computer with Playwright to refresh `assets/maxwell-wovchko-resume.pdf` and the link preview `assets/og.jpg`, then commit both.
- If a custom domain is connected, change `site.url` in `content.mjs`.

Pages: `/`, `/references`, `/resume`, `/maxwell-wovchko.vcf` (save contact) and a 404. `/og` is only the source for the link-preview image.

## Deploy

Live at https://maxwellwovchko.vercel.app (the old maxwell-summit.vercel.app address redirects there).

Vercel project `maxwellwovchko` (team maxwell-3576), root directory `maxwellwovchko`, production branch `claude/project-thread-1rbenm`. Pushing to that branch deploys. No npm install is needed.
