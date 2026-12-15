# VELORA category images

Upload one final perfume-bottle image for each category using these exact filenames:

| Category | File |
|---|---|
| For Her | `for-her.webp` |
| For Him | `for-him.webp` |
| Unisex | `unisex.webp` |
| Oriental | `oriental.webp` |

Place the files directly in this directory: `frontend/public/images/categories/`.

Recommended format: WebP, portrait 4:5, ideally 1600 × 2000 px. Each image should contain one perfume bottle representing its category.

The storefront uses the image uploaded to the category's `imageUrl` field first (Admin → Categories). If that field is empty, it falls back to the matching local file above. Missing local files are hidden without breaking the card layout.

No artwork is included here; add your own approved images.
