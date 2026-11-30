# Summit site (maxwell-summit)

A separate, static networking site for Summit 2027 in San Diego. It is its own Vercel project and does not touch the main portfolio at maxwell-wovchko.vercel.app.

- Edit `content.mjs` (all text, experience, references), then `npm install && node build.mjs`. Output goes to `site/`.
- Designs: `/letterhead`, `/night`, `/card`, each with `/references`. `/` is a chooser.
- `/maxwell-wovchko.vcf` is the "Save contact" file. Add a phone number in `me.phone` to include it.
- When a custom domain is connected, change `site.url` in `content.mjs` (it drives the QR code and the contact file).

Live: https://maxwell-summit.vercel.app (Vercel project `maxwell-summit`, root directory `summit`, production branch `claude/project-thread-1rbenm`).
