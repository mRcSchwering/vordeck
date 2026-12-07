# vordeck

Personal website hosted at [vordeck.de](https://www.vordeck.de/) using [Cloudflare Pages](https://pages.cloudflare.com/).

Built with plain HTML, CSS, and minimal vanilla JS (no build step, frameworks, or package manager dependencies):

- [public/index.html](./public/index.html) landing page (`/`)
- [public/about.html](./public/about.html) about page (`/about`)
- [public/ln.html](./public/ln.html) legal notice / Impressum (`/ln`)
- [public/cp.html](./public/cp.html) cookie policy (`/cp`)
- [public/styles.css](./public/styles.css) shared stylesheet
- [public/carousel.js](./public/carousel.js) project carousel controls on `/about`
- [public/assets/](./public/assets) images and SVG illustrations

## Local Preview

Serve `public/` with any static HTTP server, for example:

```sh
python3 -m http.server 8000 --directory public
```

## Deploy Setup

Deployed via [Cloudflare Pages](https://developers.cloudflare.com/pages/getting-started/):

1. Connect GitHub repository to Cloudflare Pages
2. Configure the deployment with **no build command** (empty) and `public` as the build output directory (no `NODE_VERSION` environment variable needed)
3. Add custom domains (`vordeck.de`, `www.vordeck.de`)
4. Set TLS policy to _strict_

Any push to `main` triggers an immediate static deploy.
