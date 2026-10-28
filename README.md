# Sir Rhaelys Bakery — Math in Business

A ten-slide, responsive Grade 9 Mathematics presentation built with React, TypeScript, Tailwind CSS, and shadcn-style Button / Radix Dialog primitives. No external runtime assets, animation libraries, or network services are required.

## Run locally

```sh
npm install
npm run dev
```

Open http://127.0.0.1:4173. Scroll naturally, use the slide index, or navigate with previous/next controls. Page Up / Page Down and left/right arrow keys navigate slides when focus is outside a control.

## Production build

```sh
npm run build
npm run preview
```

Deploy the generated `dist` folder to static hosting. `dist/index.html` is generated from the root source; edit `src/` instead.

## Included

All ten required sections; both complete tables and calculators; production graph; plan comparison; budget visualization; editable group identities, selling-price placeholder, and reflection; teacher notes including assumptions and verification; print styles; a complete no-JavaScript text alternative at `/presentation.txt`.

The page uses a centered, scrolling layout. The browser scrollbar is hidden while native scrolling remains available. One cookie follows a measured path through all ten scenes in direct proportion to scroll progress, without timed playback. With motion off, all content remains available. Motion off and system reduced-motion settings remove the long opening animation while preserving all lesson content. Playfair Display and Inter are bundled locally from Fontsource. Printing includes mathematical verification notes. Optional browser-local storage preserves group details and reflection; no information is sent to a server.

