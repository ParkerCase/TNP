# 👑 ThenigerianPrince.net — Official Royal Web Presence

A loving parody of the classic Nigerian prince email scam, styled as a chaotic early-2000s GeoCities website — but built with modern Vite + vanilla JS for actual performance.

## Quick Start

```bash
npm install
npm run dev        # Dev server at localhost:3000
npm run build      # Production build to /dist
npm run preview    # Preview production build
```

## Project Structure

```
thenigerianprince/
├── index.html          ← Main page (the full email experience)
├── about.html          ← About the Prince (add content here)
├── gallery.html        ← Royal Gallery (add images here)
├── contact.html        ← Guestbook (localStorage-backed)
├── transfer.html       ← Fund Transfer Application (the bit)
├── assets/
│   ├── css/style.css   ← All styles
│   ├── js/main.js      ← Starfield, sparkles, popup, counter
│   └── images/         ← Drop your images here
├── package.json
└── vite.config.js
```

## Adding Your Content

**Images (gallery.html):** Replace `.gallery-slot` divs with real `<img>` tags:
```html
<img src="/assets/images/your-photo.jpg" alt="Description"
     style="width:100%;height:100%;object-fit:cover;">
```

**About page (about.html):** Replace the stub content inside `.stub-box` with actual content.

**New pages:** Add the HTML file to the root directory, then register it in `vite.config.js` under `rollupOptions.input`.

## Tech Stack

- **Vite 5** — dev server, HMR, production build
- **Vanilla HTML/CSS/JS** — zero runtime dependencies  
- **CSS Custom Properties** — consistent theming throughout
- **Canvas API** — animated starfield background
- **localStorage** — visitor counter + guestbook persistence

## Deployment

One-command deploys to all major static hosts:

```bash
# Vercel
npx vercel --prod

# Netlify
npx netlify deploy --prod --dir=dist

# Cloudflare Pages (recommended for edge performance)
# Connect your GitHub repo at dash.cloudflare.com → Pages
```

## Easter Eggs

- **Konami Code** (↑↑↓↓←→←→BA) — The Prince has a bonus offer
- **Browser Console** — The Prince leaves a message for developers
- **Tab title** — Rotates through classic Prince messaging
- **Cursor** — Leaves royal sparkles everywhere

---

*This is a parody website. No actual princes, funds, or Interpol situations involved.*  
*Uncle Chukwuemeka did not write this README.*
