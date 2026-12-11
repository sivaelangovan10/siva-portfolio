<<<<<<< HEAD
# Siva Elangovan: Full Stack Developer Portfolio

React + Vite + Tailwind CSS v3 + Framer Motion + React Three Fiber.

> **Runtime status:** this project was written without network access, so dependencies were **not installed**, the dev server was **not started**, and the production build and tests were **not run**. Follow the steps below and use the troubleshooting section if anything fails.

## Folder structure

```
siva-portfolio/
  index.html              SEO tags, JSON-LD, canonical placeholder
  package.json  vite.config.js  tailwind.config.js  postcss.config.js
  public/                 favicon.svg, robots.txt, sitemap.xml, projects/
  src/
    main.jsx  App.jsx  index.css
    data/                 site, navigation, skills, experience, projects, education, certifications
    hooks/                useActiveSection, useMediaQuery, useTypewriter
    utils/                scroll.js, webgl.js
    components/           Sidebar, MobileNav, Loader, Hero, HeroVisual, Scene3D, HeroFallback,
                          Background, Particles, About, Skills, Experience, Projects, Education,
                          Certifications, Contact, CopyEmailButton, Footer, ...
    test/                 Vitest tests
```

## Windows setup (VS Code)

1. **Install Node.js LTS (version 20 or newer).** Download the Windows installer from https://nodejs.org (choose "LTS") and run it with the default options. If your computer is managed and blocks installers, ask your administrator or install from the Microsoft Store.
2. **Install VS Code** from https://code.visualstudio.com if you do not have it.
3. **Open the project:** unzip the project, then in VS Code choose **File > Open Folder** and select the `siva-portfolio` folder (the one containing `package.json`).
4. **Open the terminal:** **Terminal > New Terminal**. It opens in the project folder.
5. **Check the tools** (run from the project folder):
   ```
   node -v
   npm -v
   ```
6. **Install dependencies** (project folder):
   ```
   npm install
   ```
7. **Start the dev server** (project folder):
   ```
   npm run dev
   ```
   Open the address it prints, normally http://localhost:5173
8. **Run the tests** (project folder, optional): `npm test`
9. **Create a production build** (project folder): `npm run build`
10. **Preview the production build** (project folder): `npm run preview`, then open the printed address.

## Deploying

**Vercel (simplest):** push the project to a GitHub repository, sign in at https://vercel.com, choose **Add New > Project**, import the repository, keep the detected Vite settings (build command `npm run build`, output `dist`) and deploy.

**Netlify:** same idea, with build command `npm run build` and publish directory `dist`.

After deploying, replace `YOUR-DOMAIN.example` in `index.html`, `public/robots.txt` and `public/sitemap.xml` with your real domain, and add `public/og-image.png` (1200x630).

## Adding your real content

Everything lives in `src/data/`. Items shown with an amber **Placeholder** badge are not real content.

- `site.js`: email, CV file (`cvUrl`), profile photo, LinkedIn and other links, About text
- `projects.js`: add a screenshot at `public/projects/medico.png`, the MEDICO technologies, and more projects
- `experience.js`, `education.js`, `certifications.js`: replace the placeholder entries
- `skills.js`: add your own tools under "Development Tools & Technologies"

The GitHub repository link for MEDICO could not be verified while building this project, so open it once to confirm it works.

## Troubleshooting

| Problem | What to do |
| --- | --- |
| `npm` cannot find `package.json` | You are in the wrong folder. Run `dir` (CMD) or `ls` (PowerShell); you must see `package.json`. Use `cd` to move into `siva-portfolio`, or reopen the correct folder in VS Code. |
| `npm install` fails | Check your internet connection, confirm `node -v` is 18.18 or newer (20 recommended), delete the `node_modules` folder and `package-lock.json`, then run `npm install` again. For a corporate network or proxy, ask your IT team for the npm registry settings. |
| Vite does not start | Read the first error line. A port-in-use message means another server is running; close it, or run `npm run dev -- --port 5174`. |
| Blank browser page | Open the browser developer tools (F12) and read the Console tab. Most blank pages are a failed import or a typo; fix the file named in the error. |
| Incorrect imports | Imports are case-sensitive and include the file extension for local files (for example `./components/Hero.jsx`). |
| Tailwind styles not loading | Confirm `src/index.css` is imported in `src/main.jsx`, that `postcss.config.js` and `tailwind.config.js` exist, and that `tailwindcss` is version 3 (`npm ls tailwindcss`). This project uses Tailwind v3 syntax; do not install v4 packages. |
| Animation package problems | This project imports from `framer-motion` (v11) with React 18. If you upgrade React or switch to the `motion` package, update the imports and versions together. |
| Windows blocks a program or binary (application control, SmartScreen, antivirus) | Do not bypass the policy. Install Node.js from the official installer or Microsoft Store, ask your administrator to allow Node.js and the project folder, or work in a location your policy permits. If a specific binary is blocked, ask IT to approve it, or develop in an approved environment such as GitHub Codespaces. |
=======
>>>>>>> e8b6f03dd80aa19fe79d298b23128a6ea72b44ff
"# siva-portfolio" 
