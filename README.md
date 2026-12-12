# Tanmay Sharma · Portfolio

Personal portfolio site: **https://tanmay271.github.io/Portfolio/**

AI engineer and MS Data Science student at the University of Maryland (graduating May 2027). The site covers work experience, featured projects, skills and education.

## Stack

Plain HTML, CSS and JavaScript, served by GitHub Pages. No build step and no third-party requests: fonts (Teko, Share Tech Mono, IBM Plex Sans) and Font Awesome are self-hosted under `assets/`.

| Path | What it is |
| --- | --- |
| `index.html` | All page content |
| `style.css` | Theme and layout |
| `app.js` | Project modal content, typewriter, scrollspy and reveal-on-scroll |
| `animation.js` | Opt-in background music toggle (the track only downloads when sound is turned on) |
| `assets/img/` | Project figures, social preview image, static background |
| `assets/fonts/`, `assets/vendor/` | Self-hosted fonts and Font Awesome |
| `Tanmay_Sharma_Resume.pdf` | Current resume |

## Run locally

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

## Credits

The cyberpunk visual style started from [DjordjevicN/Portfolio-cyberpunk-edition](https://github.com/DjordjevicN/Portfolio-cyberpunk-edition). Background music: "On the Run" by Timecop1983. Font Awesome Free is used under its license (see `assets/vendor/fontawesome/LICENSE.txt`).
