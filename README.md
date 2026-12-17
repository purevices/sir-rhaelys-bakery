# Sir Rhaelys Bakery

A math presentation that runs like a small business. One cookie rolls through ten scenes as you scroll, while the numbers show whether the bakery can take the order.

<img src="docs/opening.png" alt="Opening slide: Sir Rhaelys Bakery in large red serif type, with a chocolate chip cookie and the question, could we take a 120-cookie order?" width="820">

## What's inside

- **Direct and inverse variation**, worked out with the bakery's own costs, orders and staff.
- **Two calculators** with complete tables, a production graph, a plan comparison and a budget chart.
- **Teacher notes** with the assumptions and checks behind each answer.
- **Your own details.** Add group names, a selling price and a reflection. They stay in your browser.
- **Works for everyone.** It supports the keyboard, printing and reduced motion, and has a [text-only version](public/presentation.txt).

Scroll at your own pace, open the slide list, or use the arrow keys and Page Up / Page Down.

## Run it yourself

You need Node.js.

```sh
npm install
npm run dev
```

Then open http://127.0.0.1:4173. Run `npm run build` to make a `dist` folder that any static host can serve.

Built with React, TypeScript, Tailwind CSS and Radix Dialog. The fonts are Playfair Display and Inter, both included, so it needs no outside services.
