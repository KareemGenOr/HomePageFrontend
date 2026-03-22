# Images

Place static image assets here. Import them in components using Vite's asset pipeline:

```ts
import heroIllustration from '@/assets/images/hero-illustration.svg'
// or
import bannerImg from '@/assets/images/banner.png'
```

## Conventions

| Folder / file pattern      | Purpose                                |
| -------------------------- | -------------------------------------- |
| `hero-*.{svg,png,webp}`    | Large hero / landing section visuals   |
| `og-image.{png,jpg}`       | Open Graph / social share preview      |
| `logo*.{svg,png}`          | Brand logo variants                    |
| `avatar-*.{jpg,webp}`      | User / testimonial avatars             |
| `icon-*.svg`               | Inline illustrative icons (not UI)     |

## Tips

- Prefer **SVG** for illustrations and logos (scalable, small).
- Use **WebP** (with PNG fallback) for photos.
- Keep files ≤ 200 KB. Use `vite-imagetools` or Squoosh for compression.
- Vite automatically inlines assets < 4 KB as base64 data URLs.
