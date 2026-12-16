# Gojo Technology PLC — Website

A one-page company website in plain HTML, CSS and JavaScript. No build step, no install.

## Folder structure

```
gojo-website/
├── index.html          ← all page content (text, sections)
├── css/style.css       ← design; brand colors are at the top in :root
├── js/main.js          ← mobile menu, contact form, footer year
└── images/
    ├── logo.svg            ← Gojo Technology logo (the gojo house, in site colors); also the tab icon
    └── gojosuite-logo.svg  ← GojoSuite product logo (same as in the app)
```

## Open it in Visual Studio Code

1. Unzip the folder, then in VS Code choose **File → Open Folder…** and pick `gojo-website`.
2. Install the **Live Server** extension (by Ritwick Dey) from the Extensions panel.
3. Right-click `index.html` → **Open with Live Server**. The site opens in your browser and reloads every time you save.

## First things to change

- [x] **Logo:** done (`images/logo.svg`). To use another logo, replace that file or change the two `logo.svg` links in `index.html`.
- [ ] **Screenshot (optional):** the GojoSuite section shows a drawn dashboard with sample numbers. To show a real screenshot, save it as `images/gojosuite-dashboard.png` and follow the note above `<div class="mock"` in `index.html`.
- [ ] **Email:** in `js/main.js`, set `COMPANY_EMAIL`. In `index.html`, replace `[OFFICE LOCATION]`.
- [ ] **Brand colors:** in `css/style.css`, edit `--ink`, `--teal` and `--accent` at the top.

## Contact form

Right now the form opens the visitor's email app with their message filled in, so it works without a server.
To receive messages directly instead, you can later point the form at a service such as Formspree,
or a small endpoint on your own Node/Express backend.

## Putting it online

It's a static site, so you can upload the whole folder (keeping the structure) to:
- your **Techno Bros** hosting through cPanel → File Manager → `public_html`, or
- a free host such as **Netlify** or **GitHub Pages** for testing.
