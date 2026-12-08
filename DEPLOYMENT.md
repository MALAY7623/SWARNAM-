# Deploying Svarnam Fine Jewellery

This application builds into a pure static bundle inside `dist/` with no backend server or API keys required.

## 1. Netlify (Git Deploy or Drag-and-Drop)
- **Git Deploy**: Connect your repository on Netlify. `netlify.toml` is pre-configured with:
  - **Build command**: `npm run build`
  - **Publish directory**: `dist`
  - **Node version**: `20`
- **Manual Drag-and-Drop**: Run `npm install && npm run build`, then drag the generated `dist/` folder directly into Netlify Drop (`_redirects` is automatically included in `dist/`).

## 2. Hostinger
- **Shared Web Hosting (`public_html`)**:
  1. Run `npm install && npm run build` locally.
  2. Open Hostinger **hPanel → File Manager → `public_html`**.
  3. Upload all contents from inside the `dist/` folder (including the hidden `.htaccess` file) directly into `public_html/`.
  4. If deploying inside a subfolder (for example `yourdomain.com/svarnam/`), build with `VITE_BASE_PATH=/svarnam/ npm run build` before uploading.
- **Hostinger Cloud / Git Auto-Deploy (Node/Vite)**:
  - Set **Build command** to `npm run build` and **Output directory** to `dist`.

## 3. Vercel & Cloudflare Pages
- **Vercel**: Import the repository — `vercel.json` is pre-configured.
- **Cloudflare Pages**: Connect the repository with build command `npm run build` and output directory `dist` (`_redirects` handles all SPA routes).
