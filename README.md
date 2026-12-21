# Sam Harlow Portfolio (`samharlow.co.uk`)

Personal portfolio site built with React 19, Vite 7, Tailwind CSS v3, Framer Motion, and Cloudinary.

## Commands

| Command | Description |
| --- | --- |
| `npm run dev` | Start local Vite dev server |
| `npm run build` | Build production bundle to `dist/` |
| `npm run preview` | Preview production build locally |
| `npm run lint` | Run ESLint across `**/*.{js,jsx}` |
| `npm run deploy` | Build and deploy `dist/` to GitHub Pages |

## Managing Media in Cloudinary

All homepage grid items (photo projects and video thumbnails) and project galleries are managed directly in the Cloudinary Media Library (`dxmcgwo5g`) using tags and **Contextual Metadata**.

> **Prerequisite:** In Cloudinary **Settings → Security → Restricted media types**, make sure **Resource list** is unchecked so `image/list/<tag>.json` is publicly readable.

### Adding a Photo Project
1. Upload the project's photos to Cloudinary and tag all of them with a project tag, e.g. `project-new-shoot`.
2. Pick one photo to act as the homepage cover and **also** add the `portfolio-grid` tag to it.
3. On that cover photo, open **Contextual Metadata** and set:
   - `title`: Display title (e.g. `New Shoot`)
   - `project_tag`: Gallery tag (e.g. `project-new-shoot`; optional if it matches `project-<slugified-title>`)
   - `order`: Optional number to pin its position in the homepage grid
   - `description`: Optional description

### Adding a Video
1. Upload the video thumbnail image to Cloudinary and tag it with `portfolio-grid`.
2. On that thumbnail, open **Contextual Metadata** and set:
   - `title`: Video title
   - `vimeo`: Vimeo URL (e.g. `https://vimeo.com/754906899`) or numeric Vimeo ID
   - `order`: Optional number to pin its position in the homepage grid

### Ordering & Caching
- Items with a numeric `order` contextual metadata field are sorted ascending first; remaining items preserve Cloudinary's default order (newest upload first).
- This works for both the homepage grid (`portfolio-grid`) and individual project galleries (`project-*`).
- Cloudinary caches `image/list/<tag>.json` on its CDN, so tag/metadata edits can take up to ~1 hour to appear live.

See [CONTENT_GUIDE.md](./CONTENT_GUIDE.md) for the full step-by-step guide.
