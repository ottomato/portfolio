# Photographer portfolio

A static Astro site with a photo-zoom homepage, a masonry gallery with a lightbox, and an About page. All text and photos are plain files, so they can be edited in the browser with Decap CMS.

## Structure

```text
src/
  assets/photos/          Photo files (JPEG). Astro optimizes them at build time.
  content/
    home/home.md          Homepage name, tagline, and button label
    about/about.md        About page: title, portrait, contact, bio (markdown)
    photos/*.md           One file per gallery photo (title, alt text, caption, date, order, homepage flag)
  layouts/Base.astro      Shared page layout and header
  pages/                  index (home), gallery, about
  styles/global.css       Global styles
public/admin/             Decap CMS admin (index.html + config.yml)
.github/workflows/        GitHub Pages deploy (inactive until the repo exists)
```

## Local development

```sh
npm install
npm run dev        # site at http://localhost:4321
npm run decap      # in a second terminal: local Decap server on port 8081
```

Then open `http://localhost:4321/admin/index.html` (the dev server doesn't serve the bare `/admin/` folder path; static hosts do). With the Decap server running, saves write directly to the files in this project. Nothing is committed automatically.

Other commands:

| Command           | Action                                  |
| :---------------- | :-------------------------------------- |
| `npm run build`   | Build the static site into `dist/`      |
| `npm run preview` | Preview the built site locally          |

## Photos

- Use JPEG files of about 2000–2400 px on the long edge. Keep originals outside the project.
- Add a photo by placing the file in `src/assets/photos/` and creating a photo entry in the admin (or a file in `src/content/photos/`).
- `featured: true` puts a photo in the homepage slideshow. If no photo is featured, the homepage uses all photos.
- `order` controls the gallery order (lowest first).

## Placeholder content

The photos, the name "Jordan Lee", the tagline, the bio, and the contact details are placeholders. The sample photos are from [Lorem Picsum](https://picsum.photos/), which serves Unsplash-licensed images. Replace them before publishing.

## Go live (GitHub Pages)

Not done yet. When ready:

1. Create a GitHub repository and push this project to its `main` branch.
2. In the repo, go to Settings -> Pages and set the source to **GitHub Actions**. The workflow in `.github/workflows/deploy.yml` then publishes on every push.
3. If the site is served from `https://<user>.github.io/<repo>/`, set `site` and `base` in `astro.config.mjs` (`base: '/<repo>'`). A custom domain isn't required.
4. In `public/admin/config.yml`, set `backend.repo` to your repo and `backend.base_url` to a GitHub OAuth proxy (for example a small Cloudflare Worker using Decap's OAuth template). `local_backend: true` can stay: it only uses the local server when `npm run decap` is running.
5. Add the photographer as a collaborator on the repo. They log in at `/admin/` with GitHub, and each save becomes a commit that triggers a rebuild.
