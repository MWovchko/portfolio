# maxwellwovchko

Maxwell's everyday "get to know me" page: a short one-page site he can hand to anyone who wants to learn more about him. Who he is, what he has done, his résumé, people who can vouch for him and how to reach him.

It is informational, not a job pitch. Keep out "looking for work", "hire me", internship asks and anything that reads like a freelancer or contractor.

It is its own Vercel project and does not touch the main portfolio at maxwell-wovchko.vercel.app.

## What is on the page

| Section | What it does |
| --- | --- |
| Hero | "College student, founder and drummer.", a short intro, what he is doing right now, and buttons to get in touch or see the résumé |
| About me | Where he is from and where he is now (with a hand-drawn circle), four quick facts and a line on what drum corps taught him |
| DarkDorms | His first business, told as a scroll story: the strip slides under the door and the room goes dark |
| Timeline | What he has done so far, newest first, with dates on a rail. Current items get a live dot. Links to his references |
| Résumé | A picture of the one-page résumé, his skills, a PDF download and a link to the full résumé page |
| Contact | Email, text, copy buttons, save contact, socials |

The badge next to the photo carries his motto: **Show up prepared. Finish what you start.**

## Editing

- All text lives in `content.mjs`. Change it, then run `node build.mjs`. The site is written to `site/`.
- Timeline items need `when`, `kind`, `role`, `org`, `where` and `detail`. A `when` with "now" in it gets the live dot.
- `me.phone` shows the "Text me" button and puts the number in the contact file.
- References: fill in each entry in `references` and set `pending: false`.
- After changing the résumé or the headline, run `npm run render` on a computer with Playwright. It refreshes `assets/maxwell-wovchko-resume.pdf` (must stay one page), `assets/resume-preview.jpg` (the picture in the résumé section) and the link preview `assets/og.jpg`. Commit all three.
- If a custom domain is connected, change `site.url` in `content.mjs`.

Pages: `/`, `/references`, `/resume`, `/maxwell-wovchko.vcf` (save contact) and a 404. `/og` is only the source for the link-preview image.

## Deploy

Live at https://maxwellwovchko.vercel.app (the old maxwell-summit.vercel.app address redirects there).

Vercel project `maxwellwovchko` (team maxwell-3576), root directory `maxwellwovchko`, production branch `claude/project-thread-1rbenm`. Pushing to that branch deploys. No npm install is needed.
