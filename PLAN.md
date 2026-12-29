# Portfolio Plan

## Goal
A general personal site for my technical work.
Theme throughout: I build tech to help people.

## Pages (tabs)
1. **Home**: an intro (no photo):
   - Software engineering × product thinking
   - Building for people who think tech isn't for them
   - Making an impact and making people's lives easier with tech
2. **Experience**: jobs I've had
3. **Research**: research experience
4. **Projects**: projects I've built

Content comes from my resume. Claude organizes it during the build.

## Navigation
- Top nav with all four tabs, so any page is one click away.
- Every page ends with a subtle link to the next one
  (Home → Experience → Research → Projects). No "click here" wording.

## Design
- Very clean and minimal. Apple-level polish without copying Apple.
- One consistent theme across all pages, set with Impeccable (DESIGN.md).
- Good animations are a priority: fade-ins, smooth page transitions.
- Dark mode by default, with a light/dark toggle visitors can click.

## Features
- Resume PDF download
- Email link for contact (no form)
- Mobile polish is a later phase, but the layout shouldn't break on phones.

## Tech
- Astro, built and deployed to GitHub Pages with a GitHub Action
- Repo: 4bh1gn4/4bh1gn4.github.io → https://4bh1gn4.github.io

## Build order
1. Set up Astro and deploy an empty site, so hosting works from day one
2. Set the design direction with Impeccable (DESIGN.md)
3. Build the shared layout: nav, footer, theme toggle, next-page link
4. Build Home
5. Paste in the resume; build Experience, Research and Projects
6. Animations pass
7. Review with Impeccable's critique and polish modes
8. Later: mobile polish, custom domain

## Needed from me
- Resume (text and PDF)
- The email address to show on the site
