# Ishaan Bhadouria · Personal Website

A responsive editorial portfolio built with HTML, CSS, JavaScript, and a small Node.js static generator. No package installation, third-party requests, APIs, database, analytics, or billing. Node.js 22 or newer is the only requirement.

## Preview

Open Terminal and run:

```sh
cd "/Users/ishaanbhadouria/Documents/Codex/2026-12-01/new-chat/Personal Website"
npm run dev
```

Then visit http://127.0.0.1:4321. Stop with Control-C. After editing a file, restart this command to rebuild the preview.

```sh
npm run build
npm test
```

The production website is in `dist/`. You can also open `dist/index.html` directly for an offline preview. The dev server only accepts connections from this computer.

## Update content

Edit `src/data/profile.mjs`. The text is grouped into about paragraphs, projects, experience, research, leadership, videos, assets, and links. Keep the surrounding quotes, commas, and brackets. Use a blank string for links or assets that are not ready. The build hides them. Add additional objects inside arrays to expand a section.

- Résumé: place the approved PDF in `public/assets/documents/`, then set `assets.resume` to its `assets/documents/...pdf` path. This activates the download link in Experience.
- Public email is approved and configured as ishaan.bhadouria@gmail.com. GitHub remains hidden until supplied. Email uses a mailto link. No message form or data collection is used.
- Basketball photographs: add `{ src: 'assets/photos/filename.jpg', alt: 'Accurate description', width: 1200, height: 1600 }` entries to `basketballPhotos`. The gallery keeps native proportions and stacks on mobile.
- Photographs: add optimized images to `public/assets/photos/` and set the matching `assets` field. Untouched originals are in `originals/`, outside the build and excluded from Git.
- Videos: add `{ title: 'Video title', url: 'https://www.youtube.com/watch?v=...' }` inside `videos`. These render in Athletics as direct links without third-party embeds or tracking.
- Research: add a title and text to the research array. Do not claim publications before they exist.
- Additional ventures: add a project object. The pitching image stays associated with Avaixa AI. New ventures use their own screenshot field or a neutral placeholder.
- Layout: edit `src/styles/site.css`.
- Page markup: edit `src/render.mjs`.
- Navigation and entrance effects: edit `src/site.js`. Content remains visible without JavaScript, and reduced-motion settings disable movement.

## Free deployment after approval

The intended host is GitHub Pages using a public repository named `ishaanbhadouria.github.io` under the `ishaanbhadouria` account. This yields https://ishaanbhadouria.github.io/. Confirm that an existing repository will not be overwritten. The deployment workflow is ready but no remote has been created or pushed.

1. Review `PUBLICATION-REVIEW.md` and approve public content.
2. Reauthenticate the existing GitHub CLI with `gh auth login --hostname github.com --web` when account access is needed. Do not paste authentication codes or tokens into chat.
3. Create the new public repository and push the separate local Git repository.
4. In GitHub repository **Settings → Pages → Build and deployment → Source**, select **GitHub Actions**.
5. Run or allow the prepared **Deploy personal website** workflow. Future pushes to main redeploy automatically.
6. Verify the returned live URL, page sections, images, mobile menu, HTTPS, robots.txt, and sitemap.xml.

For Cloudflare Pages instead, connect this repository on the Free plan, set the build command to `npm run build`, output directory to `dist`, and `SITE_URL` to the actual pages.dev address. Do not enable billing, paid features, or buy a domain. The Cloudflare alternative has not been configured.

## Metadata

The default planned canonical URL is https://ishaanbhadouria.github.io/. Set `SITE_URL` to the actual deployment root before building elsewhere. For a GitHub project subpath, include the entire subpath and trailing slash. The design uses relative local assets. Sitemap, robots.txt, canonical, and Open Graph URLs are generated during build.

## Privacy and costs

Only files inside public/ and generated HTML/CSS/JS go into dist/. No credentials or environment files are included. No network requests are made by the site until a visitor deliberately follows a social link. Fonts use the device’s local fonts. Expenses incurred: $0.

## Verification limits in this session

Production generation and static checks can run. The execution sandbox blocks outbound package downloads and opening a local server port. Browser visual checks, runtime interactions, console inspection, and live verification must resume after the preview is started outside that restriction. GitHub CLI currently reports an expired stored login. Nothing is published.

## Approved publication handoff

Publication was approved December 1, 2026. The public repository exists at https://github.com/ishaanbhadouria/ishaanbhadouria.github.io. This execution session cannot connect to GitHub from the shell. Run `bash scripts/publish.sh` in a regular Terminal from this folder. It refreshes authentication when needed, verifies the account and remote, builds and checks the site, pushes without force, enables GitHub Pages with the prepared Actions workflow, and starts deployment. It does not enable billing or buy anything. Live browser and responsive verification remain pending after publication.
