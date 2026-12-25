# Softzivo Portfolio Lite

A portfolio for developers, built with Next.js 16 and Tailwind CSS 4. One line runs from the harbour at the top down through your work, your jobs and your posts to your email address.

**[Live demo](https://demo.softzivo.com/portfolio-lite/)** · [Product page](https://softzivo.com/products/portfolio-lite)

[![The top of the home page, with a ferry in a harbour](.github/screenshot.png)](https://demo.softzivo.com/portfolio-lite/)

| Page | What it shows |
| --- | --- |
| `/` | Illustrated opening, three projects, about, experience, services, latest posts, contact |
| `/work/` | Every project, with a filter by tool |
| `/work/<name>/` | The story of one project |
| `/writing/` | All posts |
| `/writing/<name>/` | One post, written in Markdown |
| `/cv/` | A CV made from the same content, ready to print or save as PDF |

- Text in one file, posts as Markdown files
- Light and dark, following the device until the visitor chooses
- RSS feed, sitemap and link previews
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

1. Open `src/content.ts` and replace the name, the texts, the email, the jobs, the services and the projects. The person and everything in it are made up. Projects with `featured: true` are on the home page.
2. Put your project pictures in `public/work`, 1200 by 750 pixels. PNG, JPG, WebP and SVG all work.
3. Write posts in `src/posts`. Each file starts with a title, a date and a summary. The file name becomes the address.
4. Set `url` in `src/content.ts` to your own address. The sitemap, the feed and link previews use it.
5. Replace `src/app/icon.svg`, the small picture in the browser tab, and `src/app/opengraph-image.png`, the picture shown when someone shares your link.

The harbour is drawn in `src/components/Harbour.tsx`. Change the colors and shapes there, or put your own picture in its place. All other colors are in `src/app/globals.css`.

To leave out a section, delete its `<Section>` in `src/app/page.tsx` and its link in `src/components/Header.tsx`.

## Put it online

```bash
npm run build
```

Upload the `out` folder to your host. The site expects to be at the root of a domain. For a folder such as `example.com/portfolio`, set `basePath` in `next.config.ts` and add the same folder to the `image` paths in `src/content.ts` and to the `/feed.xml` link in `src/components/Footer.tsx`.

## Other versions

The same design is available for [Vue](https://github.com/softzivo/softzivo-portfolio-lite-vue), [Angular](https://github.com/softzivo/softzivo-portfolio-lite-angular) and [Bootstrap](https://github.com/softzivo/softzivo-portfolio-lite-bootstrap).

## License

MIT, see `LICENSE`. From npm: the Familjen Grotesk font (SIL Open Font License), Lucide icons (ISC) and marked (MIT).

Made by [Softzivo](https://softzivo.com).
