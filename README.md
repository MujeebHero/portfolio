# Mujeeb Uddin — software developer portfolio

A static, responsive portfolio site focused on Mujeeb's personal development work, core technology stack, software walkthroughs and educational content. It uses plain HTML, CSS and JavaScript and can be published with GitHub Pages or another static host.

## Structure

- `index.html` — portfolio page and content sections
- `assets/css/styles.css` — responsive design system
- `assets/js/main.js` — mobile navigation, download gate, screenshot viewer and current year
- `assets/images/` — supplied identity and portrait assets
- `assets/info-videos/` — software walkthrough videos
- `assets/info-pictures/` — screenshots shown in the software project section
- `projects/` — individual project pages with project-specific image carousels
- `assets/css/project-pages.css` and `assets/js/project-gallery.js` — shared project page, slideshow, and full-screen image viewer
- `downloads/vendora.exe` — downloadable Vendora software
- `downloads/LICENSE` — MIT license for the utility
- `docs/` — private source reference files; excluded from the GitHub Pages artifact

## Local preview

Open `index.html` in a browser, or serve the folder with a static HTTP server. Video playback depends on browser codec support.

## Content and privacy

The public portfolio intentionally focuses on personal software exploration and the core stack. It does not show employer names, previous client projects or education details. The open-source request form currently unlocks the download in the visitor's browser only; this static form does not transmit or store request details. Connect a backend or form service only if request leads need to be collected.

Video cards currently use neutral titles. Replace those titles with accurate subjects when the recordings are identified. Review each video for client or personal information before public release.

## Updating the portfolio

Edit the About and Services sections and project cards in `index.html`; edit project descriptions in the matching page under `projects/`. To add a carousel image, add a `.project-gallery-thumb` button to that project's gallery with its image URL in `data-src`, a description in `data-alt`, and a caption in `data-caption`. Project gallery images open in a full-screen viewer when clicked. Keep project images in `assets/info-pictures/`. Add a software walkthrough by placing an MP4 in `assets/info-videos/` and adding a `<video controls preload="metadata" playsinline>` element with a descriptive title. Add a software release in `downloads/` and update the download link.

The New Year greeting popup is near the end of `index.html`. Change its text there, or set `data-enabled="false"` on `#new-year-dialog` to disable it.
