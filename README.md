# Jorel Metal — Portfolio

Personal portfolio built with **Next.js 15 (App Router)**, **React 19**, **TypeScript** and **Tailwind CSS v4**.
It is statically exported, so it loads fast and hosts for free.

## Run it locally

You need Node.js 18.18 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Edit the content

Everything shown on the site (skills, projects, certificates, timeline, contact details) is in
`data/portfolio.ts`. Images live in `public/img/`.

```
app/            layout, page and global styles (Tailwind theme colours live in globals.css)
components/     one file per section: Hero, About, Skills, Projects, Certifications, Timeline, Contact
data/           portfolio.ts, all the site's content
public/img/     photo cut-out and certificates
```

## Deploy on Vercel (recommended)

1. Push this folder to a new GitHub repository.
2. Go to vercel.com, choose **Add New → Project**, and import the repository.
3. Keep the defaults and click **Deploy**. You get a link like `your-name.vercel.app`.

## Deploy on GitHub Pages

```bash
BASE_PATH=/your-repo-name npm run build
```

Upload the contents of the generated `out/` folder to the repo's `gh-pages` branch (or use a
GitHub Actions workflow for Next.js), then turn on Pages in the repo settings.
If you deploy to `jorelel.github.io` itself, build without `BASE_PATH`.
