# Sibongile Portia Mthembu — Portfolio

A full-stack portfolio site: a static frontend (HTML/CSS/JS, no build step needed)
plus a small Node/Express backend that handles the contact form.

## Folder contents

```
portfolio/
├── index.html        the whole site (one page)
├── styles.css         design/styling
├── script.js          nav menu, back-to-top, contact form logic
└── server/
    ├── server.js       Express server: serves the site + /api/contact endpoint
    ├── package.json    backend dependencies
    └── messages.json   created automatically when someone submits the form
```

## Option A — Just view it (no backend, fastest)

Double-click `index.html` to open it in your browser. Everything works except
the contact form, which will fall back to opening your email app instead.

## Option B — Run the full site with the working contact form

Requires [Node.js](https://nodejs.org) installed on your machine.

```bash
cd portfolio/server
npm install
npm start
```

Then open **http://localhost:3000** in your browser. Messages submitted
through the contact form are saved to `server/messages.json`.

## Deploying it for free

**Frontend only (simplest):**
- Drag the `portfolio` folder into [Netlify Drop](https://app.netlify.com/drop), or
- Push it to a GitHub repo and enable **GitHub Pages**.
- The contact form will fall back to opening the visitor's email app, since
  there's no backend running.

**Frontend + working contact form:**
- Deploy the `server` folder to a free Node host such as
  [Render](https://render.com) or [Railway](https://railway.app).
  Set the start command to `npm start`.
- The server already serves the frontend files itself, so this one deployment
  covers the whole site.

## Editing your details

All your text (name, contact info, work history, skills) lives directly in
`index.html` — search for the section you want to change (e.g. `id="experience"`)
and edit the text between the tags. No coding tools required beyond a text editor.
