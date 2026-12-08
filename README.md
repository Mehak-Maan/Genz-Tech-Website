# Gen-Z Tech website: full source (v5)
Open `index.html` in Chrome (double-click). Pages: index, services, work, team, contact.
- `*.html`: each page is an x-dc template (HTML + CSS) with its page logic in `<script type="text/x-dc" data-dc-script>` at the bottom.
- `assets/runtime-*.js`: the dc runtime that renders the pages (do not edit).
- `assets/font-*.woff2`, `assets/logo-*.jpg`: fonts and the logo.
- `assets/effects.css/js`: 3D tilt cards, glare, magnetic buttons, logo mouse-follow.
- `assets/robot.css/js`: the 3D robot at the end of each page (avoids text sideways only).
- `assets/three.min.js` + `assets/hero3d.js`: Three.js and the 3D hero objects (index.html only, screens 1180px+).
- `assets/vibe-sync.js`: copies the theme colors so the robot and 3D objects follow the vibe buttons.
Placeholders to fill: [YOUR EMAIL], [Project name] etc. in the pages.
- `assets/react*.js`, `assets/babel.min.js`: React and Babel, bundled locally so the site runs offline.
