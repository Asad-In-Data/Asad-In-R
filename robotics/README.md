# Robotics research portfolio

This is a separate, static site in `/robotics`. It uses plain HTML, CSS and JavaScript and does not change the root portfolio.

## Edit the portfolio

1. Open `data.js`.
2. Edit the `projects`, `videos`, `competitions` or `awards` arrays. Keep each entry's data factual and use image paths relative to this folder (for example `images/Auto%202.jpeg`). Competition and award entries may include a `description` of your role or result.
3. Project fields are optional: `problem`, `role`, `hardware`, `method`, `result`, `photos`, `videoUrl` and `codeUrl`. Omit unknown information; empty fields and empty videos/recognition sections stay hidden.
4. For a YouTube video, use a video ID in `youtubeId`. To add a local MP4, place it in `robotics/images/` and set `src` to its relative path; `poster` and `caption` are optional. Local videos use native controls and do not preload until played.
5. Add competition or award photos in a `photos` array with `src`, descriptive `alt` text and an optional `caption`. Certificate images can also use the `certificate` object.
6. To add personal photos with the robots, place them in `robotics/images/` and add `{ src, alt, caption }` entries to `robotPhotos` in `data.js`. The gallery stays hidden until it has at least one valid photo.
7. Save and open `index.html` in a browser to preview. The page loads Google Fonts over the network; system fallbacks are used if they are unavailable.

Commented examples for a YouTube video, competition result and award are included at the bottom of `data.js`.

## Deploy as a separate GitHub Pages site

1. Copy the contents of this folder, including `images/`, into the root of a new GitHub repository. Keep `index.html`, `styles.css`, `data.js`, `site.js` and `images/` together.
2. Push the files to the repository's published branch.
3. In the new repository's **Settings → Pages**, choose the `main` branch and `/ (root)` as the publishing source.
4. After the Pages deployment completes, open the URL shown in the Pages settings.

All image and video assets are stored in this folder's `images/` directory, so the site does not depend on files from the original portfolio.
