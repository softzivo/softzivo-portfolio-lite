# Softzivo Portfolio Lite

A portfolio for developers, built with Next.js 16 and Tailwind CSS 4. Your projects are stops on one line that runs down the page. Each project has its own page that tells the story behind it.

- All text is in one file
- Light and dark, following the visitor's device
- Builds to plain files, so any web host can serve it
- No tracking and no UI library

## Run it

You need Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Make it yours

1. Open `src/content.ts` and replace the name, the texts, the email and the projects. The person and the projects in it are made up.
2. Put your project pictures in `public/work`, 1200 by 750 pixels. PNG, JPG, WebP and SVG all work.
3. Set `url` in `src/content.ts` to your own address. The sitemap uses it.
4. Replace `src/app/icon.svg`, the small picture in the browser tab.

The colors are in `src/app/globals.css`.

## Put it online

```bash
npm run build
```

Upload the `out` folder to your host. The site expects to be at the root of a domain. For a folder such as `example.com/portfolio`, set `basePath` in `next.config.ts` and add the same folder to the `image` paths in `src/content.ts`.

## License

MIT, see `LICENSE`. The Familjen Grotesk font comes from npm under the SIL Open Font License.

Made by [Softzivo](https://softzivo.com).
