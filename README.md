# Pro Pracharam website

Next.js and TypeScript, one plain stylesheet, and Three.js for the 3D opening.

```bash
npm install
npm run dev        # http://localhost:3000
npm run typecheck
npm run build
```

## Where to change things

| What | File |
| --- | --- |
| Email, phone and WhatsApp numbers, Instagram, package choices | `src/data/site.ts` |
| Services | `src/data/services.ts` |
| Package quantities | `src/data/packages.ts` |
| Reels and posters in the Work section | `src/data/work.ts`, files in `public/work/` |
| WhatsApp and call buttons at the side | `src/components/SideContact.tsx` |
| Telugu posters | `src/components/Posters.tsx` |
| 3D opening and the lens move | `src/components/openingScene.ts`, `Opening.tsx` |
| Sample posters used across the page | `src/components/art.ts` |
| Sideways services | `src/components/Services.tsx` |
| Colours, type, layout | `src/app/globals.css` |

Quote links open WhatsApp on the first number in `PHONES` with the message already typed.

Without WebGL, or with reduced motion switched on, the page shows a still opening
and normal vertical sections.

## Adding work

Put the files in `public/work/` and add an entry to `src/data/work.ts`. Use real work only.

- Reels: the full video as H.264 MP4, 720 pixels wide, a six-second silent loop 480
  pixels wide, and a cover picture. iPhone HDR clips need converting to SDR first.
- Posters: WebP or JPEG, shown whole and never cropped in the Work section.

The website panel shows pictures of this site, `public/work/site-wide-*.webp` and
`site-phone-*.webp`. Retake them after a big design change.

## Brand

The site shows no prices, on purpose.

Lavender `#898AC3`, indigo `#1F1B43` and cream `#FFF2E1` come from the logo files in
`public/brand/`. Turmeric `#FFC52E` and kumkum red `#C8202F` were added for this design. Type is Anek Telugu
for text and Gurajada for everything in Telugu. Gurajada has no italic file, so the browser slants it.
