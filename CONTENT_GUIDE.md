# How to Manage Your Website Content (Cloudinary Guide)

Your portfolio website (`samharlow.co.uk`) automatically pulls all of your **homepage items** (both photos and videos) and **project galleries** directly from Cloudinary. You never need to touch any code or redeploy the site to add, update, remove, or reorder work.

> **Heads up about updates:** After you make a change in Cloudinary, it can take **up to ~1 hour** for the website to update. (If you refresh straight away and don’t see it yet, give it a little time and check again.)

---

## Quick Reference: The Fields You’ll Use

In Cloudinary, open any image → click **Metadata** / **Context** (Contextual Metadata) to add or edit these fields:

| Field name | What it does | Required? |
| --- | --- | --- |
| `title` | The name of the project or video | Recommended |
| `vimeo` | Vimeo link (e.g. `https://vimeo.com/754906899`) — **adding this automatically makes it a video item** | Videos only |
| `project_tag` | The gallery tag for a photo project (e.g. `project-summer-gig`) | Photo projects only* |
| `order` | A number that controls where the item appears on the site (`1` = first, `2` = second, etc.) | Optional |
| `description` | Short description stored with the project (not currently shown on the site, kept for future use) | Optional |

*\*If you leave `project_tag` blank on a photo project, the website will automatically look for `project-` followed by the lowercase title with hyphens (for example, `Summer Gig` → `project-summer-gig`). Setting it explicitly is safest.*

### Tags you’ll use
- **`portfolio-grid`** — Put this tag on anything you want to appear on the **homepage grid** (either a photo project cover or a video thumbnail).
- **`project-<name>`** — Put this tag on **every photo** that belongs inside a photo project’s gallery (for example, `project-afterparty`). Use lowercase letters, numbers, and hyphens only — no spaces.

---

## 1. Add a New Photo Project

1. **Upload the photos** to Cloudinary (put them in whatever folder you like — folders are just for your own organisation).
2. **Tag the whole gallery:** Select all photos for this shoot and add a tag starting with `project-`, for example:
   - `project-summer-gig`
3. **Pick the homepage cover:** Click the one photo you want shown on the homepage grid.
4. **Add the homepage tag:** On that cover photo, **also** add the tag:
   - `portfolio-grid`
   *(Keep its `project-...` tag so it still appears inside the gallery too!)*
5. **Add the Contextual Metadata** on that cover photo:
   - `title`: e.g. `Summer Gig`
   - `project_tag`: e.g. `project-summer-gig`
   - `order`: *(optional)* e.g. `1` to put it at the very top, or leave blank to let it appear automatically

---

## 2. Add a New Video

1. **Upload the video to Vimeo** (as you normally do) and copy the Vimeo link (e.g. `https://vimeo.com/123456789`).
2. **Upload a thumbnail image** to Cloudinary.
3. **Tag the thumbnail** with:
   - `portfolio-grid`
4. **Add the Contextual Metadata** on that thumbnail:
   - `title`: e.g. `Band Name - Track Title`
   - `vimeo`: paste the Vimeo link (e.g. `https://vimeo.com/123456789`)
   - `order`: *(optional)* e.g. `1` to pin it to the first slot

*(You don't need a `project_tag` or a `type` field — the site automatically knows it's a video because `vimeo` is filled in.)*

---

## 3. Reorder Items

### Homepage grid
- **Default order (no `order` field):** Newest uploads appear first.
- **Custom order:** Add an `order` number in **Contextual Metadata** on the asset (`1`, `2`, `3`, etc.).
  - Items with an `order` number appear **first**, sorted from lowest to highest (`1` → `2` → `3`…).
  - Items without an `order` number follow afterwards, newest upload first.

### Inside a photo project gallery
- By default, gallery photos show newest upload first.
- To pin specific photos to the front of a gallery, add an `order` number (`1`, `2`, `3`…) to those photos in Contextual Metadata.

---

## 4. Change a Project’s Cover Photo

1. Open the **old** cover photo and remove the `portfolio-grid` tag (keep its `project-...` tag if you still want it in the gallery).
2. Open the **new** cover photo and add the `portfolio-grid` tag.
3. Copy the same Contextual Metadata fields (`title`, `project_tag`, `order`, `description`) onto the new cover photo.

---

## 5. Edit or Remove an Item

- **Rename or change a Vimeo link:** Open the item tagged `portfolio-grid` and edit `title` or `vimeo` in Contextual Metadata.
- **Hide from the homepage (without deleting):** Remove the `portfolio-grid` tag.
- **Remove a single photo from a gallery:** Remove its `project-...` tag (or delete the photo from Cloudinary).
- **Delete completely:** Delete the asset from Cloudinary.

---

## 6. Current Homepage Setup (Reference)

Your existing 12 items are currently set up with these tags and order numbers:

| Order | Title | Type | Tag / Link |
| --- | --- | --- | --- |
| 1 | Feel Like It - Belle Dame | Video | `https://vimeo.com/754906899` |
| 2 | Afterparty | Photo | `project-afterparty` |
| 3 | MAGNOLIAS - Shake Shake Shiver | Video | `https://vimeo.com/1035614187` |
| 4 | Conflict Manager | Photo | `project-conflict-manager` |
| 5 | The Dazed Minded \| Live at Denmark Studios | Video | `https://vimeo.com/917658594` |
| 6 | JANAYAH | Photo | `project-janayah` |
| 7 | Empire To Ashes - Me Myself & I | Video | `https://vimeo.com/771360565` |
| 8 | Sammy Vincent | Photo | `project-sammy-vincent` |
| 9 | Modern Act \| One Sick Plan | Video | `https://vimeo.com/830650950` |
| 10 | Conflict Manager \| 2026 | Photo | `project-conflict-manager-2026` |
| 11 | EEPS | Photo | `project-eeps` |
| 12 | The Strand | Photo | `project-the-strand` |

*(The About page portrait is not managed via tags right now — let me know if you ever want to swap that out.)*

---

## Quick Troubleshooting

- **My change isn’t showing up yet:** Cloudinary caches media lists for up to **~1 hour**. Check back shortly.
- **A photo project opens and says `NO_ASSETS_FOUND`:** Double-check that the gallery photos are tagged with the exact same tag entered in the cover photo’s `project_tag` field (all lowercase, hyphens instead of spaces).
- **A video opens as a photo gallery instead of playing:** Check that the `vimeo` field is set on the thumbnail asset in Contextual Metadata (exact spelling: `vimeo`).
- **Two items are out of order:** Check their `order` numbers in Contextual Metadata — remember lower numbers come first (`1` before `2`), and items with no `order` go after items that have one.
