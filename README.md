# Snap Hubz

Poster shop with no backend. Orders open in WhatsApp with the list and total typed out.

```bash
npm install
npm run dev      # local site
npm run build    # production files in dist/
```

## Things you'll change

- **Prices, WhatsApp number, Instagram:** `src/lib/shop.ts`
- **Posters:** `src/data/posters.ts`. Each one needs `public/posters/name.webp` (780 x 1103),
  `name-s.webp` (390 x 552) and a share image `public/share/name.jpg` (1200 x 630).
  Its page, sitemap entry and Google details are made for you.
- **Page titles, descriptions and theme pages:** `src/data/pages.ts`
- **Web address:** `SITE` in `src/lib/shop.ts`. Change it if the shop moves to its own domain.
- **Whole-wall sets:** `src/data/rooms.ts`, positions in millimetres
- **Colours and headline style:** `src/index.css`

## Credits

The sample artwork was rendered for this site using 3D models from Khronos glTF Sample Assets:
Car Concept (c) Darmstadt Graphics Group, by Eric Chadwick, CC BY 4.0. A Beautiful Game, CC BY 4.0.
Antique Camera, BoomBox, Lantern, Dragon, Scattering Skull and Plant: CC0 / CC BY 4.0.
Check https://github.com/KhronosGroup/glTF-Sample-Assets and keep the credit if you sell these samples.

Famous art: Hokusai, Van Gogh, Munch and Turner are out of copyright. Hubble photo: NASA, ESA.
The files here are screen size. Print from a museum's free high-resolution copy.

## Deploys

Netlify is linked to this repo. Every push to `main` goes live at https://snap-hubz.netlify.app,
and a build that fails is never published. Settings are in `netlify.toml`.
GitHub Actions (`.github/workflows/ci.yml`) type-checks and builds every push and pull request.
